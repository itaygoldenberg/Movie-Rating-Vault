<div align="center">

# Movie Rating Vault

**A browser-based movie collection for recording titles, genres, posters and personal ratings.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_Vault-f43f5e?style=for-the-badge&logo=githubpages&logoColor=white)](https://itaygoldenberg.github.io/Movie-Rating-Vault/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111)](https://developer.mozilla.org/docs/Web/JavaScript)

</div>

## Overview

Movie Rating Vault is a client-side collection manager for cataloging movies and assigning personal scores. It combines validated form input, visual poster data, dynamic summary statistics and persistent browser storage in a single lightweight interface.

## Features

- Add a movie name, genre, rating and poster URL.
- Choose from Action, Adventure, Comedy, Drama, Sci-Fi, Animation, Thriller and Horror.
- Validate ratings on a 1-10 scale.
- Render color-coded ratings for quick visual comparison.
- Record the time each movie was added.
- Remove movies from the collection.
- Display the total number of movies and the average rating.
- Preserve the vault with `localStorage`.

## Data Flow

```text
Movie form -> validation -> collection state -> localStorage -> table and statistics
```

## Tech Stack

| Technology | Role |
|---|---|
| HTML5 | Form, collection table and summary structure |
| CSS3 | Responsive cinema-inspired presentation |
| JavaScript | Validation, calculations and dynamic rendering |
| Web Storage API | Persistent movie collection |

## Project Structure

```text
Movie-Rating-Vault/
|-- index.html     Application interface
|-- style.css      Visual design and responsive rules
|-- main.js        Collection, statistics and storage logic
`-- README.md      Project documentation
```

## Run Locally

```bash
git clone https://github.com/itaygoldenberg/Movie-Rating-Vault.git
cd Movie-Rating-Vault
```

Open `index.html` in a modern browser. No server, package manager or API key is needed.

## Author

Built by **Itay Goldenberg**.

[GitHub](https://github.com/itaygoldenberg) | [LinkedIn](https://www.linkedin.com/in/itay-goldenberg/)
