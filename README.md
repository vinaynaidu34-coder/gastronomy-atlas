# Gastronomy Atlas

An open, evidence-first atlas connecting food cultures, nutrition, human physiology, food chemistry, disease epidemiology, medicinal botany, and culinary transformations.

## Research divisions

- **Food, Health & Molecular Gastronomy** — dietary patterns, foods, nutrients, compounds, physiology, disease epidemiology, food processing, recipes, and source citations.
- **Spices, Ayurveda & Phytochemistry** — Indian-first global spice catalogue, botanical taxonomy, compounds, Ayurvedic source records, scientific evidence, culinary transformations, food-matrix interactions, and safety.

The UNESCO-oriented travel and culinary discovery project, Gastronomy Globe, remains a separate project.

## Data integrity

This repository preserves the original Gastronomy Atlas seed data from the prior Lovable project and adds the Spice Science & Ayurveda starter dataset. Original source files are retained under data/legacy/gastronomy-atlas/; normalized research data lives under data/. Records marked as draft, pending verification, untranscribed, or unverified remain explicitly marked. The initial datasets are not exhaustive and are not medical advice.

## Test view

GitHub Pages serves a lightweight static browser for the consolidated seed datasets. It is a test view, not a claim that every record has undergone independent scientific verification.

## Structure

- data/food-health/ — original food, city, dietary pattern, epidemiology, plant, transformation, and citation data.
- data/spices/ — spice, compound, processing, and evidence starter datasets.
- data/legacy/gastronomy-atlas/ — preserved original TypeScript data sources.
- docs/ — static test view.
- schema/ — data schemas.
- research/ — research and verification protocol.
- .github/workflows/pages.yml — GitHub Pages deployment workflow.

## License

MIT for original project code and data structure. Third-party source material remains subject to its respective license and citation requirements.