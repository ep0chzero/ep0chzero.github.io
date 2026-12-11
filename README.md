# ep0chzero.github.io

Personal portfolio website for Puneeth Raj — Systems & Operations Engineer focused on cloud infrastructure, backend automation, and applied ML systems.

- **Live Site:** [ep0chzero.github.io](https://ep0chzero.github.io/)
- **Resume (CI-compiled LaTeX PDF):** [Puneeth_Raj_Resume.pdf](https://ep0chzero.github.io/resumelatex/Puneeth_Raj_Resume.pdf) (mirrored at `/resume.pdf`)

## Design & Architecture

- Static HTML, CSS, and vanilla JavaScript with zero build dependencies, deployed directly via GitHub Pages from `main`.
- Swiss editorial grid layout using `Instrument Serif`, `Space Grotesk`, and `JetBrains Mono` with light/dark theme tokens.
- Structured sections: Hero with availability status and one-click email copy, Selected Work (with expandable architecture notes for private work), Open Source & Systems Tooling, Experience with bold-lead operational impact bullets, 6-domain Key Skills matrix, About & Credentials, and Contact.
- Accessibility & SEO: skip-to-content navigation, `IntersectionObserver` scroll-spy, keyboard-accessible mobile drawer, print stylesheet, custom `404.html`, `Person` JSON-LD schema, `1200x630` Open Graph card (`og-image.png`), `robots.txt`, and `sitemap.xml`.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## License

[MIT](LICENSE)
