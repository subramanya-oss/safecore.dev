---
title: Fuzzing
subtitle: Throw strange input at code until something gives.
updated: Dec 23, 2026
setup-agent: off
copy-page: off
---

::: lineart storyboard
mask:strange input
gear:your code
bug:a crash
:::

Your code was written for names like "Sam". Then someone's name has an accent, someone pastes an emoji, and someone sends a megabyte of zeros. A **fuzzer** sends that kind of thing all day, and watches which new paths through your code each input reaches.

## Use case: shortening a title

```go
// Shorten cuts a title to at most n bytes for a list view.
func Shorten(s string, n int) string {
	if len(s) <= n {
		return s
	}
	return s[:n]
}
```

It looks fine. But `é` takes two bytes, so `Shorten("héllo", 2)` cuts it in half and leaves broken text.

Go has a fuzzer built in. You give it a starting example and the rule.

```go
func FuzzShorten(f *testing.F) {
	f.Add("hello world", 5)
	f.Fuzz(func(t *testing.T, s string, n int) {
		if !utf8.ValidString(s) || n < 0 {
			t.Skip()
		}
		if got := Shorten(s, n); !utf8.ValidString(got) {
			t.Errorf("Shorten(%q, %d) = %q, which is broken text", s, n, got)
		}
	})
}
```

```bash
go test -fuzz=FuzzShorten -fuzztime=20s
```

A failing input is saved under `testdata/fuzz/`, so every later `go test` tries it again.

## The fix

Step back until you are at the start of a character.

```go
for n > 0 && !utf8.RuneStart(s[n]) {
	n--
}
return s[:n]
```

## Where it pays off

Anything that reads input from outside: file formats, network messages, parsers, login forms. If an assistant wrote a parser for you, fuzz it before it meets a stranger.

Fuzzing only finds what it happens to reach. A quiet run means "nothing found", not "nothing there".
