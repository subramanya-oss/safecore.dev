# Line-art drawings

SVG drawings used by `::: lineart <name>` in the docs. They take their colours from the theme.
The built script is committed, so `go run .` needs no JavaScript tools. After editing a drawing:

```
npx esbuild lineart/active-scanning.ts --bundle --format=iife --outfile=static/js/lineart-active-scanning.js
npx esbuild lineart/storyboard.ts --bundle --format=iife --outfile=static/js/lineart-storyboard.js
```

`lib/` comes from [line-art-animation](https://github.com/JDhruv14/line-art-animation) (MIT, see `LICENSE`).
