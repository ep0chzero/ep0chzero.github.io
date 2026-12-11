# ep0chzero.github.io

Personal portfolio website for Puneeth Raj — Systems & Operations Engineer focused on cloud infrastructure, automation tooling, and ML systems.

- **Live Site:** [ep0chzero.github.io](https://ep0chzero.github.io/)
- **Resume (CI-compiled LaTeX PDF):** [Puneeth_Raj_Resume.pdf](https://ep0chzero.github.io/resumelatex/Puneeth_Raj_Resume.pdf) (mirrored at `/resume.pdf`)

## Design & Architecture

- Static HTML, CSS, and vanilla JavaScript with zero build dependencies, deployed directly via GitHub Pages from `main`.
- Swiss editorial grid layout using `Instrument Serif`, `Space Grotesk`, and `JetBrains Mono`.
- Automatic light/dark theme detection with `localStorage` persistence, skip-to-content navigation, keyboard-accessible mobile drawer, print stylesheet, custom `404.html`, and SEO metadata (`robots.txt`, `sitemap.xml`, Open Graph).

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## License

[MIT](LICENSE)
