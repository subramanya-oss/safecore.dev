package main

// main.go — loads Markdown content, builds the page model, and either
// serves it (`go run .`) or writes static HTML (`go run . build`).
//
// Run it from this folder. The content lives in ../../content (docs/ is the documentation; any other folder or page is served at its own path; routes.json holds the redirects) (change it with
// -content):
//   <content>/            Markdown pages with simple front matter
//   <content>/sidebar.json the navigation tree (order and grouping)
//   <content>/site.json    the site name, menus, footer and home page
// and the generator keeps its own files here:
//   templates/     Go html/template files for the page frame
//   static/        CSS, JS and images, copied as-is

import (
	"crypto/sha1"
	"embed"
	"encoding/hex"
	"encoding/json"
	"flag"
	"fmt"
	"html"
	"html/template"
	"io/fs"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"time"
)

//go:embed templates/*.html
var templateFS embed.FS

// ---------------------------------------------------------------------
// Models
// ---------------------------------------------------------------------

// Page is one Markdown document.
type Page struct {
	Slug     string // "get-started/quickstart"; "" for the docs home (or the site home when Free)
	Free     bool   // a page outside the docs section: its URL is /<slug>, with no sidebar unless it asks for one
	Title    string
	Subtitle string
	Updated  string
	Layout   string
	// Per-page settings for the button on the article's prompt box (front matter
	// keys prompt-button and prompt-icons, a comma-separated list of icon names)
	PromptButton string
	PromptIcons  string
	// Icons on the article's "Set up agent" button: the same list as the prompt box,
	// and "setup-agent: off" in front matter hides the button
	SetupIcons template.HTML
	HideSetup  bool
	Product    bool // "product: on" gives the page the larger section headings of the product pages
	NoHead     bool // "head: off" hides the title block (for pages that open with a ::: pagehero)
	NoTOC      bool // "toc: off" drops the "On this page" column and widens the article
	HideCopy   bool // "copy-page: off" removes the Copy page split button
	Raw        string
	Body       template.HTML
	Headings   []Heading
	Text       string
}

// URL is the public path of the page.
func (p *Page) URL() string {
	if p.Free {
		return "/" + p.Slug
	}
	if p.Slug == "" {
		return "/docs"
	}
	return "/docs/" + p.Slug
}

// NavItem is one node of the sidebar tree.
type NavItem struct {
	Title string    `json:"title"`
	Slug  string    `json:"slug"`
	Icon  string    `json:"icon"`
	Items []NavItem `json:"items"`

	// Filled in per request, for the page being viewed.
	Href    string     `json:"-"`
	Current bool       `json:"-"`
	Open    bool       `json:"-"`
	Kids    []*NavItem `json:"-"`
}

// Crumb is one breadcrumb.
type Crumb struct {
	Title string
	Href  string
}

// Link is a title and a URL.
type Link struct {
	Title string `json:"title"`
	Href  string `json:"href"`
	Icon  string `json:"icon"` // optional menu icon name (see the i-m-* symbols)
}

// Menu is one entry in the header: a plain link or a dropdown.
type Menu struct {
	Title string `json:"title"`
	Href  string `json:"href"`
	Items []Link `json:"items"`
}

// FooterColumn is one titled list of links in the footer.
type FooterColumn struct {
	Title string `json:"title"`
	Links []Link `json:"links"`
}

// HomeCard is one tile on the docs home page.
type HomeCard struct {
	Label string `json:"label"`
	Title string `json:"title"`
	Desc  string `json:"desc"`
	Href  string `json:"href"`
	Icon  string `json:"icon"`
	Size  string `json:"size"` // "full", "half" (default) or "third": width inside the 6-column grid
	Pills []Link `json:"pills"`
}

// Tile is a small square mark plus a name, used in the tile grids.
type Tile struct {
	Title string `json:"title"`
	Icon  string `json:"icon"` // glyph name from the sprite: terminal, cube, braces, ...
	Href  string `json:"href"`
	Logo  string `json:"logo"` // optional file name in static/logos (without .svg); else the title is tried
}

// logoAliases maps a tile title (as a slug) to a logo file when the names differ.
var logoAliases = map[string]string{
	"react-router": "react", "nestjs": "nest-js", "nextjs": "next-js", "sveltekit": "svelte",
	"tanstack-start": "tanstack", "solid-start": "solidstart", "net": "dotnet",
}

// logoFor returns the logo key for a tile, or "" when there is no file for it.
func logoFor(t Tile) string {
	slug := func(v string) string {
		var b strings.Builder
		dash := false
		for _, r := range strings.ToLower(v) {
			if r >= 'a' && r <= 'z' || r >= '0' && r <= '9' {
				b.WriteRune(r)
				dash = false
			} else if !dash && b.Len() > 0 {
				b.WriteByte('-')
				dash = true
			}
		}
		return strings.Trim(b.String(), "-")
	}
	for _, k := range []string{t.Logo, slug(t.Title), logoAliases[slug(t.Title)]} {
		if k == "" {
			continue
		}
		if _, err := os.Stat(filepath.Join("static", "logos", k+".svg")); err == nil {
			return k
		}
	}
	return ""
}

// logoHasDark reports whether static/logos/<key>-dark.svg exists.
func logoHasDark(key string) bool {
	_, err := os.Stat(filepath.Join("static", "logos", key+"-dark.svg"))
	return err == nil
}

// HomeSection is a titled row of cards.
type HomeSection struct {
	Title   string     `json:"title"`
	Desc    string     `json:"desc"`
	Kind    string     `json:"kind"` // "" for cards, "tiles" for the tile grid
	Cards   []HomeCard `json:"cards"`
	Tiles   []Tile     `json:"tiles"`
	Visible int        `json:"visible"` // how many tiles show before "more"
	Note    string     `json:"note"`
	Snippet string     `json:"snippet"`
}

// PromptTab is one tab in the hero's "copy this" box.
type PromptTab struct {
	Name string `json:"name"`
	Text string `json:"text"`
}

// Home is the content of the docs home page.
type Home struct {
	Title    string        `json:"title"`
	Sub      string        `json:"sub"`
	Links    []Link        `json:"links"`
	Tabs     []PromptTab   `json:"tabs"`
	Sections []HomeSection `json:"sections"`
}

// Agent is one provider shown as an icon on the agent prompt button.
// Icon is a key: content/icons/<key>.svg if present, else a built-in glyph (terminal, bot, chat, cube, braces...).
type Agent struct {
	Name string `json:"name"`
	Icon string `json:"icon"`
}

// Config is site-wide chrome: announcement, header menus and footer.
// Action is a button-like link in the header, e.g. "Log in" or "Get started".
type Action struct {
	Title   string `json:"title"`
	Href    string `json:"href"`
	Primary bool   `json:"primary"`
}

type Config struct {
	Help struct {
		Title string `json:"title"`
		Text  string `json:"text"` // inline Markdown, so links can sit inside the sentence
	} `json:"help"`
	Agents  []Agent  `json:"agents"` // provider icons shown on the "Copy prompt" button
	Actions []Action `json:"actions"`
	Home    Home     `json:"home"`
	Banner  Link     `json:"banner"`
	Menus   []Menu   `json:"menus"`
	Footer  struct {
		Blurb     string         `json:"blurb"`
		Copyright string         `json:"copyright"`
		Columns   []FooterColumn `json:"columns"`
		Legal     []Link         `json:"legal"`
	} `json:"footer"`
}

// View is everything a template needs.
type View struct {
	Cfg      *Config
	Page     *Page
	Nav      []*NavItem
	Crumbs   []Crumb
	Prev     *Page
	Next     *Page
	SiteName string
	HasHome  bool // the content folder has an index.md outside docs/, so the logo links to "/"
}

// Redirect is one entry of routes.json.
type Redirect struct {
	To     string `json:"to"`
	Status int    `json:"status"` // 301 or 302 (the default)
}

// UnmarshalJSON lets an entry be a plain string ("/docs") or an object ({"to": "/docs", "status": 301}).
func (r *Redirect) UnmarshalJSON(b []byte) error {
	var to string
	if json.Unmarshal(b, &to) == nil {
		*r = Redirect{To: to, Status: http.StatusFound}
		return nil
	}
	type plain Redirect
	var p plain
	if err := json.Unmarshal(b, &p); err != nil {
		return err
	}
	if p.Status != http.StatusMovedPermanently {
		p.Status = http.StatusFound
	}
	*r = Redirect(p)
	return nil
}

// loadRoutes reads content/routes.json: one file that says where each path goes.
//
//	{ "/": "/docs",  "/start": { "to": "/docs/get-started/quickstart", "status": 301 } }
//
// A path ending in /* sends everything below it ("/old/*": "/docs/guides" keeps the rest of the path).
func loadRoutes(root string) map[string]Redirect {
	out := map[string]Redirect{}
	b, err := os.ReadFile(filepath.Join(root, "routes.json"))
	if err != nil {
		return out
	}
	if err := json.Unmarshal(b, &out); err != nil {
		log.Println("routes.json:", err)
	}
	return out
}

// redirectFor finds the entry for a path: an exact match first, then the longest "/prefix/*".
func (s *Site) redirectFor(path string) (string, int, bool) {
	clean := "/" + strings.Trim(path, "/")
	if r, ok := s.Redirects[clean]; ok && r.To != "" {
		return r.To, r.Status, true
	}
	var best Redirect
	var rest string
	bestLen := -1
	for from, r := range s.Redirects {
		pre := strings.TrimSuffix(from, "*")
		if pre == from || r.To == "" || !strings.HasPrefix(clean+"/", pre) || len(pre) <= bestLen {
			continue
		}
		best, bestLen, rest = r, len(pre), strings.Trim(strings.TrimPrefix(clean+"/", pre), "/")
	}
	if bestLen < 0 {
		return "", 0, false
	}
	to := best.To
	if rest != "" {
		to = strings.TrimSuffix(to, "/") + "/" + rest
	}
	return to, best.Status, true
}

// Site holds all loaded content.
type Site struct {
	Pages map[string]*Page // the docs section, served under /docs
	Redirects map[string]Redirect // from content/routes.json: which path goes to which page or folder
	Free  map[string]*Page // every other page of the content folder, served at its own path (index.md is "/")
	Nav   []NavItem
	Cfg   Config
	Order []*Page // pages in sidebar order, for previous / next

	// NotFound is the page shown for unknown URLs (kept out of Pages so it
	// never reaches the search index or llms.txt).
	NotFound *Page
	Tmpl     *template.Template
}

const siteName = "safecore.dev"

// ---------------------------------------------------------------------
// Loading
// ---------------------------------------------------------------------

// parseFrontMatter reads "key: value" lines between two "---" fences.
func parseFrontMatter(src string) (map[string]string, string) {
	meta := map[string]string{}
	src = strings.ReplaceAll(src, "\r\n", "\n")
	if !strings.HasPrefix(src, "---\n") {
		return meta, src
	}
	rest := src[4:]
	end := strings.Index(rest, "\n---")
	if end < 0 {
		return meta, src
	}
	for _, l := range strings.Split(rest[:end], "\n") {
		if k, v, ok := strings.Cut(l, ":"); ok {
			meta[strings.TrimSpace(k)] = strings.Trim(strings.TrimSpace(v), `"'`)
		}
	}
	body := strings.TrimPrefix(rest[end+4:], "\n")
	return meta, body
}

func loadSite(root string) (*Site, error) {
	// The content folder holds a docs/ section (sidebar.json, site.json and the documentation pages) and,
	// beside it, any other folders and pages: those are free pages served at their own path. A folder without
	// docs/ is read as the docs section itself, as before.
	contentDir := root
	if st, err := os.Stat(filepath.Join(root, "docs")); err == nil && st.IsDir() {
		contentDir = filepath.Join(root, "docs")
	}
	s, err := loadDocs(contentDir)
	if err != nil {
		return nil, err
	}
	s.Free = map[string]*Page{}
	s.Redirects = loadRoutes(root)
	if contentDir != root {
		err = filepath.WalkDir(root, func(path string, d fs.DirEntry, err error) error {
			if err != nil {
				return err
			}
			if d.IsDir() && path == contentDir {
				return filepath.SkipDir
			}
			if d.IsDir() || !strings.HasSuffix(path, ".md") {
				return nil
			}
			raw, err := os.ReadFile(path)
			if err != nil {
				return err
			}
			rel, _ := filepath.Rel(root, path)
			slug := strings.TrimSuffix(filepath.ToSlash(rel), ".md")
			if slug == "index" {
				slug = ""
			} else {
				slug = strings.TrimSuffix(slug, "/index")
			}
			s.Free[slug] = s.pageFrom(slug, string(raw), true)
			return nil
		})
		if err != nil {
			return nil, err
		}
	}
	return s, nil
}

// pageFrom builds a Page from one Markdown source.
func (s *Site) pageFrom(slug, raw string, free bool) *Page {
	meta, body := parseFrontMatter(raw)
	r := Render(body)
	layout := meta["layout"]
	if free && layout == "" {
		layout = "landing"
	}
	title := meta["title"]
	if title == "" {
		title = siteName
	}
	return &Page{
		Slug: slug, Free: free, Title: title, Subtitle: meta["subtitle"], Updated: meta["updated"], Layout: layout,
		PromptButton: meta["prompt-button"], PromptIcons: meta["prompt-icons"],
		Product:   strings.EqualFold(meta["product"], "on") || strings.EqualFold(meta["product"], "true") || free,
		NoHead:    strings.EqualFold(meta["head"], "off") || strings.EqualFold(meta["head"], "false") || free,
		NoTOC:     strings.EqualFold(meta["toc"], "off") || strings.EqualFold(meta["toc"], "false") || free,
		HideCopy:  strings.EqualFold(meta["copy-page"], "off") || strings.EqualFold(meta["copy-page"], "false") || free,
		HideSetup: strings.EqualFold(meta["setup-agent"], "off") || strings.EqualFold(meta["setup-agent"], "false") || free,
		Raw:       raw, Body: template.HTML(r.HTML), Headings: r.Headings, Text: r.Text,
	}
}

func loadDocs(contentDir string) (*Site, error) {
	// Optional code-block icons: content/icons/<key>.svg replaces the built-in glyph.
	// They load first because pages are rendered below and use them.
	icons := map[string][]byte{}
	if entries, err := os.ReadDir(filepath.Join(contentDir, "icons")); err == nil {
		for _, e := range entries {
			if data, err := os.ReadFile(filepath.Join(contentDir, "icons", e.Name())); err == nil {
				icons[e.Name()] = data
			}
		}
	}
	LoadIcons(icons)

	s := &Site{Pages: map[string]*Page{}}

	err := filepath.WalkDir(contentDir, func(path string, d fs.DirEntry, err error) error {
		if err != nil || d.IsDir() || !strings.HasSuffix(path, ".md") {
			return err
		}
		raw, err := os.ReadFile(path)
		if err != nil {
			return err
		}
		rel, _ := filepath.Rel(contentDir, path)
		slug := strings.TrimSuffix(filepath.ToSlash(rel), ".md")
		if slug == "index" {
			slug = ""
		}
		meta, body := parseFrontMatter(string(raw))
		r := Render(body)
		s.Pages[slug] = &Page{
			Slug:     slug,
			Title:    meta["title"],
			Subtitle: meta["subtitle"],
			Updated:  meta["updated"],
			Layout:   meta["layout"],

			PromptButton: meta["prompt-button"],
			PromptIcons:  meta["prompt-icons"],
			Product:      strings.EqualFold(meta["product"], "on") || strings.EqualFold(meta["product"], "true"),
			NoHead:       strings.EqualFold(meta["head"], "off") || strings.EqualFold(meta["head"], "false"),
			NoTOC:        strings.EqualFold(meta["toc"], "off") || strings.EqualFold(meta["toc"], "false"),
			HideCopy:     strings.EqualFold(meta["copy-page"], "off") || strings.EqualFold(meta["copy-page"], "false"),
			HideSetup:    strings.EqualFold(meta["setup-agent"], "off") || strings.EqualFold(meta["setup-agent"], "false"),

			Raw:      string(raw),
			Body:     template.HTML(r.HTML),
			Headings: r.Headings,
			Text:     r.Text,
		}
		return nil
	})
	if err != nil {
		return nil, err
	}

	// Sidebar
	navBytes, err := os.ReadFile(filepath.Join(contentDir, "sidebar.json"))
	if err != nil {
		return nil, err
	}
	if err := json.Unmarshal(navBytes, &s.Nav); err != nil {
		return nil, fmt.Errorf("sidebar.json: %w", err)
	}
	cfgBytes, err := os.ReadFile(filepath.Join(contentDir, "site.json"))
	if err != nil {
		return nil, err
	}
	if err := json.Unmarshal(cfgBytes, &s.Cfg); err != nil {
		return nil, fmt.Errorf("site.json: %w", err)
	}

	// The prompt box leaves a marker where the provider icons go; fill it from site.json
	agentRow := agentIconsHTML(s.Cfg.Agents)
	for _, p := range s.Pages {
		row := agentRow
		body := string(p.Body)

		// A page can choose its own icons with "prompt-icons: terminal, chat, cube"
		if p.PromptIcons != "" {
			var own []Agent
			for _, name := range strings.Split(p.PromptIcons, ",") {
				if name = strings.TrimSpace(name); name != "" {
					own = append(own, Agent{Name: name, Icon: name})
				}
			}
			row = agentIconsHTML(own)
		}

		// ...and its own button label with "prompt-button: Set up agent"
		if p.PromptButton != "" {
			body = strings.ReplaceAll(body, "<span>Copy prompt</span>", "<span>"+html.EscapeString(p.PromptButton)+"</span>")
		}
		p.Body = template.HTML(strings.ReplaceAll(body, agentMarker, row))
		// The "Set up agent" button in the article head shows the same icons
		if row != copyIcon {
			p.SetupIcons = template.HTML(row)
		}
	}

	listed := map[string]bool{}
	var walk func(items []NavItem)
	walk = func(items []NavItem) {
		for _, it := range items {
			if p, ok := s.Pages[it.Slug]; ok && it.Slug != "" && !listed[it.Slug] {
				listed[it.Slug] = true
				s.Order = append(s.Order, p)
			}
			walk(it.Items)
		}
	}
	walk(s.Nav)

	s.NotFound = &Page{Slug: "404", Title: "Page not found", Layout: "notfound"}
	s.Tmpl, err = template.New("").Funcs(template.FuncMap{
		"add":         func(a, b int) int { return a + b },
		"ver":         assetVersion,
		"logoFor":     logoFor,
		"logoHasDark": logoHasDark,
		// md renders a short inline-Markdown string (links, code, bold) to HTML
		"agentIcons": func(a []Agent) template.HTML { return template.HTML(agentIconsHTML(a)) },
		"md":         func(s string) template.HTML { return template.HTML(inline(s)) },
		"sub":        func(a, b int) int { return a - b },
		// inSection reports whether a header menu points into the section of
		// the page being viewed, e.g. slug "guides/theming" -> "/docs/guides/".
		"inSection": func(slug string, menu Menu) bool {
			section := strings.SplitN(slug, "/", 2)[0]
			if section == "" {
				return false
			}
			prefix := "/docs/" + section + "/"
			if strings.HasPrefix(menu.Href, prefix) {
				return true
			}
			for _, it := range menu.Items {
				if strings.HasPrefix(it.Href, prefix) {
					return true
				}
			}
			return false
		},
	}).ParseFS(templateFS, "templates/*.html")
	return s, err
}

// ---------------------------------------------------------------------
// Per-page view
// ---------------------------------------------------------------------

// buildNav copies the tree and marks the current page and its ancestors.
func buildNav(items []NavItem, slug string) ([]*NavItem, bool) {
	var out []*NavItem
	anyOpen := false
	for _, it := range items {
		n := it
		if n.Slug != "" {
			n.Href = "/docs/" + n.Slug
		}
		n.Current = n.Slug != "" && n.Slug == slug
		kids, open := buildNav(n.Items, slug)
		n.Kids = kids
		n.Open = n.Current || open
		if n.Open {
			anyOpen = true
		}
		out = append(out, &n)
	}
	return out, anyOpen
}

func findCrumbs(items []NavItem, slug string, trail []Crumb) ([]Crumb, bool) {
	for _, it := range items {
		here := append(append([]Crumb{}, trail...), Crumb{Title: it.Title, Href: hrefFor(it.Slug)})
		if it.Slug == slug && slug != "" {
			return here, true
		}
		if c, ok := findCrumbs(it.Items, slug, here); ok {
			return c, true
		}
	}
	return nil, false
}

func hrefFor(slug string) string {
	if slug == "" {
		return ""
	}
	return "/docs/" + slug
}

func (s *Site) view(p *Page) View {
	nav, _ := buildNav(s.Nav, p.Slug)
	crumbs, _ := findCrumbs(s.Nav, p.Slug, nil)
	_, hasHome := s.Free[""]
	v := View{Cfg: &s.Cfg, Page: p, Nav: nav, Crumbs: crumbs, SiteName: siteName, HasHome: hasHome}
	for i, o := range s.Order {
		if o == p {
			if i > 0 {
				v.Prev = s.Order[i-1]
			}
			if i+1 < len(s.Order) {
				v.Next = s.Order[i+1]
			}
		}
	}
	return v
}

// searchIndex is served as JSON for the client-side search.
func (s *Site) searchIndex() []map[string]string {
	var out []map[string]string
	for _, p := range s.Pages {
		text := strings.Join(strings.Fields(p.Text), " ")
		if len(text) > 600 {
			text = text[:600]
		}
		out = append(out, map[string]string{"title": p.Title, "url": p.URL(), "text": text})
	}
	sort.Slice(out, func(i, j int) bool { return out[i]["title"] < out[j]["title"] })
	return out
}

// ---------------------------------------------------------------------
// HTTP and build
// ---------------------------------------------------------------------

// notFound answers with a 404 status and the site's own "not found" page.
func (s *Site) notFound(w http.ResponseWriter) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.WriteHeader(http.StatusNotFound)
	if err := s.Tmpl.ExecuteTemplate(w, "page.html", s.view(s.NotFound)); err != nil {
		log.Println("render 404:", err)
	}
}

func (s *Site) render(w http.ResponseWriter, p *Page) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	if err := s.Tmpl.ExecuteTemplate(w, "page.html", s.view(p)); err != nil {
		log.Println("render:", err)
	}
}

func (s *Site) handler() http.Handler {
	mux := http.NewServeMux()
	// Static files are revalidated on every request, so an edited CSS or JS file is never served stale
	static := http.StripPrefix("/static/", http.FileServer(http.Dir("static")))
	mux.Handle("/static/", http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-cache")
		static.ServeHTTP(w, r)
	}))

	mux.HandleFunc("/search-index.json", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(s.searchIndex())
	})

	// A plain-Markdown copy of every page, and an index for tools that read docs.
	mux.HandleFunc("/llms.txt", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/plain; charset=utf-8")
		fmt.Fprintf(w, "# %s\n\n", siteName)
		for _, p := range s.Order {
			fmt.Fprintf(w, "- [%s](%s.md): %s\n", p.Title, p.URL(), p.Subtitle)
		}
	})

	// Feedback: appends one line per vote to feedback.log
	mux.HandleFunc("/api/feedback", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			http.Error(w, "POST only", http.StatusMethodNotAllowed)
			return
		}
		var in struct {
			Page string `json:"page"`
			Vote string `json:"vote"`
		}
		if err := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1024)).Decode(&in); err != nil || (in.Vote != "yes" && in.Vote != "no") {
			http.Error(w, "bad request", http.StatusBadRequest)
			return
		}
		f, err := os.OpenFile("feedback.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o644)
		if err != nil {
			http.Error(w, "cannot save", http.StatusInternalServerError)
			return
		}
		defer f.Close()
		fmt.Fprintf(f, "%s\t%s\t%s\n", time.Now().Format(time.RFC3339), in.Vote, strings.ReplaceAll(in.Page, "\n", " "))
		w.WriteHeader(http.StatusNoContent)
	})

	mux.HandleFunc("/docs", func(w http.ResponseWriter, r *http.Request) {
		if to, code, ok := s.redirectFor(r.URL.Path); ok {
			http.Redirect(w, r, to, code)
			return
		}
		s.render(w, s.Pages[""])
	})
	mux.HandleFunc("/docs/", func(w http.ResponseWriter, r *http.Request) {
		if to, code, ok := s.redirectFor(r.URL.Path); ok {
			http.Redirect(w, r, to, code)
			return
		}
		slug := strings.Trim(strings.TrimPrefix(r.URL.Path, "/docs/"), "/")
		if strings.HasSuffix(slug, ".md") {
			if p, ok := s.Pages[strings.TrimSuffix(slug, ".md")]; ok {
				w.Header().Set("Content-Type", "text/markdown; charset=utf-8")
				fmt.Fprint(w, p.Raw)
				return
			}
		}
		p, ok := s.Pages[slug]
		if !ok {
			s.notFound(w)
			return
		}
		s.render(w, p)
	})
	mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if to, code, ok := s.redirectFor(r.URL.Path); ok {
			http.Redirect(w, r, to, code)
			return
		}
		slug := strings.Trim(r.URL.Path, "/")
		if strings.HasSuffix(slug, ".md") {
			if p, ok := s.Free[strings.TrimSuffix(slug, ".md")]; ok {
				w.Header().Set("Content-Type", "text/markdown; charset=utf-8")
				fmt.Fprint(w, p.Raw)
				return
			}
		}
		if p, ok := s.Free[slug]; ok {
			s.render(w, p)
			return
		}
		if r.URL.Path == "/" {
			http.Redirect(w, r, "/docs", http.StatusFound)
			return
		}
		s.notFound(w)
	})
	return mux
}

// build writes every page as static HTML into dist/.
func (s *Site) build(dist string) error {
	if err := os.RemoveAll(dist); err != nil {
		return err
	}
	write := func(path string, fn func(f *os.File) error) error {
		if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
			return err
		}
		f, err := os.Create(path)
		if err != nil {
			return err
		}
		defer f.Close()
		return fn(f)
	}
	for _, p := range s.Pages {
		dir := filepath.Join(dist, "docs", p.Slug)
		if err := write(filepath.Join(dir, "index.html"), func(f *os.File) error {
			return s.Tmpl.ExecuteTemplate(f, "page.html", s.view(p))
		}); err != nil {
			return err
		}
		if p.Slug != "" {
			if err := write(filepath.Join(dist, "docs", p.Slug+".md"), func(f *os.File) error {
				_, err := f.WriteString(p.Raw)
				return err
			}); err != nil {
				return err
			}
		}
	}
	for _, p := range s.Free {
		if err := write(filepath.Join(dist, p.Slug, "index.html"), func(f *os.File) error {
			return s.Tmpl.ExecuteTemplate(f, "page.html", s.view(p))
		}); err != nil {
			return err
		}
		if p.Slug != "" {
			if err := write(filepath.Join(dist, p.Slug+".md"), func(f *os.File) error { _, err := f.WriteString(p.Raw); return err }); err != nil {
				return err
			}
		}
	}
	// A static host has no server to redirect, so every exact entry of routes.json becomes a small page that
	// forwards the visitor (and names the target for search engines). "/prefix/*" entries need the host's own rules.
	for from, r := range s.Redirects {
		if strings.HasSuffix(from, "*") || from == "" {
			continue
		}
		page := fmt.Sprintf(`<!doctype html><meta charset="utf-8"><title>Redirecting</title><link rel="canonical" href="%s"><meta http-equiv="refresh" content="0; url=%s"><a href="%s">Continue to %s</a>`+"\n", r.To, r.To, r.To, r.To)
		if err := write(filepath.Join(dist, strings.Trim(from, "/"), "index.html"), func(f *os.File) error { _, err := f.WriteString(page); return err }); err != nil {
			return err
		}
	}
	if err := write(filepath.Join(dist, "404.html"), func(f *os.File) error {
		return s.Tmpl.ExecuteTemplate(f, "page.html", s.view(s.NotFound))
	}); err != nil {
		return err
	}
	if err := write(filepath.Join(dist, "search-index.json"), func(f *os.File) error {
		return json.NewEncoder(f).Encode(s.searchIndex())
	}); err != nil {
		return err
	}
	// Copy static files
	return filepath.WalkDir("static", func(path string, d fs.DirEntry, err error) error {
		if err != nil || d.IsDir() {
			return err
		}
		b, err := os.ReadFile(path)
		if err != nil {
			return err
		}
		return write(filepath.Join(dist, path), func(f *os.File) error { _, err := f.Write(b); return err })
	})
}

func main() {
	content := flag.String("content", "../../content", "content folder: docs/ (the documentation) and any other folders or pages, served at their own path")
	flag.Parse()

	site, err := loadSite(*content)
	if err != nil {
		log.Fatal(err)
	}
	if flag.Arg(0) == "build" {
		if err := site.build("dist"); err != nil {
			log.Fatal(err)
		}
		fmt.Println("built", len(site.Pages)+len(site.Free), "pages into dist/")
		return
	}
	addr := ":8080"
	if v := os.Getenv("PORT"); v != "" {
		addr = ":" + v
	}
	log.Println("serving on", addr)
	log.Fatal(http.ListenAndServe(addr, site.handler()))
}

// assetVersion is a short hash of the CSS and JS files. It is added to their URLs (?v=...), so a
// browser that cached an older copy fetches the new one as soon as any of them changes.
func assetVersion() string {
	h := sha1.New()
	for _, dir := range []string{"static/css", "static/js"} {
		entries, _ := os.ReadDir(dir)
		for _, e := range entries {
			if b, err := os.ReadFile(filepath.Join(dir, e.Name())); err == nil {
				h.Write([]byte(e.Name()))
				h.Write(b)
			}
		}
	}
	return hex.EncodeToString(h.Sum(nil))[:10]
}
