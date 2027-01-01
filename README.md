# junseongparkk.github.io

Personal research website of **Junseong Park · Independent Researcher** (Seoul, Republic of Korea).

Live site: <https://junseongparkk.github.io/>

A plain static site (HTML + CSS + a small amount of vanilla JavaScript). No build step, no third-party scripts, no tracking or cookies. Served by GitHub Pages from the `main` branch root.

## Pages

| Path | Content |
|---|---|
| `index.html` | Home: profile, research interests, project cards, about |
| `papers/wp-01.html` | Working Paper 01 summary: abstract, four gaps, PAIR Framework checklist, citation |
| `papers/unfccc-gst2.html` | UNFCCC Second Global Stocktake (GST2) submission: title, main findings, portal record, citation |
| `projects/ai-readiness-brief.html` | Data & Policy Issue Project 01: two interactive SVG charts, analysis notes, methodology, sources |
| `projects/digital-skills-inclusion.html` | Data & Policy Issue Project 02: Youth Digital Skills & AI-Era Labor Readiness: youth Internet use and digital skills chart, AI exposure of youth employment chart, analysis notes, methodology, sources |
| `projects/digital-trade-governance.html` | Data & Policy Issue Project 03: Digital Trade, Services Regulation & AI Governance Readiness: OECD Digital STRI 2025 chart (129 economies; components and 2014–25 change), ITU AI strategies by region chart, analysis notes, methodology, sources |
| `credentials.html` | Credentials & Public Archive: 42 core international credentials across 17 organizations (ITU Academy 11, World Bank Group 4, WTO 3, OECD Academy 1, UNSSC 3, ADBI 1, UNODC 1, Oxford Saïd × UNESCO 2, UNU × Microsoft × LinkedIn 1, CITI Program 2, Microsoft Learn 1, Linux Foundation 1, OpenAI Academy 1, Anthropic Claude Academy 2, LangChain Academy 4, Google Skills 3, Hugging Face 1); archived foundational module & FAO badges; earlier qualifications; selected public repositories |

## Assets

- `assets/styles.css`: the single stylesheet (light mode, serif headings, mobile responsive)
- `assets/Working-Paper-01_v2.pdf`: Working Paper 01, Second edition (A4, 31 pages; Zenodo DOI 10.5281/zenodo.25685331)
- `assets/Working-Paper-01_AI-Accountability-and-Digital-Inclusion_Junseong-Park.pdf`: legacy path, same Second-edition PDF (kept so existing links do not break)
- `assets/wp-01-page-1.png`: preview of page 1 of the PDF
- `assets/ai-readiness-brief-data.csv`: data behind Figures 1 and 2 and the context indicators of Project 01
- `assets/digital-skills-inclusion-data.csv`: data behind Figures 1 and 2 and the context indicators of Project 02
- `assets/digital-trade-governance-data.csv`: data behind Figures 1 and 2, the 2005–2025 WTO world series and the context indicators of Project 03
- `assets/og-card.png`: 1200×630 Open Graph / Twitter card image linked from every page (`og:image`, `twitter:image`)

## Verification

Every page was checked locally and on the live site in 2026: all internal links and assets resolve, every page returns HTTP 200, and the charts render without console errors at desktop and mobile widths. The HTML tables, the embedded chart data and the CSV files were also cross-checked against each other.

## Editing

- Update the "Last updated" date in page footers when content changes.
- All internal links are relative (`../assets/...`, `../index.html`), so the site also works from a sub-path or local preview.
- To preview locally: `python3 -m http.server 8000` in this folder, then open <http://localhost:8000/>.

## Data policy

Figures on the site are quoted from primary sources only (ITU, UN DESA, OECD, World Bank, UNESCO, UNCTAD, and the instruments cited in Working Paper 01). Do not add numbers without a verifiable primary source and its URL.

## License

- Site code (HTML, CSS and JavaScript) is released under the MIT License; see [`LICENSE`](LICENSE).
- Written content on the site is © 2026 Junseong Park; quote it with attribution.
- Data quoted from third-party primary sources (ITU, UN DESA, OECD, World Bank, UNESCO, UNCTAD) remain under the terms of their respective sources.
