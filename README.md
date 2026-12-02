# Health-Trends — Human Health Data Visualization

[![Live demo](https://img.shields.io/badge/🌐_Live_demo-Click_to_explore?-brightgreen)](https://zekunzhao.github.io/Health-Trends/)
[![Award](https://img.shields.io/badge/🏆_1st_Place-CMPS_261_Winter_2019-yellow)](https://users.soe.ucsc.edu/~pang/261/w19/projects/)
[![Paper](https://img.shields.io/badge/📄_Final_report-PDF-blue)](https://zekunzhao.github.io/reports/final261.pdf)
[![License](https://img.shields.io/badge/license-MIT-lightgrey.svg)](LICENSE)

Interactive visualization of **1.5 million online health-consultation texts** — crawl, analyze, and explore disease patterns by **body part, age, sex, and symptom language**. Click a body region to see its linked symptoms in Spanish, Mandarin, or French; step through heatmaps, trend lines, and a relationship graph built from the same dataset.

> **🏆 1st Place, CMPS 261 Winter 2019 Final Projects** (UC Santa Cruz) — see the official [projects page](https://users.soe.ucsc.edu/~pang/261/w19/projects/) and the full [final report (PDF)](https://zekunzhao.github.io/reports/final261.pdf). Author: [Zekun Zhao](https://github.com/zekunzhao).

## ▶ Live demo (GitHub Pages)

**[https://zekunzhao.github.io/Health-Trends/](https://zekunzhao.github.io/Health-Trends/)**

| View | What it shows | Link |
|---|---|---|
| **Body Heatmap + Symptoms (main demo)** | Frequency of health questions mapped onto an SVG human body (`heatmap.js` + `svg-area-heatmap` plugin); click any body part for symptoms in 3 languages + analysis link | [Open](https://zekunzhao.github.io/Health-Trends/CMPS261/CMPS261/examples/svg-area-heatmap/example-heatmap-animation.html) |
| Disease × Age Heatmap | 24 diseases × 7 age groups — which illnesses worsen with age | [Open](https://zekunzhao.github.io/Health-Trends/CMPS261/CMPS261/examples/svg-area-heatmap/heatmap.html) |
| Bubble Scatter | Same disease × age matrix as a scatter variant | [Open](https://zekunzhao.github.io/Health-Trends/CMPS261/CMPS261/examples/svg-area-heatmap/heatmap_scatter.html) |
| Age & Gender Distribution | Consultation counts by age (0–99), split Female / Male / Sum | [Open](https://zekunzhao.github.io/Health-Trends/CMPS261/CMPS261/examples/svg-area-heatmap/mix.html) |
| Illness Relationship Graph | Co-occurring illnesses as a GEXF-driven network graph (Gephi) | [Open](https://zekunzhao.github.io/Health-Trends/CMPS261/CMPS261/examples/svg-area-heatmap/graph.html) |
| Disease Trends over Time | Line + interactive pie: Hypertension, Diabetes, Cerebral infarction, Arteriosclerosis by sex over 2009–2010 | [Open](https://zekunzhao.github.io/Health-Trends/CMPS261/CMPS261/examples/svg-area-heatmap/dataset-layout.html) |
| Standalone SVG Heatmap | Minimal `heatmap.js` + `svg-area-heatmap.js` example | [Open](https://zekunzhao.github.io/Health-Trends/CMPS261/CMPS261/examples/svg-area-heatmap/index.html) |

> **Tip:** open the main demo, then **click different body regions** (head, chest, abdomen, …) and switch the **Language** selector — the popup table updates to the selected language. Use the side menu (☰) to jump between the other views.

## What this project does

The CMPS 261 final report — *“Visualization of Text Data for Human Health”* — motivated the project with a simple question: *can the health status of human beings be visualized?*

1. **Data collection** — Crawled **1.5 million disease Q&A records** from online health forums (e.g. DingXiang Doctor) into a MySQL database.
2. **Text analysis (Python)** — Counted the most-mentioned body-part nouns (`breathing`, `cough`, `dizziness`, `fever`, `Abdomen`, `chest`, `back`, …), tokenized with a medical dictionary, and broke down frequencies by **age, sex, and time**.
3. **Visualization (web app)** — Presented the analysis as:
   - a color-coded **2-D SVG human body** (frequency ≈ color intensity per body part),
   - **ECharts** heatmaps/scatter/bar/line/pie views for age, sex, and time trends,
   - a **GEXF relationship graph** (nodes = illnesses, edges = co-occurring symptoms, node size = frequency),
   - a **multilingual symptom lookup** (EN ↔ ES / 中文 / FR) driven by a hand-built dictionary — no live API keys required.

### Key findings from the report

- Females dominate the dataset, especially ages **20–30** (interpreted as busier, more online-savvy users).
- Noun frequencies (top): breathing 145k, spirit 98k, cough 86k, dizziness 64k, tension 62k, fever 53k, abdomen 46k, …
- A few illnesses become **more serious with age** (e.g. hypertension, arteriosclerosis), while others skew **younger** — visible directly in the Disease × Age heatmap.

## Tech stack

| Layer | Technologies |
|---|---|
| Visualization | [heatmap.js](https://github.com/paulmillr/heatmap.js) + `svg-area-heatmap` plugin, [Apache ECharts](https://echarts.apache.org/) (AMD/`esl.js`), `dat.gui`, jQuery |
| Interaction | Clickable SVG (`body-boxes.svg`) with `data-body-part` attributes, sidebar + language selector, symptom popups |
| Data analysis | Python (crawling + frequency analysis, original notebook), MySQL storage |
| Hosting | **GitHub Pages** (static, no build step) |

## Project structure

```
Health-Trends/                       ← repo root (GitHub Pages entry)
├── index.html                       → landing page, forwards to the main demo
├── README.md                        → you are here
└── CMPS261/CMPS261/                 → original CMPS 261 repo (nested)
    ├── build/heatmap.js             → bundled heatmap.js
    ├── plugins/svg-area-heatmap.js  → SVG area heatmap plugin
    └── examples/svg-area-heatmap/   → all interactive views (hosted pages)
        ├── example-heatmap-animation.html  ← main demo
        ├── heatmap.html / heatmap_scatter.html / mix.html
        ├── graph.html / dataset-layout.html / index.html
        ├── body-boxes.svg           → clickable body diagram
        ├── scripts/dictionary.js    → EN/ES/中文/FR symptoms
        └── data/les-miserables.gexf → relationship-graph data
```

## Run it locally

> **Use a local HTTP server** — browsers block SVG `contentDocument` access and `$.get()` requests over `file://` (CORS). Any static server works; no Firefox-only requirement anymore.

```bash
# from the repo root
python3 -m http.server 8000 --directory CMPS261/CMPS261
# then open http://localhost:8000/examples/svg-area-heatmap/example-heatmap-animation.html
```

Other one-liners:

```bash
# Node (if you prefer)
npx serve CMPS261/CMPS261
```

## GitHub Pages

This repo is published from the **root of the `master` branch** (`Settings → Pages → Deploy from branch → master / (root)`). The live URL **https://zekunzhao.github.io/Health-Trends/** serves `index.html`, which forwards to the main demo; all sub-pages are relative links so they work under the `/Health-Trends/` project sub-path as well as from a local server. A `.nojekyll` file disables Jekyll processing (files starting with `_` would otherwise be ignored).

## Note on the dataset

The original 1.5M-record dump was distributed via a temporary link that is no longer available. **All aggregated data required by every visualization is already embedded in the repo** (hard-coded matrices in `heatmap.html` / `heatmap_scatter.html`, the age/gender series in `mix.html`, the trend table in `dataset-layout.html`, `scripts/dictionary.js`, and `data/les-miserables.gexf`), so the site runs fully offline-capable from the hosted copy — no raw-data download needed.

## References

- Zekun Zhao. *Visualization of Text Data for Human Health.* CMPS 261 Final Report, UC Santa Cruz, Winter 2019. [PDF](https://zekunzhao.github.io/reports/final261.pdf)
- CMPS 261 Winter 2019 Final Projects (1st Place: *Human Health Data Visualization*). <https://users.soe.ucsc.edu/~pang/261/w19/projects/>
- Deqing Li et al. *ECharts: a declarative framework for rapid construction of web-based visualization.* Visual Informatics (2018).
- Patrick Wied. *heatmap.js* + *svg-area-heatmap* plugin.

## License

MIT — see [LICENSE](LICENSE). Built as a UC Santa Cruz CMPS 261 course project (2019).
