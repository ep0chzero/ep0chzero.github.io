# ep0chzero.github.io

Personal portfolio website for Puneeth Raj: cloud infrastructure, automation, and ML systems.

- **Live Site:** [ep0chzero.github.io](https://ep0chzero.github.io/)
- **Resume (CI-compiled LaTeX PDF):** [Puneeth_Raj_Resume.pdf](https://ep0chzero.github.io/resumelatex/Puneeth_Raj_Resume.pdf) (mirrored at `/resume.pdf`)

## Stack & Structure

- Static HTML, CSS, and vanilla JavaScript with zero build dependencies, deployed via GitHub Pages from `main`.
- Editorial grid layout using `Instrument Serif`, `Space Grotesk`, and `JetBrains Mono` with light/dark theme tokens.
- Includes skip-to-content navigation, `IntersectionObserver` scroll-spy, focus-trapped mobile menu with `inert` background handling, `prefers-reduced-motion` support, print stylesheet, custom `404.html`, `Person` JSON-LD schema, `1200x630` Open Graph card (`og-image.png`), `robots.txt`, and `sitemap.xml`.
- Automated CI via `.github/workflows/ci.yml` covering HTML validation (`html-validate`), link checking (`lychee`), and WCAG 2.1 AA accessibility checks (`pa11y-ci`).

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## License

[MIT](LICENSE)
