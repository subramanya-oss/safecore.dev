package main

// md.go — a small Markdown renderer built only on the standard library.
//
// Supported: headings (with ids), paragraphs, ordered and unordered lists,
// fenced code blocks (with an optional title), block quotes, callouts
// ("> [!NOTE]"), tables, horizontal rules, images, links, bold, italic and
// inline code, plus ":::" containers: tabs, details, cards, steps and
// titled callouts. It is deliberately small; swap in goldmark later if you need
// the full CommonMark spec.

import (
	"fmt"
	"html"
	"os"
	"path/filepath"
	"regexp"
	"strings"
)

// Heading is one entry in a page's "On this page" list.
type Heading struct {
	Level int
	ID    string
	Text  string
	Num   int // step number in a guide (0 for ordinary headings)
}

// Rendered is the result of converting one Markdown body.
type Rendered struct {
	HTML     string
	Headings []Heading
	Text     string // plain text, used by the search index
}

// ---------------------------------------------------------------------
// Inline formatting
// ---------------------------------------------------------------------

var (
	reCode   = regexp.MustCompile("`([^`]+)`")
	reImage  = regexp.MustCompile(`!\[([^\]]*)\]\(([^)\s]+)\)`)
	reLink   = regexp.MustCompile(`\[([^\]]+)\]\(([^)\s]+)\)`)
	reBold   = regexp.MustCompile(`\*\*([^*]+)\*\*`)
	reItalic = regexp.MustCompile(`(^|[^*])\*([^*\s][^*]*)\*`)
)

// inline converts inline Markdown to HTML. Code spans are lifted out first
// so their contents are never touched by the other rules.
func inline(s string) string {
	var codes []string
	s = reCode.ReplaceAllStringFunc(s, func(m string) string {
		inner := reCode.FindStringSubmatch(m)[1]
		codes = append(codes, "<code>"+html.EscapeString(inner)+"</code>")
		return fmt.Sprintf("\x00%d\x00", len(codes)-1)
	})

	s = html.EscapeString(s)
	s = reImage.ReplaceAllString(s, `<img src="$2" alt="$1" loading="lazy">`)
	s = reLink.ReplaceAllStringFunc(s, func(m string) string {
		p := reLink.FindStringSubmatch(m)
		return fmt.Sprintf(`<a href="%s">%s</a>`, p[2], p[1])
	})
	s = reBold.ReplaceAllString(s, "<strong>$1</strong>")
	s = reItalic.ReplaceAllString(s, "$1<em>$2</em>")

	for i, c := range codes {
		s = strings.Replace(s, fmt.Sprintf("\x00%d\x00", i), c, 1)
	}
	return s
}

// ---------------------------------------------------------------------
// Slugs
// ---------------------------------------------------------------------

var reNonSlug = regexp.MustCompile(`[^a-z0-9]+`)

func slugify(s string) string {
	s = strings.ToLower(s)
	s = reNonSlug.ReplaceAllString(s, "-")
	return strings.Trim(s, "-")
}

var reTags = regexp.MustCompile(`<[^>]+>`)

func stripTags(s string) string {
	return html.UnescapeString(reTags.ReplaceAllString(s, ""))
}

// ---------------------------------------------------------------------
// Block parsing
// ---------------------------------------------------------------------

var (
	reHeading  = regexp.MustCompile(`^(#{1,6})\s+(.*?)\s*#*$`)
	reUL       = regexp.MustCompile(`^(\s*)[-*+]\s+(.*)$`)
	reOL       = regexp.MustCompile(`^(\s*)\d+[.)]\s+(.*)$`)
	reHR       = regexp.MustCompile(`^(-{3,}|\*{3,}|_{3,})$`)
	reFence    = regexp.MustCompile("^```\\s*([A-Za-z0-9_+-]*)\\s*(.*)$")
	reTitle    = regexp.MustCompile(`title="([^"]*)"`)
	reAlert    = regexp.MustCompile(`^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$`)
	reBox      = regexp.MustCompile(`^(:{3,})\s*([a-z]+)\s*(.*)$`)
	reTile     = regexp.MustCompile(`^[-*]\s+\[([^\]]+)\]\(([^)\s]+)\)\s*(?:\{([a-z-]+)\})?\s*$`)
	reStep     = regexp.MustCompile(`^\d+[.)]\s+(.*)$`)
	reCardLine = regexp.MustCompile(`^[-*]\s+\[([^\]]+)\]\(([^)\s]+)\)\s*(?:\{([a-z-]+)\})?\s*(?:[:—-]\s*(.*))?$`)
	reTableSep = regexp.MustCompile(`^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$`)
)

// Render converts a Markdown body into HTML plus its heading list.
func Render(src string) Rendered {
	lines := strings.Split(strings.ReplaceAll(src, "\r\n", "\n"), "\n")
	var out strings.Builder
	var heads []Heading
	var text strings.Builder
	used := map[string]int{}

	uniqueID := func(base string) string {
		if base == "" {
			base = "section"
		}
		n := used[base]
		used[base]++
		if n == 0 {
			return base
		}
		return fmt.Sprintf("%s-%d", base, n)
	}

	i := 0
	for i < len(lines) {
		line := lines[i]
		trim := strings.TrimSpace(line)

		switch {
		// Blank line
		case trim == "":
			i++

		// Container block: "::: kind arg" ... ":::" (tabs, details, cards, steps, callouts)
		case reBox.MatchString(trim):
			m := reBox.FindStringSubmatch(trim)
			closer := m[1] // the closing line is a run of colons exactly this long
			i++
			var inner []string
			inFence := false
			for i < len(lines) {
				t := strings.TrimSpace(lines[i])
				if strings.HasPrefix(t, "```") {
					inFence = !inFence
				}
				if !inFence && t == closer {
					break
				}
				inner = append(inner, lines[i])
				i++
			}
			i++ // closing fence
			// Step headings in a guide join the "On this page" list through this callback
			addHead := func(level int, text string, num int) string {
				id := uniqueID(slugify(stripTags(text)))
				heads = append(heads, Heading{Level: level, ID: id, Text: stripTags(text), Num: num})
				return id
			}
			h, plain := container(m[2], strings.TrimSpace(m[3]), inner, addHead)
			text.WriteString(plain)
			out.WriteString(h)

		// Fenced code block
		case reFence.MatchString(trim):
			m := reFence.FindStringSubmatch(trim)
			lang, rest := m[1], m[2]
			title := ""
			if t := reTitle.FindStringSubmatch(rest); t != nil {
				title = t[1]
			}
			i++
			var code []string
			for i < len(lines) && !strings.HasPrefix(strings.TrimSpace(lines[i]), "```") {
				code = append(code, lines[i])
				i++
			}
			i++ // closing fence
			// ```mermaid becomes a diagram: docs.js loads Mermaid and draws it from data-src
			if lang == "mermaid" {
				src := strings.Join(code, "\n")
				fmt.Fprintf(&out, `<figure class="diagram"><pre class="mermaid" data-src="%s">%s</pre></figure>`+"\n", html.EscapeString(src), html.EscapeString(src))
				continue
			}
			// "icon-only" keeps the title bar and its icon but hides the title text
			out.WriteString(codeBlockWith(strings.Join(code, "\n"), lang, title, strings.Contains(rest, "icon-only")))

		// Heading
		case reHeading.MatchString(trim):
			m := reHeading.FindStringSubmatch(trim)
			level := len(m[1])
			inner := inline(m[2])
			plain := stripTags(inner)
			id := uniqueID(slugify(plain))
			if level == 2 || level == 3 {
				heads = append(heads, Heading{Level: level, ID: id, Text: plain})
			}
			text.WriteString(plain + "\n")
			fmt.Fprintf(&out, `<h%d id="%s"><a class="anchor" href="#%s" aria-label="Link to this section">%s</a></h%d>`+"\n", level, id, id, inner, level)
			i++

		// Horizontal rule
		case reHR.MatchString(trim):
			out.WriteString("<hr>\n")
			i++

		// Block quote or callout
		case strings.HasPrefix(trim, ">"):
			var q []string
			for i < len(lines) && strings.HasPrefix(strings.TrimSpace(lines[i]), ">") {
				l := strings.TrimSpace(lines[i])
				l = strings.TrimPrefix(l, ">")
				l = strings.TrimPrefix(l, " ")
				q = append(q, l)
				i++
			}
			if len(q) > 0 && reAlert.MatchString(strings.TrimSpace(q[0])) {
				kind := reAlert.FindStringSubmatch(strings.TrimSpace(q[0]))[1]
				inner := Render(strings.Join(q[1:], "\n"))
				text.WriteString(inner.Text)
				out.WriteString(calloutHTML(strings.ToLower(kind), strings.Title(strings.ToLower(kind)), inner.HTML))
			} else {
				inner := Render(strings.Join(q, "\n"))
				text.WriteString(inner.Text)
				out.WriteString("<blockquote>" + inner.HTML + "</blockquote>\n")
			}

		// Table: a header row followed by a separator row
		case strings.Contains(trim, "|") && i+1 < len(lines) && reTableSep.MatchString(strings.TrimSpace(lines[i+1])):
			header := splitRow(trim)
			i += 2
			var rows [][]string
			for i < len(lines) && strings.Contains(lines[i], "|") && strings.TrimSpace(lines[i]) != "" {
				rows = append(rows, splitRow(strings.TrimSpace(lines[i])))
				i++
			}
			out.WriteString(`<div class="table-wrapper"><table><thead><tr>`)
			for _, h := range header {
				out.WriteString("<th>" + inline(h) + "</th>")
				text.WriteString(h + " ")
			}
			out.WriteString("</tr></thead><tbody>")
			for _, r := range rows {
				out.WriteString("<tr>")
				for _, c := range r {
					out.WriteString("<td>" + inline(c) + "</td>")
					text.WriteString(c + " ")
				}
				out.WriteString("</tr>")
			}
			out.WriteString("</tbody></table></div>\n")

		// Lists
		case reUL.MatchString(line) || reOL.MatchString(line):
			ordered := reOL.MatchString(line) && !reUL.MatchString(line)
			tag := "ul"
			if ordered {
				tag = "ol"
			}
			out.WriteString("<" + tag + ">\n")
			for i < len(lines) {
				l := lines[i]
				var item string
				if m := reUL.FindStringSubmatch(l); m != nil && !ordered {
					item = m[2]
				} else if m := reOL.FindStringSubmatch(l); m != nil && ordered {
					item = m[2]
				} else {
					break
				}
				i++
				// Continuation lines (indented, not a new bullet)
				for i < len(lines) && strings.HasPrefix(lines[i], "  ") && !reUL.MatchString(lines[i]) && !reOL.MatchString(lines[i]) && strings.TrimSpace(lines[i]) != "" {
					item += " " + strings.TrimSpace(lines[i])
					i++
				}
				text.WriteString(item + "\n")
				out.WriteString("<li>" + inline(item) + "</li>\n")
			}
			out.WriteString("</" + tag + ">\n")

		// Paragraph: runs until a blank line or the start of another block
		default:
			var p []string
			for i < len(lines) {
				t := strings.TrimSpace(lines[i])
				if t == "" || reFence.MatchString(t) || reHeading.MatchString(t) || strings.HasPrefix(t, ">") || strings.HasPrefix(t, ":::") || reHR.MatchString(t) {
					break
				}
				if len(p) > 0 && (reUL.MatchString(lines[i]) || reOL.MatchString(lines[i])) {
					break
				}
				p = append(p, t)
				i++
			}
			para := strings.Join(p, " ")
			text.WriteString(para + "\n")
			out.WriteString("<p>" + inline(para) + "</p>\n")
		}
	}

	return Rendered{HTML: out.String(), Headings: heads, Text: text.String()}
}

// callout kinds that "::: note Custom title" may use
var calloutKinds = map[string]bool{"note": true, "tip": true, "important": true, "warning": true, "caution": true}

// container renders one ":::" block. It returns the HTML and its plain text.
func container(kind, arg string, inner []string, addHead func(level int, text string, num int) string) (string, string) {
	body := strings.Join(inner, "\n")
	var b strings.Builder

	switch {
	// ::: tabs — each fenced block inside becomes one tab, labelled by its title
	case kind == "tabs" && hasTabBlocks(inner):
		return richTabs(inner)

	case kind == "tabs":
		type tab struct{ label, lang, code string }
		var tabs []tab
		for j := 0; j < len(inner); j++ {
			t := strings.TrimSpace(inner[j])
			if !reFence.MatchString(t) {
				continue
			}
			fm := reFence.FindStringSubmatch(t)
			label := fm[1]
			if tt := reTitle.FindStringSubmatch(fm[2]); tt != nil {
				label = tt[1]
			}
			var code []string
			for j++; j < len(inner) && !strings.HasPrefix(strings.TrimSpace(inner[j]), "```"); j++ {
				code = append(code, inner[j])
			}
			tabs = append(tabs, tab{label, fm[1], strings.Join(code, "\n")})
		}
		b.WriteString(`<figure class="code-tabs"><div class="code-tabs__bar" role="tablist">`)
		for n, t := range tabs {
			fmt.Fprintf(&b, `<button type="button" role="tab" aria-selected="%t">%s</button>`, n == 0, html.EscapeString(t.label))
		}
		b.WriteString(`</div>`)
		for n, t := range tabs {
			hidden := ""
			if n != 0 {
				hidden = " hidden"
			}
			fmt.Fprintf(&b, `<div class="code-tabs__panel" role="tabpanel"%s>%s</div>`, hidden, codeBlock(t.code, t.lang, ""))
		}
		b.WriteString(`</figure>` + "\n")
		return b.String(), ""

	// ::: lineart active-scanning — an SVG line drawing, mounted by static/js/lineart-<name>.js.
	// The lines inside the block describe it for screen readers.
	case kind == "lineart":
		label := html.EscapeString(strings.TrimSpace(strings.Join(inner, " ")))
		scene := ""
		if arg == "storyboard" {
			var steps []string
			for _, l := range inner {
				if l = strings.TrimSpace(l); l != "" {
					steps = append(steps, l)
				}
			}
			scene = ` data-scene="` + html.EscapeString(strings.Join(steps, "|")) + `"`
			words := make([]string, len(steps))
			for i, st := range steps {
				_, words[i], _ = strings.Cut(st, ":")
			}
			label = html.EscapeString(strings.Join(words, ", then "))
		}
		return `<div class="lineart lineart--` + html.EscapeString(arg) + `" data-lineart="` + html.EscapeString(arg) + `"` + scene + ` role="img" aria-label="` + label + `"></div>`, ""

	// ::: animation grid — a standalone canvas drawing (grid, endpoint, flow, cube, stack).
	// "height=320" sets its height in pixels; the words after the name become its label.
	case kind == "animation":
		name, label, height := "grid", "", "360"
		for k, f := range strings.Fields(arg) {
			switch {
			case k == 0:
				name = f
			case strings.HasPrefix(f, "height="):
				height = strings.TrimPrefix(f, "height=")
			default:
				label += " " + f
			}
		}
		label = strings.TrimSpace(label)
		if label == "" {
			label = "Animated illustration"
		}
		fmt.Fprintf(&b, `<figure class="anim" style="--anim-h:%spx"><canvas data-visual="%s" role="img" aria-label="%s"></canvas></figure>`+"\n",
			html.EscapeString(height), html.EscapeString(name), html.EscapeString(label))
		return b.String(), ""

	// ::: pagehero cube — a page header: eyebrow, two-tone title, lead, buttons and a large honeycomb shape.
	//   Eyebrow line:  Inference {cube}
	//   Title line:    # Production inference | from endpoint to engine   ("accent=last" colours the second half)
	//   Buttons:       - [Get started](/docs/...)   (the first is the white one)
	//   Anything else is the lead paragraph.  Shapes: cube, stack, steps.
	// :::: band deep|raised|light — a full-width section with its own background; the content inside is ordinary
	// Markdown (and any other block). On a "layout: landing" page the bands run edge to edge.
	case kind == "band":
		v := strings.Fields(arg)
		tone := "deep"
		if len(v) > 0 {
			tone = v[0]
		}
		in := Render(body)
		fmt.Fprintf(&b, `<section class="sect sect--%s"><div class="sect__in">%s</div></section>`+"\n", html.EscapeString(tone), in.HTML)
		return b.String(), in.Text

	// ::: homehero — the centred opening of a landing page: a title, a lead, buttons and the four honeycomb shapes.
	//   # Building blocks for | production AI        (second half is green)
	//   Lead text
	//   - [Get started](/link)
	//   - [Contact us](/link)
	// "::: homehero noshapes" leaves the shapes out.
	case kind == "homehero":
		var title []string
		var lead, btns []string
		for _, l := range inner {
			t := strings.TrimSpace(l)
			switch {
			case t == "":
			case strings.HasPrefix(t, "# "):
				title = strings.Split(strings.TrimSpace(t[2:]), "|")
			default:
				if c := reCardLine.FindStringSubmatch(t); c != nil {
					cls := "pagehero__btn"
					if len(btns) == 0 {
						cls += " is-primary"
					}
					btns = append(btns, fmt.Sprintf(`<a class="%s" href="%s">%s</a>`, cls, html.EscapeString(c[2]), html.EscapeString(c[1])))
				} else {
					lead = append(lead, t)
				}
			}
		}
		b.WriteString(`<section class="hh"><h2 class="hh__title">`)
		var plain strings.Builder
		for i, t := range title {
			t = strings.TrimSpace(t)
			if i == 1 {
				b.WriteString(` <span class="is-accent">` + html.EscapeString(t) + `</span>`)
			} else {
				b.WriteString(html.EscapeString(t))
			}
			plain.WriteString(t + " ")
		}
		b.WriteString(`</h2>`)
		if len(lead) > 0 {
			b.WriteString(`<p class="hh__lead">` + inline(strings.Join(lead, " ")) + `</p>`)
			plain.WriteString(strings.Join(lead, " ") + "\n")
		}
		b.WriteString(`<div class="pagehero__cta">` + strings.Join(btns, "") + `</div>`)
		if !strings.Contains(arg, "noshapes") {
			b.WriteString(`<canvas class="hh__art" data-visual="hero" aria-hidden="true"></canvas>`)
		}
		b.WriteString(`</section>` + "\n")
		return b.String(), plain.String()

	// ::: marquee — a label and a row of names that scrolls sideways without stopping (it pauses on hover).
	//   Trusted by the world's leading AI teams
	//   - Linear
	//   - Meta
	case kind == "marquee":
		label := ""
		var items strings.Builder
		var plain strings.Builder
		for _, l := range inner {
			t := strings.TrimSpace(l)
			switch {
			case t == "":
			case strings.HasPrefix(t, "- ") || strings.HasPrefix(t, "* "):
				name := strings.TrimSpace(t[2:])
				items.WriteString(`<li class="mq__item">` + html.EscapeString(name) + `</li>`)
				plain.WriteString(name + " ")
			default:
				label = t
			}
		}
		fmt.Fprintf(&b, `<section class="mq" aria-label="%s"><p class="mq__label">%s</p><div class="mq__view"><ul class="mq__track">%s</ul><ul class="mq__track" aria-hidden="true">%s</ul></div></section>`+"\n",
			html.EscapeString(label), inline(label), items.String(), items.String())
		return b.String(), label + " " + plain.String()

	case kind == "pagehero":
		return pageHero(arg, inner)

	// Sections of the product pages. Each line is "- field | field | ...":
	//   ::: diagrams    - Title | visual | Text | /link          (numbered cards with a line drawing)
	//   ::: panels      - Title | visual | Text | left note | right note   (two animated panels)
	//   ::: modelcards  - Name | Maker | Tag, Tag | /link       (a row that scrolls sideways)
	//   ::: quotes      - Tag | Quote | Name | Role               (testimonial cards)
	//   ::: cta         # Ship your first app | in minutes, then buttons and a note
	case kind == "gallery":
		return galleryBlock(arg, inner)

	case kind == "diagrams" || kind == "panels" || kind == "modelcards" || kind == "quotes" || kind == "cta":
		return productBlock(kind, arg, inner)

	// ::: explainer — tabs on the left (label, text, feature list), one animated drawing on the right.
	// Each tab starts with "=== Label {icon} visual=grid command="modal deploy"".
	case kind == "explainer":
		return explainer(inner)

	// :::: hero — two columns (7fr / 4fr): text and prompt on the left, a diagram on the right.
	// A line "===" splits the columns. Use four colons so ":::" blocks can sit inside.
	case kind == "hero":
		left, right := body, ""
		if k := strings.Index("\n"+body+"\n", "\n===\n"); k >= 0 {
			left, right = body[:max(k-1, 0)], body[k+4:]
		}
		l, r := Render(left), Render(right)
		fmt.Fprintf(&b, `<div class="doc-hero"><div class="doc-hero__main">%s</div><div class="doc-hero__side">%s</div></div>`+"\n", l.HTML, r.HTML)
		return b.String(), l.Text + r.Text

	// ::: details Summary — an expandable section
	case kind == "details":
		r := Render(body)
		fmt.Fprintf(&b, `<details class="detail"><summary>%s</summary><div class="detail__body">%s</div></details>`+"\n", inline(arg), r.HTML)
		return b.String(), arg + "\n" + r.Text

	// ::: cards (or "cards 3") — a grid of linked cards, one "- [Title](url): text" per line
	case kind == "cards":
		cols := "2"
		if strings.Contains(arg, "3") {
			cols = "3"
		}
		pattern := ""
		if strings.Contains(arg, "pattern") {
			pattern = " doc-cards--pattern" // adds a decorative line pattern behind each card
		}
		if strings.Contains(arg, "horizontal") {
			pattern += " doc-cards--row" // icon on the left, text on the right
		}
		fmt.Fprintf(&b, `<div class="doc-cards doc-cards--%s%s">`, cols, pattern)
		var plain strings.Builder
		for _, l := range inner {
			c := reCardLine.FindStringSubmatch(strings.TrimSpace(l))
			if c == nil {
				continue
			}
			// Optional {icon} puts a 28px line glyph at the top of the card
			glyph := ""
			if c[3] != "" {
				glyph = `<svg class="card__glyph" aria-hidden="true"><use href="#i-t-` + c[3] + `"/></svg>`
			}
			fmt.Fprintf(&b, `<a class="card" href="%s">%s<span class="card__text"><strong class="card__title">%s</strong><span class="card__desc">%s</span></span></a>`,
				html.EscapeString(c[2]), glyph, html.EscapeString(c[1]), inline(c[4]))
			plain.WriteString(c[1] + " " + c[4] + "\n")
		}
		b.WriteString("</div>\n")
		return b.String(), plain.String()

	// ::: steps — "1. Title" lines, each followed by an indented body
	case kind == "steps":
		type step struct {
			title string
			body  []string
		}
		var steps []step
		for _, l := range inner {
			if sm := reStep.FindStringSubmatch(l); sm != nil {
				steps = append(steps, step{title: sm[1]})
			} else if len(steps) > 0 {
				steps[len(steps)-1].body = append(steps[len(steps)-1].body, strings.TrimPrefix(strings.TrimPrefix(strings.TrimPrefix(l, " "), " "), " "))
			}
		}
		var plain strings.Builder

		// "::: steps guide": each step is a numbered H2 that also appears in "On this page"
		if arg == "guide" {
			b.WriteString(`<ol class="guide-steps">`)
			for n, s := range steps {
				r := Render(strings.Join(s.body, "\n"))
				id := addHead(2, inline(s.title), n+1)
				fmt.Fprintf(&b, `<li class="guide-step"><div class="guide-step__main"><h2 id="%s" class="guide-step__title"><a class="anchor" href="#%s" aria-label="Link to this section">%s</a></h2><div class="guide-step__body">%s</div></div></li>`,
					id, id, inline(s.title), r.HTML)
				plain.WriteString(s.title + "\n" + r.Text)
			}
			b.WriteString("</ol>\n")
			return b.String(), plain.String()
		}

		b.WriteString(`<ol class="steps">`)
		for _, s := range steps {
			r := Render(strings.Join(s.body, "\n"))
			fmt.Fprintf(&b, `<li><h3 class="steps__title">%s</h3>%s</li>`, inline(s.title), r.HTML)
			plain.WriteString(s.title + "\n" + r.Text)
		}
		b.WriteString("</ol>\n")
		return b.String(), plain.String()

	// ::: prompt Title — a copyable agent prompt; text after a "---" line is a longer optional prompt
	case kind == "prompt":
		return promptBox(arg, inner)

	// ::: tiles — a grid of small linked tiles: "- [Title](url) {icon}"
	case kind == "tiles":
		b.WriteString(`<ul class="doc-tiles">`)
		var plain strings.Builder
		for _, l := range inner {
			t := reTile.FindStringSubmatch(strings.TrimSpace(l))
			if t == nil {
				continue
			}
			icon := t[3]
			if icon == "" {
				icon = "puzzle"
			}
			fmt.Fprintf(&b, `<li><a class="tile" href="%s"><span class="tile__mark" aria-hidden="true"><svg class="icon"><use href="#i-t-%s"/></svg></span><span>%s</span></a></li>`,
				html.EscapeString(t[2]), icon, html.EscapeString(t[1]))
			plain.WriteString(t[1] + "\n")
		}
		b.WriteString("</ul>\n")
		return b.String(), plain.String()

	// ::: rows — items split by "---" lines; the first line of an item is its title ("rows mono" sets titles in code type)
	case kind == "rows":
		return rows(arg, inner)

	// ::: note Custom title — a callout with its own heading
	case calloutKinds[kind]:
		r := Render(body)
		title := arg
		if title == "" {
			title = strings.Title(kind)
		}
		b.WriteString(calloutHTML(kind, inline(title), r.HTML))
		return b.String(), title + "\n" + r.Text
	}

	// Unknown container: render its content plainly
	r := Render(body)
	return r.HTML, r.Text
}

func splitRow(row string) []string {
	row = strings.Trim(row, "|")
	parts := strings.Split(row, "|")
	for i := range parts {
		parts[i] = strings.TrimSpace(parts[i])
	}
	return parts
}

// ---------------------------------------------------------------------
// Code blocks with light syntax tinting
// ---------------------------------------------------------------------

// tokenRe matches, in order: comments, strings, numbers, then words.
var tokenRe = regexp.MustCompile(`(?s)(//[^\n]*|#[^\n]*|--[^\n]*|/\*.*?\*/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|` + "`[^`]*`" + `)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)`)

var keywords = map[string]bool{
	"func": true, "package": true, "import": true, "return": true, "if": true, "else": true, "for": true, "range": true,
	"const": true, "let": true, "var": true, "function": true, "export": true, "default": true, "async": true, "await": true,
	"select": true, "from": true, "where": true, "insert": true, "into": true, "create": true, "table": true, "values": true,
	"true": true, "false": true, "null": true, "nil": true, "type": true, "struct": true, "interface": true, "new": true,
	"SELECT": true, "FROM": true, "WHERE": true, "INSERT": true, "INTO": true, "CREATE": true, "TABLE": true, "VALUES": true,
}

func highlight(code, lang string) string {
	// Shell and plain output are left untinted: tinting a prompt looks noisy.
	if lang == "" || lang == "text" || lang == "bash" || lang == "sh" || lang == "shell" {
		return html.EscapeString(code)
	}
	var b strings.Builder
	last := 0
	for _, loc := range tokenRe.FindAllStringSubmatchIndex(code, -1) {
		b.WriteString(html.EscapeString(code[last:loc[0]]))
		tok := html.EscapeString(code[loc[0]:loc[1]])
		switch {
		case loc[2] >= 0:
			b.WriteString(`<span class="tk-c">` + tok + `</span>`)
		case loc[4] >= 0:
			b.WriteString(`<span class="tk-s">` + tok + `</span>`)
		case loc[6] >= 0:
			b.WriteString(`<span class="tk-n">` + tok + `</span>`)
		default:
			if keywords[code[loc[0]:loc[1]]] {
				b.WriteString(`<span class="tk-k">` + tok + `</span>`)
			} else {
				b.WriteString(tok)
			}
		}
		last = loc[1]
	}
	b.WriteString(html.EscapeString(code[last:]))
	return b.String()
}

func codeBlock(code, lang, title string) string {
	return codeBlockWith(code, lang, title, false)
}

// codeBlockWith renders a code block. With iconOnly set, the title bar shows
// just the icon; the title stays in the page for screen readers.
func codeBlockWith(code, lang, title string, iconOnly bool) string {
	var b strings.Builder
	hasTitle := "false"
	if title != "" {
		hasTitle = "true"
	}
	fmt.Fprintf(&b, `<div class="code-block" data-has-filename="%s">`, hasTitle)
	if title != "" {
		// Title bar: a filled glyph (terminal window or document page) then the title
		glyph := titleGlyph(title, lang, code)
		class := "code-title"
		if iconOnly {
			class += " code-title--icon"
		}
		fmt.Fprintf(&b, `<div class="%s">%s<span>%s</span></div>`, class, glyphSVG(glyph), html.EscapeString(title))
	}
	b.WriteString(`<button class="copy-code" type="button" aria-label="Copy code">` + copyIcon + `</button>`)
	fmt.Fprintf(&b, `<pre><code class="language-%s">%s</code></pre></div>`+"\n", html.EscapeString(lang), highlight(code, lang))
	return b.String()
}

// calloutIcons holds one 16px line icon per callout kind (drawn with currentColor).
var calloutIcons = map[string]string{
	// note: information circle
	"note": `<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>`,
	// tip: light bulb
	"tip": `<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>`,
	// important: speech bubble with a mark
	"important": `<path d="M4 5h16v11H9l-5 4z"/><path d="M12 8v3M12 13.5h.01"/>`,
	// warning: triangle
	"warning": `<path d="M12 3 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>`,
	// caution: octagon
	"caution": `<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="M12 8v5M12 16h.01"/>`,
}

// calloutHTML renders one callout: an icon + label row, then the body.
func calloutHTML(kind, title, body string) string {
	icon := calloutIcons[kind]
	return `<div class="admonition admonition-` + kind + `" role="note">` +
		`<p class="admonition-title"><svg class="admonition-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` + icon + `</svg><span>` + title + `</span></p>` +
		`<div class="admonition-body">` + body + `</div></div>` + "\n"
}

// Code-block icons. The two title glyphs are solid shapes with cut-outs
// (even-odd fill); the copy icon is two thin-lined squares on a 16px grid.
const (
	// terminalGlyph: rounded window with a ">" prompt and a "_" cursor cut out
	terminalGlyph = `<path fill-rule="evenodd" d="M5 4h14a3 3 0 013 3v10a3 3 0 01-3 3H5a3 3 0 01-3-3V7a3 3 0 013-3zM7 8.6l3.9 3.4L7 15.4l-1-1.1L8.8 12 6 9.7zM12.6 14.6h5v1.4h-5z"/>`

	// fileGlyph: page with a folded corner and two text lines cut out
	fileGlyph = `<path fill-rule="evenodd" d="M6 2h8l6 6v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zM13 3.8V9h5.2zM8 12.2h8v1.4H8zM8 15.8h8v1.4H8z"/>`

	// copyIcon: front square plus the corner of a back square
	copyIcon = `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="9" height="9" rx="1"/><path d="M3 10.5H2.5A1.5 1.5 0 011 9V2.5A1.5 1.5 0 012.5 1H9a1.5 1.5 0 011.5 1.5V3"/></svg>`
)

// More generic glyphs, one per kind of file (all solid, even-odd cut-outs).
const (
	// codeGlyph: window with "< >" brackets, for source files
	codeGlyph = `<path fill-rule="evenodd" d="M5 4h14a3 3 0 013 3v10a3 3 0 01-3 3H5a3 3 0 01-3-3V7a3 3 0 013-3zM9.6 8.4L6 12l3.6 3.6 1-1L8 12l2.6-2.6zM14.4 8.4l-1 1L16 12l-2.6 2.6 1 1L18 12z"/>`

	// bracesGlyph: "{ }" on a window, for JSON and similar data
	bracesGlyph = `<path fill-rule="evenodd" d="M5 4h14a3 3 0 013 3v10a3 3 0 01-3 3H5a3 3 0 01-3-3V7a3 3 0 013-3zM10 8H9a1.5 1.5 0 00-1.5 1.5v1.2c0 .5-.4.8-.9.8v1c.5 0 .9.3.9.8v1.2A1.5 1.5 0 009 16h1v-1.2H9.2v-1.5c0-.5-.3-.9-.7-1.3.4-.4.7-.8.7-1.3V9.2H10zM14 8h1a1.5 1.5 0 011.5 1.5v1.2c0 .5.4.8.9.8v1c-.5 0-.9.3-.9.8v1.2A1.5 1.5 0 0115 16h-1v-1.2h.8v-1.5c0-.5.3-.9.7-1.3-.4-.4-.7-.8-.7-1.3V9.2H14z"/>`

	// databaseGlyph: stacked disc, for SQL
	databaseGlyph = `<path fill-rule="evenodd" d="M12 2C7.6 2 4 3.3 4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5c0-1.7-3.6-3-8-3zm0 1.6c3.5 0 6.4.9 6.4 1.4S15.5 6.4 12 6.4 5.6 5.5 5.6 5 8.5 3.6 12 3.6zM18.4 9v3c0 .5-2.9 1.4-6.4 1.4S5.6 12.5 5.6 12V9c1.4.8 3.6 1.2 6.4 1.2S17 9.8 18.4 9z"/>`

	// gearGlyph: cog, for configuration files
	gearGlyph = `<path fill-rule="evenodd" d="M10.3 2h3.4l.5 2.4c.5.2 1 .5 1.5.8l2.3-.8 1.7 2.9-1.8 1.6c.1.5.1 1.1 0 1.6l1.8 1.6-1.7 2.9-2.3-.8c-.5.3-1 .6-1.5.8l-.5 2.4h-3.4l-.5-2.4c-.5-.2-1-.5-1.5-.8l-2.3.8-1.7-2.9 1.8-1.6a5 5 0 010-1.6L4.8 6.4l1.7-2.9 2.3.8c.5-.3 1-.6 1.5-.8zM12 9a3 3 0 100 6 3 3 0 000-6z" transform="translate(0 2.4)"/>`

	// markupGlyph: "</>" slash between brackets, for HTML and XML
	markupGlyph = `<path fill-rule="evenodd" d="M5 4h14a3 3 0 013 3v10a3 3 0 01-3 3H5a3 3 0 01-3-3V7a3 3 0 013-3zM8.8 9L6 12l2.8 3 1-.9L8 12l1.8-2.1zM15.2 9l-1 .9L16 12l-1.8 2.1 1 .9L18 12zM12.9 8l-2.2 8h1.2l2.2-8z"/>`
)

// titleGlyph picks the title-bar icon from the block's title and language:
// a terminal for shells, then by file extension, else a plain document.
func titleGlyph(title, lang, code string) string {
	name := strings.ToLower(title)
	ext := strings.TrimPrefix(filepath.Ext(name), ".")
	if ext == "" {
		ext = strings.ToLower(lang)
	}

	// A file in content/icons/ named after the key (npm.svg, terminal.svg, ts.svg ...) replaces the built-in glyph
	key := ext
	if name == "terminal" {
		key = "terminal"
		if usesPackageManager(code) {
			key = "npm"
		}
	}
	if svg, ok := IconOverrides[key]; ok {
		return svg
	}

	switch {
	case name == "terminal" && usesPackageManager(code):
		return cubeGlyph
	case name == "terminal" || ext == "sh" || ext == "bash" || ext == "shell" || ext == "zsh":
		return terminalGlyph
	case ext == "json" || ext == "jsonc":
		return bracesGlyph
	case ext == "sql":
		return databaseGlyph
	case ext == "yaml" || ext == "yml" || ext == "toml" || ext == "env" || ext == "ini" || strings.Contains(name, "config"):
		return gearGlyph
	case ext == "html" || ext == "xml" || ext == "svg" || ext == "astro" || ext == "vue" || ext == "svelte":
		return markupGlyph
	case ext == "js" || ext == "mjs" || ext == "cjs" || ext == "ts" || ext == "tsx" || ext == "jsx" ||
		ext == "go" || ext == "py" || ext == "rs" || ext == "rb" || ext == "php" || ext == "java" || ext == "c" || ext == "cpp":
		return codeGlyph
	}
	return fileGlyph
}

// cubeGlyph: an outlined box (hexagon with three inner edges), for package-manager commands
const cubeGlyph = `<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/></g>`

// usesPackageManager reports whether a command block starts with a Node package manager.
func usesPackageManager(code string) bool {
	first := strings.Fields(strings.TrimLeft(code, " \t\n$"))
	if len(first) == 0 {
		return false
	}
	switch first[0] {
	case "npm", "npx", "pnpm", "pnpx", "yarn", "bun", "bunx":
		return true
	}
	return false
}

// hasTabBlocks reports whether a "tabs" container uses "::: tab Label" blocks
// (rich tabs) rather than bare fenced code blocks.
func hasTabBlocks(inner []string) bool {
	for _, l := range inner {
		if reTabOpen.MatchString(strings.TrimSpace(l)) {
			return true
		}
	}
	return false
}

var reTabOpen = regexp.MustCompile(`^:::\s*tab\s+(.+)$`)

// splitBlocks cuts container lines into blocks that start at an opener line and
// end at a bare ":::" (fences are skipped so code can contain colons).
func splitBlocks(inner []string, opener *regexp.Regexp) (labels []string, bodies [][]string) {
	for j := 0; j < len(inner); j++ {
		om := opener.FindStringSubmatch(strings.TrimSpace(inner[j]))
		if om == nil {
			continue
		}
		var body []string
		inFence := false
		for j++; j < len(inner); j++ {
			t := strings.TrimSpace(inner[j])
			if strings.HasPrefix(t, "```") {
				inFence = !inFence
			}
			if !inFence && t == ":::" {
				break
			}
			body = append(body, inner[j])
		}
		labels = append(labels, om[1])
		bodies = append(bodies, body)
	}
	return labels, bodies
}

// richTabs renders tabs whose panels hold full Markdown (paragraphs, code, callouts).
func richTabs(inner []string) (string, string) {
	labels, bodies := splitBlocks(inner, reTabOpen)
	var b, plain strings.Builder
	b.WriteString(`<figure class="code-tabs code-tabs--rich"><div class="code-tabs__bar" role="tablist">`)
	for n, label := range labels {
		fmt.Fprintf(&b, `<button type="button" role="tab" aria-selected="%t">%s</button>`, n == 0, html.EscapeString(label))
	}
	b.WriteString(`</div>`)
	for n, body := range bodies {
		r := Render(strings.Join(body, "\n"))
		hidden := ""
		if n != 0 {
			hidden = " hidden"
		}
		fmt.Fprintf(&b, `<div class="code-tabs__panel code-tabs__panel--rich" role="tabpanel"%s>%s</div>`, hidden, r.HTML)
		plain.WriteString(labels[n] + "\n" + r.Text)
	}
	b.WriteString("</figure>\n")
	return b.String(), plain.String()
}

// promptBox renders the "set up your agent" box: a title, a copy button, the
// prompt in a mono panel, and an optional longer prompt behind a toggle.
func promptBox(title string, inner []string) (string, string) {
	var main, more []string
	label := ""
	target := &main
	for _, l := range inner {
		if strings.HasPrefix(strings.TrimSpace(l), "---") && target == &main {
			target = &more
			label = strings.TrimSpace(strings.TrimLeft(strings.TrimSpace(l), "-"))
			continue
		}
		*target = append(*target, l)
	}
	mainText := strings.TrimSpace(strings.Join(main, "\n"))
	moreText := strings.TrimSpace(strings.Join(more, "\n"))

	var b strings.Builder
	b.WriteString(`<div class="agent-prompt" data-agent-prompt>`)
	fmt.Fprintf(&b, `<div class="agent-prompt__head"><p class="agent-prompt__title">%s</p><button type="button" class="agent-prompt__copy" data-copy-agent-prompt>`+agentMarker+`<span>Copy prompt</span></button></div>`, inline(title))
	fmt.Fprintf(&b, `<div class="agent-prompt__body" data-prompt-body><pre class="agent-prompt__text"><code>%s</code></pre><button type="button" class="agent-prompt__expand" data-prompt-expand aria-label="Show the full prompt" aria-expanded="false"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg></button></div>`, html.EscapeString(mainText))
	if moreText != "" {
		fmt.Fprintf(&b, `<details class="agent-prompt__more"><summary><span class="agent-prompt__label">%s</span><span class="agent-prompt__toggle">Show full prompt</span></summary><pre class="agent-prompt__text"><code>%s</code></pre></details>`, inline(label), html.EscapeString(moreText))
	}
	b.WriteString("</div>\n")
	return b.String(), title + "\n" + mainText + "\n"
}

// rows renders divider-separated entries. Each entry's first line is its title,
// the rest is Markdown. Used for feature lists and troubleshooting.
func rows(arg string, inner []string) (string, string) {
	var entries [][]string
	cur := []string{}
	for _, l := range inner {
		if strings.TrimSpace(l) == "---" {
			entries = append(entries, cur)
			cur = []string{}
			continue
		}
		cur = append(cur, l)
	}
	entries = append(entries, cur)

	class := "rows"
	if strings.Contains(arg, "mono") {
		class += " rows--mono" // titles set in the code font, for error messages
	}
	var b, plain strings.Builder
	fmt.Fprintf(&b, `<div class="%s">`, class)
	for _, e := range entries {
		// drop leading blank lines, then split off the title line
		for len(e) > 0 && strings.TrimSpace(e[0]) == "" {
			e = e[1:]
		}
		if len(e) == 0 {
			continue
		}
		r := Render(strings.Join(e[1:], "\n"))
		fmt.Fprintf(&b, `<div class="rows__item"><p class="rows__title">%s</p><div class="rows__body">%s</div></div>`, inline(strings.TrimSpace(e[0])), r.HTML)
		plain.WriteString(e[0] + "\n" + r.Text)
	}
	b.WriteString("</div>\n")
	return b.String(), plain.String()
}

// IconOverrides maps a key (such as "npm", "terminal" or "ts") to a complete
// <svg> element loaded from content/icons/. It is filled in by main at start-up.
var IconOverrides = map[string]string{}

// glyphSVG wraps a built-in glyph's shapes in an <svg>. An override from
// content/icons/ is already a complete <svg> element, so it passes through.
func glyphSVG(glyph string) string {
	if strings.HasPrefix(glyph, "<svg") {
		return glyph
	}
	return `<svg viewBox="0 0 24 24" aria-hidden="true">` + glyph + `</svg>`
}

var (
	reSVGOpen = regexp.MustCompile(`(?s)<svg\b([^>]*)>(.*)</svg>`)
	reViewBox = regexp.MustCompile(`viewBox="[^"]*"`)
)

// LoadIcons reads every *.svg in dir into IconOverrides. Each file keeps its
// own viewBox and shapes; fills are set to the text colour by the stylesheet.
func LoadIcons(files map[string][]byte) {
	for name, data := range files {
		m := reSVGOpen.FindSubmatch(data)
		if m == nil {
			continue
		}
		box := reViewBox.FindString(string(m[1]))
		if box == "" {
			box = `viewBox="0 0 24 24"`
		}
		key := strings.TrimSuffix(strings.ToLower(filepath.Base(name)), ".svg")
		IconOverrides[key] = `<svg ` + box + ` aria-hidden="true">` + string(m[2]) + `</svg>`
	}
}

// agentMarker stands where a prompt box's provider icons go. main replaces it
// once site.json is loaded (see agentIconsHTML).
const agentMarker = "<!--agent-icons-->"

// agentIconsHTML builds the icon row for the "Copy prompt" button from the
// configured agents. Each icon is content/icons/<icon>.svg when that file
// exists, otherwise a built-in glyph. With no agents it falls back to a copy icon.
func agentIconsHTML(agents []Agent) string {
	if len(agents) == 0 {
		return copyIcon
	}
	var b strings.Builder
	b.WriteString(`<span class="agent-icons">`)
	for _, a := range agents {
		name := html.EscapeString(a.Name)
		if svg, ok := IconOverrides[strings.ToLower(a.Icon)]; ok {
			fmt.Fprintf(&b, `<span class="agent-icon agent-icon--solid" title="%s">%s</span>`, name, svg)
			continue
		}
		// static/logos/<icon>.svg (with an optional <icon>-dark.svg for the dark theme)
		key := strings.ToLower(a.Icon)
		if _, err := os.Stat(filepath.Join("static", "logos", key+".svg")); err == nil && !strings.ContainsAny(key, "/\\.") {
			if logoHasDark(key) {
				fmt.Fprintf(&b, `<span class="agent-icon agent-icon--logo" title="%s"><img class="tile__logo--light" src="/static/logos/%s.svg" alt="" width="14" height="14"><img class="tile__logo--dark" src="/static/logos/%s-dark.svg" alt="" width="14" height="14"></span>`, name, key, key)
			} else {
				fmt.Fprintf(&b, `<span class="agent-icon agent-icon--logo" title="%s"><img src="/static/logos/%s.svg" alt="" width="14" height="14"></span>`, name, key)
			}
			continue
		}
		fmt.Fprintf(&b, `<span class="agent-icon" title="%s"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-t-%s"/></svg></span>`, name, html.EscapeString(a.Icon))
	}
	b.WriteString(`</span>`)
	return b.String()
}

// reExplainerTab matches a section header: === Label {icon} key=value key="two words"
var reExplainerTab = regexp.MustCompile(`^===\s+(.+?)(?:\s+\{([a-z-]+)\})?((?:\s+[a-z]+=(?:"[^"]*"|\S+))*)\s*$`)
var reExplainerOpt = regexp.MustCompile(`([a-z]+)=(?:"([^"]*)"|(\S+))`)

var explainerSeq int

// explainer renders the workloads block: a sticky tab list on the left and one section per
// tab, each with its text and an animated stage. The section body is ordinary Markdown.
// Options: visual=endpoint|sandboxes|flow|functions, command="text typed in the terminal",
// label="what the stage shows" (for screen readers).
func explainer(inner []string) (string, string) {
	type tab struct {
		label, icon, visual, command, aria, id string
		body                                   []string
	}
	var tabs []*tab
	explainerSeq++
	for _, l := range inner {
		if m := reExplainerTab.FindStringSubmatch(strings.TrimSpace(l)); m != nil {
			t := &tab{label: m[1], icon: m[2], visual: "endpoint"}
			for _, o := range reExplainerOpt.FindAllStringSubmatch(m[3], -1) {
				val := o[2] + o[3]
				switch o[1] {
				case "visual":
					t.visual = val
				case "command":
					t.command = val
				case "label":
					t.aria = val
				}
			}
			t.id = fmt.Sprintf("mx%d-%s", explainerSeq, slugify(m[1]))
			if t.aria == "" {
				t.aria = t.label
			}
			tabs = append(tabs, t)
			continue
		}
		if len(tabs) > 0 {
			tabs[len(tabs)-1].body = append(tabs[len(tabs)-1].body, l)
		}
	}
	if len(tabs) == 0 {
		return "", ""
	}
	var b, plain strings.Builder
	b.WriteString(`<div class="mx-box"><div class="mx" data-mx><nav class="mx__nav" aria-label="Sections"><ul>`)
	for i, t := range tabs {
		icon := ""
		if t.icon != "" {
			icon = `<svg class="icon" aria-hidden="true"><use href="#i-t-` + html.EscapeString(t.icon) + `"/></svg>`
		}
		cur := ""
		if i == 0 {
			cur = ` aria-current="true"`
		}
		fmt.Fprintf(&b, `<li><a class="mx__tab" href="#%s" data-mx-tab%s>%s<span>%s</span></a></li>`, t.id, cur, icon, inline(t.label))
	}
	b.WriteString(`</ul></nav><div class="mx__secs">`)
	for _, t := range tabs {
		r := Render(strings.Join(t.body, "\n"))
		r.HTML = strings.ReplaceAll(r.HTML, "</strong>: ", "</strong>")
		fmt.Fprintf(&b, `<section class="mx__sec" id="%s" data-mx-sec><div class="mx__text">%s</div>`, t.id, r.HTML)
		fmt.Fprintf(&b, `<div class="mx__stage" data-kind="%s" data-command="%s" role="group" aria-label="%s"><div class="mx__inner"><canvas width="1398" height="1080" aria-hidden="true"></canvas></div></div></section>`,
			html.EscapeString(t.visual), html.EscapeString(t.command), html.EscapeString(t.aria))
		plain.WriteString(t.label + "\n" + r.Text)
	}
	b.WriteString(`</div></div></div>` + "\n")
	return b.String(), plain.String()
}

var rePageHeroEyebrow = regexp.MustCompile(`^(.+?)(?:\s+\{([a-z-]+)\})?$`)

// pageHero renders the page-header block with a canvas shape behind the text.
func pageHero(arg string, inner []string) (string, string) {
	shape, accentLast := "cube", false
	for k, f := range strings.Fields(arg) {
		switch {
		case f == "accent=last":
			accentLast = true
		case k == 0:
			shape = f
		}
	}
	var eyebrow, icon, lead string
	var title []string
	type btn struct{ label, href string }
	var btns []btn
	for _, l := range inner {
		t := strings.TrimSpace(l)
		switch {
		case t == "":
		case strings.HasPrefix(t, "# "):
			title = strings.Split(strings.TrimSpace(t[2:]), "|")
		case reTile.MatchString(t) || reCardLine.MatchString(t):
			if c := reCardLine.FindStringSubmatch(t); c != nil {
				btns = append(btns, btn{c[1], c[2]})
			}
		case eyebrow == "":
			if m := rePageHeroEyebrow.FindStringSubmatch(t); m != nil {
				eyebrow, icon = m[1], m[2]
			}
		default:
			if lead != "" {
				lead += " "
			}
			lead += t
		}
	}
	var b, plain strings.Builder
	fmt.Fprintf(&b, `<section class="pagehero"><canvas class="pagehero__art" data-visual="hero-%s" aria-hidden="true"></canvas><div class="pagehero__copy">`, html.EscapeString(shape))
	if eyebrow != "" {
		ic := ""
		if icon != "" {
			ic = `<svg class="icon" aria-hidden="true"><use href="#i-t-` + html.EscapeString(icon) + `"/></svg>`
		}
		fmt.Fprintf(&b, `<p class="pagehero__eyebrow">%s<span>%s</span></p>`, ic, html.EscapeString(eyebrow))
	}
	if len(title) > 0 {
		b.WriteString(`<h2 class="pagehero__title">`)
		for i, part := range title {
			cls := ""
			if (i == 0 && !accentLast) || (i == len(title)-1 && accentLast) {
				cls = ` class="is-accent"`
			}
			fmt.Fprintf(&b, `<span%s>%s</span> `, cls, html.EscapeString(strings.TrimSpace(part)))
			plain.WriteString(strings.TrimSpace(part) + " ")
		}
		b.WriteString(`</h2>`)
	}
	if lead != "" {
		fmt.Fprintf(&b, `<p class="pagehero__lead">%s</p>`, inline(lead))
		plain.WriteString(lead + "\n")
	}
	if len(btns) > 0 {
		b.WriteString(`<div class="pagehero__cta">`)
		for i, x := range btns {
			cls := "pagehero__btn"
			if i == 0 {
				cls += " is-primary"
			}
			fmt.Fprintf(&b, `<a class="%s" href="%s">%s</a>`, cls, html.EscapeString(x.href), html.EscapeString(x.label))
		}
		b.WriteString(`</div>`)
	}
	b.WriteString(`</div></section>` + "\n")
	return b.String(), plain.String()
}

// splitFields turns "- a | b | c" into its trimmed fields.
func splitFields(l string) []string {
	t := strings.TrimSpace(l)
	if !strings.HasPrefix(t, "- ") {
		return nil
	}
	parts := strings.Split(strings.TrimSpace(t[2:]), "|")
	for i := range parts {
		parts[i] = strings.TrimSpace(parts[i])
	}
	return parts
}

func field(f []string, i int) string {
	if i < len(f) {
		return f[i]
	}
	return ""
}

// productBlock renders the product-page sections described at the "diagrams" case in container().
func productBlock(kind, arg string, inner []string) (string, string) {
	var b, plain strings.Builder
	switch kind {
	case "diagrams":
		b.WriteString(`<div class="dg">`)
		n := 0
		for _, l := range inner {
			f := splitFields(l)
			if f == nil {
				continue
			}
			n++
			more := ""
			if href := field(f, 3); href != "" {
				more = fmt.Sprintf(`<a class="dg__more" href="%s">Learn more <span aria-hidden="true">›</span></a>`, html.EscapeString(href))
			}
			fmt.Fprintf(&b, `<article class="dg__card"><p class="dg__n">%d</p><canvas class="dg__art" data-visual="%s" aria-hidden="true"></canvas><h3>%s</h3><p>%s</p>%s</article>`,
				n, html.EscapeString(field(f, 1)), html.EscapeString(field(f, 0)), inline(field(f, 2)), more)
			plain.WriteString(field(f, 0) + " " + field(f, 2) + "\n")
		}
		b.WriteString(`</div>` + "\n")
	case "panels":
		b.WriteString(`<div class="pn">`)
		for _, l := range inner {
			f := splitFields(l)
			if f == nil {
				continue
			}
			bar := "pn__bar--dashes"
			if field(f, 1) == "batch" {
				bar = "pn__bar--solid"
			}
			fmt.Fprintf(&b, `<section class="pn__panel"><h3>%s</h3><p>%s</p><canvas class="pn__art" data-visual="%s" aria-hidden="true"></canvas><div class="pn__foot"><span>%s</span><span class="is-accent">%s</span></div><div class="pn__bar %s" aria-hidden="true"></div></section>`,
				html.EscapeString(field(f, 0)), inline(field(f, 2)), html.EscapeString(field(f, 1)), html.EscapeString(field(f, 3)), html.EscapeString(field(f, 4)), bar)
			plain.WriteString(field(f, 0) + " " + field(f, 2) + "\n")
		}
		b.WriteString(`</div>` + "\n")
	case "modelcards":
		b.WriteString(`<div class="mc" data-carousel><div class="mc__bar"><button type="button" class="mc__btn" data-prev aria-label="Previous">‹</button><button type="button" class="mc__btn" data-next aria-label="Next">›</button></div><div class="mc__row" data-row>`)
		for _, l := range inner {
			f := splitFields(l)
			if f == nil {
				continue
			}
			mono := strings.ToUpper(field(f, 1))
			letter := ""
			if r := []rune(field(f, 0)); len(r) > 0 {
				letter = string(r[0])
			}
			chips := ""
			for _, c := range strings.Split(field(f, 2), ",") {
				if c = strings.TrimSpace(c); c != "" {
					chips += `<span class="mc__chip">` + html.EscapeString(c) + `</span>`
				}
			}
			fmt.Fprintf(&b, `<a class="mc__card" href="%s"><span class="mc__top"><span class="mc__logo" aria-hidden="true">%s</span><span class="mc__maker">%s</span></span><span class="mc__name">%s</span><span class="mc__foot"><span class="mc__chips">%s</span><span class="mc__go" aria-hidden="true">›</span></span></a>`,
				html.EscapeString(field(f, 3)), html.EscapeString(letter), html.EscapeString(mono), html.EscapeString(field(f, 0)), chips)
			plain.WriteString(field(f, 0) + " " + field(f, 1) + "\n")
		}
		b.WriteString(`</div></div>` + "\n")
	case "quotes":
		b.WriteString(`<div class="qt">`)
		for i, l := range inner {
			f := splitFields(l)
			if f == nil {
				continue
			}
			big := ""
			if i == 0 || strings.Contains(arg, "first-wide") && i == 0 {
				big = " qt__card--wide"
			}
			fmt.Fprintf(&b, `<figure class="qt__card%s"><canvas class="qt__art" data-visual="scatter" aria-hidden="true"></canvas><span class="qt__tag">%s</span><blockquote>%s</blockquote><figcaption><strong>%s</strong><span>%s</span></figcaption></figure>`,
				big, html.EscapeString(field(f, 0)), inline(field(f, 1)), html.EscapeString(field(f, 2)), html.EscapeString(field(f, 3)))
			plain.WriteString(field(f, 1) + "\n")
		}
		b.WriteString(`</div>` + "\n")
	case "cta":
		var title []string
		var btns []string
		note := ""
		for _, l := range inner {
			t := strings.TrimSpace(l)
			switch {
			case t == "":
			case strings.HasPrefix(t, "# "):
				title = strings.Split(strings.TrimSpace(t[2:]), "|")
			default:
				if c := reCardLine.FindStringSubmatch(t); c != nil {
					cls := "pagehero__btn"
					if len(btns) == 0 {
						cls += " is-primary"
					}
					btns = append(btns, fmt.Sprintf(`<a class="%s" href="%s">%s</a>`, cls, html.EscapeString(c[2]), html.EscapeString(c[1])))
				} else {
					note = t
				}
			}
		}
		b.WriteString(`<section class="cta"><h2 class="cta__title">`)
		for i, p := range title {
			cls := ""
			if i == 0 {
				cls = ` class="is-accent"`
			}
			fmt.Fprintf(&b, `<span%s>%s</span> `, cls, html.EscapeString(strings.TrimSpace(p)))
			plain.WriteString(strings.TrimSpace(p) + " ")
		}
		b.WriteString(`</h2><div class="pagehero__cta">` + strings.Join(btns, "") + `</div>`)
		if note != "" {
			fmt.Fprintf(&b, `<p class="cta__note">%s</p>`, inline(note))
		}
		b.WriteString(`</section>` + "\n")
	}
	return b.String(), plain.String()
}

// galleryBlock renders a grid of labelled animation tiles.
//
//	::: gallery 3            (columns; default 3)
//	- cube | Dotted cube | A cube of honeycomb cells that tilts with the pointer | wide
//
// Fields: visual name | title | caption | optional "wide" (spans the whole row).
func galleryBlock(arg string, inner []string) (string, string) {
	cols := "3"
	if f := strings.Fields(arg); len(f) > 0 && (f[0] == "2" || f[0] == "3" || f[0] == "4") {
		cols = f[0]
	}
	var b, plain strings.Builder
	fmt.Fprintf(&b, `<div class="gal gal--%s">`, cols)
	for _, l := range inner {
		f := splitFields(l)
		if f == nil {
			continue
		}
		cls := "gal__item"
		if field(f, 3) == "wide" {
			cls += " gal__item--wide"
		}
		fmt.Fprintf(&b, `<figure class="%s"><div class="gal__stage"><canvas data-visual="%s" role="img" aria-label="%s"></canvas></div><figcaption><code>%s</code><strong>%s</strong><span>%s</span></figcaption></figure>`,
			cls, html.EscapeString(field(f, 0)), html.EscapeString(field(f, 1)), html.EscapeString(field(f, 0)), html.EscapeString(field(f, 1)), inline(field(f, 2)))
		plain.WriteString(field(f, 1) + " " + field(f, 2) + "\n")
	}
	b.WriteString(`</div>` + "\n")
	return b.String(), plain.String()
}
