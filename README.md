<p align="center">
  <img src="./docs/readme-banner.svg" alt="Movie Rating Vault animated project banner" width="100%" />
</p>

<p align="center">
  <a href="https://itaygoldenberg.github.io/Movie-Rating-Vault/"><img src="./docs/actions/primary.svg" alt="Open the live Movie Rating Vault application" width="250" /></a>
  <a href="https://github.com/itaygoldenberg/Movie-Rating-Vault"><img src="./docs/actions/source.svg" alt="View Movie Rating Vault source code" width="250" /></a>
  <a href="https://www.linkedin.com/in/itay-goldenberg/"><img src="./docs/actions/linkedin.svg" alt="Connect with Itay Goldenberg on LinkedIn" width="250" /></a>
</p>

<p align="center">
  <a href="#overview">Overview</a>&nbsp;&middot;&nbsp;
  <a href="#features">Features</a>&nbsp;&middot;&nbsp;
  <a href="#workflow">Workflow</a>&nbsp;&middot;&nbsp;
  <a href="#technology">Technology</a>&nbsp;&middot;&nbsp;
  <a href="#running-locally">Local setup</a>
</p>

> [!NOTE]
> A vanilla JavaScript collection manager with score validation, visual ratings and persistent storage.

## Overview

Movie Rating Vault is a browser-based collection manager for cataloging movies and assigning personal scores. Each record combines a title, genre, rating and poster URL.

The application turns those records into a persistent visual library with color-coded scores, collection statistics and deletion controls.

<table><tr><td align="center" width="25%"><strong>8</strong><br /><sub>genres</sub></td><td align="center" width="25%"><strong>1-10</strong><br /><sub>rating scale</sub></td><td align="center" width="25%"><strong>AVG</strong><br /><sub>live score</sub></td><td align="center" width="25%"><strong>LOCAL</strong><br /><sub>saved movies</sub></td></tr></table>

| Project detail | Implementation |
|---|---|
| Catalog | Title, genre, rating and poster URL |
| Scoring | Validated 1-10 rating with visual states |
| Statistics | Movie count and average collection rating |
| Persistence | localStorage-backed movie vault |

## Contents

- [Overview](#overview)
- [Features](#features)
- [Workflow](#workflow)
- [Technology](#technology)
- [Project structure](#project-structure)
- [Running locally](#running-locally)
- [Operational notes](#operational-notes)
- [Author](#author)

## Features

### Curated entries

Movies can be classified across eight genres and enriched with a poster image. Input is validated before the record is saved.

### Visual scoring

Ratings use color-coded presentation for fast comparison, while the dashboard recalculates the collection average after every change.

### Persistent collection

The movie vault, timestamps and summaries are rebuilt from localStorage whenever the application opens.

## Workflow

<p align="center">
  <img src="./docs/workflow.svg" alt="Movie Rating Vault animated application workflow" width="100%" />
</p>

## Technology

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js" alt="Movie Rating Vault primary technology logos" />
</p>

| Technology | Role |
|---|---|
| HTML5 | Movie form, collection table and summaries |
| CSS3 | Responsive cinema-inspired presentation |
| JavaScript | Validation, statistics and dynamic rendering |
| Web Storage API | Persistent movie collection |

## Project structure

```text
Movie-Rating-Vault/
|-- index.html     Application interface
|-- style.css      Cinema-inspired design
|-- main.js        Collection and statistics logic
|-- docs/          README-only visual assets
`-- README.md      Project documentation
```

## Running locally

```bash
git clone https://github.com/itaygoldenberg/Movie-Rating-Vault.git
cd Movie-Rating-Vault
```

Open `index.html` in a modern browser. No server, package manager or API key is required.

## Operational notes

- Poster images are loaded from the URLs entered by the user.
- The collection is private to the current browser profile.

## Author

<p align="center">
  <strong>Itay Goldenberg</strong><br />
  Full Stack Developer Student
</p>

<p align="center">
  <a href="https://github.com/itaygoldenberg"><img src="./docs/actions/github.svg" alt="Itay Goldenberg on GitHub" width="250" /></a>
  <a href="https://www.linkedin.com/in/itay-goldenberg/"><img src="./docs/actions/linkedin.svg" alt="Itay Goldenberg on LinkedIn" width="250" /></a>
</p>
