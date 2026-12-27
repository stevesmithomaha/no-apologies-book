# No Apologies

Redesigned demo page for *No Apologies: The Book* by Katherine Brodsky, based on the original RANDOM MINDS post at [katherinewrites.com/p/no-apologies-book](https://www.katherinewrites.com/p/no-apologies-book).

This is a static site: `index.html`, CSS, JavaScript, local fonts, and the original banner art. Asset paths are relative, so the site works at a domain root or under a GitHub Pages project path.

Live demo: [https://stevesmithomaha.github.io/no-apologies-book/](https://stevesmithomaha.github.io/no-apologies-book/)

## Local preview

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4173/`.

## GitHub Pages

Pages is served from the `main` branch, folder `/ (root)`. A `.nojekyll` file is included so GitHub Pages serves the files as-is.
