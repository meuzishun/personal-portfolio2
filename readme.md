# Andrew Smith — Portfolio

My personal portfolio site, showcasing web development projects.

**Live site:** https://meuzishun.github.io/personal-portfolio2

## Built with

- Vanilla JavaScript (ES modules)
- Sass, organized with the 7-1 pattern
- Webpack and Babel
- Deployed to GitHub Pages with `gh-pages`

## Running locally

```
npm install
npm run dev
```

The dev server runs at http://localhost:3000.

## Building and deploying

```
npm run build    # outputs to dist/
npm run deploy   # builds, then publishes dist/ to the gh-pages branch
```

## Project structure

```
src/
  data/      project list shown in the portfolio section
  js/        page, section, and component modules
  sass/      styles (abstracts, base, components, layouts, pages)
  assets/    icons and images
```

To add a project, add an entry to `src/data/projects-data.js` and put its
image in `src/assets/images/projects/`.
