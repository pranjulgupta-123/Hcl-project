# BOUNDARY

**Where every inning has a story.**

BOUNDARY is a responsive, editorial-style IPL archive concept. Explore franchises, players, season highlights, rivalries, records, venues and selected moments from the league.

## Run locally

Open `index.html` in a modern browser. This is a dependency-free static site: no install, build step, API key or server is required.

## Packages

There are no npm, Python or other installable project packages. The site uses browser-native HTML, CSS and JavaScript and does not include a `package.json` or package manager lockfile.

The only external resources are the Google Fonts stylesheets (Playfair Display and DM Sans) and editorial photographs served by Unsplash. An internet connection is needed to load these assets; the site itself runs locally without them.

## Features

- **Editorial homepage:** original BOUNDARY mark, stadium photography, season highlights and responsive navigation.
- **Franchise directory:** browse all ten franchises in the 2024 season snapshot, switch the featured team and open a team profile.
- **Player gallery:** search 24 curated historical player entries, filter by role and open player profiles.
- **Global search:** find included franchises, players, the featured match, the 2024 season and selected venues.
- **Rivalry Room:** select two franchises to set up a matchup; unsupported head-to-head statistics are deliberately not estimated.
- **Match archive:** view the 2024 IPL final summary and its result, venue and Player of the Match.
- **Season Journey:** explore the 2024 league-stage standings, including matches, wins, losses, no-results and points.
- **Records and Cricket Lab:** see selected sourced 2024 records and the current data-availability notice.
- **Venue Explorer:** browse a selection of IPL venues with their city and relevant context.
- **Legacy Collection:** explore selected notable IPL careers.
- **Responsive and accessible UI:** desktop, tablet and mobile layouts, semantic controls, keyboard-operable navigation and reduced-motion support.

## Screenshots

Screenshots are saved in [`screenshots/`](screenshots/). Desktop captures use a 1440 × 1000 viewport; mobile captures use a 390 × 844 viewport.

All 16 screenshots are embedded below.

### Homepage

![BOUNDARY homepage](screenshots/01-homepage.png)

### Franchises and player gallery

![Franchise directory](screenshots/02-franchises.png)

![Player gallery](screenshots/03-player-gallery.png)

### Rivalries, matches and season journey

![Rivalry Room](screenshots/04-rivalry-room.png)

![Match archive](screenshots/05-match-archive.png)

![Season Journey and 2024 standings](screenshots/06-season-journey.png)

### Records, Cricket Lab and venues

![Record Book](screenshots/07-record-book.png)

![Cricket Lab](screenshots/08-cricket-lab.png)

![Venue Explorer](screenshots/09-venue-explorer.png)

### Legacy collection

![Legacy Collection](screenshots/10-legacy-collection.png)

### Mobile experience

![Mobile homepage](screenshots/11-mobile-home.png)

![Mobile navigation expanded](screenshots/12-mobile-navigation.png)

### Search and profile interactions

![Global search results](screenshots/13-global-search.png)

![Franchise profile dialog](screenshots/14-franchise-profile.png)

![Player profile dialog](screenshots/15-player-profile.png)

![2024 final match summary dialog](screenshots/16-match-summary.png)

## Project files

- `index.html` — page structure and content sections.
- `styles.css` — brand styling, responsive layouts and accessibility styles.
- `app.js` — local archive data and interactive features.
- `screenshots/` — screenshots embedded above.

## Contributors

- [@pranjulgupta-123](https://github.com/pranjulgupta-123) — project owner and maintainer.
- **Copilot** — AI-assisted implementation and documentation.

Contributions and improvements are welcome through GitHub issues and pull requests.

## Data scope and sources

This demonstration focuses on a curated 2024 season snapshot and selected historical player and franchise notes. It is **not** a live-score service, a complete match database or an active-roster directory.

2024 standings, award winners and the final summary are attributed in the interface to the official IPL/BCCI archive at [iplt20.com](https://www.iplt20.com/). Head-to-head totals, ball-by-ball events, full scorecards, venue capacity and unsupported career statistics are not included or estimated. The Cricket Lab clearly indicates where its underlying dataset is not available.

## External assets

Editorial stadium photographs are loaded from Unsplash. Playfair Display and DM Sans are loaded from Google Fonts, with system font fallbacks.
