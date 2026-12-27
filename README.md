# CampusSwap

A marketplace where university students buy, sell and swap things with each other: textbooks, lecture notes, electronics, furniture and dorm essentials. No shipping and no fees: students meet up on campus.

Group project for the course "Programimi në Ueb nga Ana e Klientit" at the University of Prishtina, Faculty of Electrical and Computer Engineering (FIEK).

| | |
|---|---|
| Live site | https://dreni07.github.io/CampusMarketplace/ |
| React version | https://dreni07.github.io/CampusMarketplace/react/ |
| Presentation | https://dreni07.github.io/CampusMarketplace/presentation/ |
| Task board | https://github.com/users/dreni07/projects/1 |
| Pull request history | https://github.com/dreni07/CampusMarketplace/pulls?q=is%3Apr+is%3Amerged |

## Contents

- [Features](#features)
- [How accounts and data work](#how-accounts-and-data-work)
- [Built with](#built-with)
- [Run it locally](#run-it-locally)
- [Try it out](#try-it-out)
- [Folder structure](#folder-structure)
- [Course requirements](#course-requirements)
- [Testing](#testing)
- [How we worked](#how-we-worked)
- [Team](#team)

## Features

### Landing pages (public)

- **Home** (`index.html`)
  - A search bar that shows the matching listings right on the page, with the number of results and a Clear search button. No account needed.
  - Fresh on campus this week: the 8 newest listings. The heart saves an item (when you're logged out, it takes you to Log in).
  - How it works, the swap highlight, CampusSwap in numbers, a call to sell, the footer and a Back to top button.
  - A "Watch our presentation" link to the project presentation.
- **Listing details** (`listing.html?id=3`): photo, price, condition, a details table and the seller.
- **Register** (`register.html`): full name, university email (`@student.uni-pr.edu`), password with a strength meter, and confirm password. Errors show as you type, and the password can be shown or hidden.
- **Log in** (`login.html`): checks the email and password against the saved accounts, then opens the dashboard. "Continue with Google" opens a demo account.
- **Safety tips** (`safety.html`): how to meet, pay and swap safely.

### Dashboard (after logging in)

- **Overview** (`dashboard/index.html`): your numbers, items picked for you, swap offers and recent activity.
- **Marketplace** (`dashboard/browse.html`): search, categories, price filters, "Open to swaps only" and sorting. A listing opens in a popup where you can save it or offer one of your items in a swap.
- **Post an item** (`dashboard/sell.html`): a form with validation, up to 3 photos, and a live preview card with a photo slider.
- **My Listings** (`dashboard/my-listings.html`): All, Active, Reserved and Sold tabs. Mark an item as sold, put it back on sale or remove it.
- **Saved** (`dashboard/saved.html`): the items you saved with the heart.
- **Swaps** (`dashboard/swaps.html`): Received, Sent and History tabs. Accept or decline the offers you receive.
- **Profile** (`dashboard/profile.html`): your stats and reviews, an Edit profile popup (name, email, faculty, year), meeting spots and notification settings.
- On every dashboard page: a sidebar (a drawer on mobile), notifications and Log out.

### React version (`React/`)

The home page rebuilt with React, Tailwind CSS and shadcn/ui: navbar, hero with search, fresh listings with a details dialog, how it works, swap highlight, numbers, call to sell, footer and back to top. Each part is its own component in `React/src/sections`, and the shadcn/ui components (Button, Card, Badge, Dialog, Sheet, Input, Table, Separator) are in `React/src/components/ui`.

### Presentation (`presentation/`)

The slides for the final presentation, as a web page. Use the arrow keys or Space to move, and F for full screen. One slide shows the live site inside the deck.

## How accounts and data work

There is no backend. Everything is saved in the browser with `localStorage`, the way a real app would use a database:

- `accounts`: every registered account (id, name, email, password, join date).
- `session`: who is logged in. Dashboard pages send you to Log in when nobody is.
- Each account has its own data, saved under its id: `myListings-<id>`, `saved-<id>`, `swapOffers-<id>`, `activity-<id>`, `reviews-<id>` and so on. A new account starts empty.
- `listings`: the sample listings everyone sees, from `assets/js/data/listings.js`.

The demo account (Arta Krasniqi, opened with "Continue with Google") comes with sample listings, swap offers, reviews and activity from `assets/js/data/users.js`.

To start over, log out, or clear the site's data in the browser (DevTools → Application → Local storage).

## Built with

- HTML, CSS and JavaScript, with no framework and no build step
- jQuery 3.7.1 (home page, Log in and Swaps)
- Lucide icons and Google Fonts (Bricolage Grotesque and Figtree)
- React 19, Vite, Tailwind CSS 4 and shadcn/ui for the React version
- GitHub Pages and GitHub Actions for hosting

## Run it locally

### Main site

There is nothing to install. Serve the project folder with any local server and open it in the browser:

- **VS Code:** install the Live Server extension, open the folder and click "Go Live".
- **Python:** run `python3 -m http.server 8000` in the project folder, then open http://localhost:8000.

Use a local server rather than opening `index.html` straight from the folder: some browsers don't share saved data between pages opened as files.

### React version

You need Node.js 20.19+ or 22.12+ (the live site is built with Node 24).

```bash
cd React
npm install
npm run dev       # starts it at http://localhost:5173
npm run build     # builds it into React/dist
npm run preview   # serves the built version
npm run lint      # checks the code with ESLint
```

### Presentation

With the main site running, open `/presentation/`, for example http://localhost:8000/presentation/.

### Deploying

Every merge into `main` runs `.github/workflows/deploy.yml`: it builds the React version, puts it next to the main site and the presentation, and publishes everything to GitHub Pages in about a minute.

## Try it out

1. On the home page, search for "lamp" or "notes".
2. Click **Register** and create an account with an email like `name.surname@student.uni-pr.edu`. You land in an empty dashboard.
3. Or click **Log in** → **Continue with Google** to open the demo account, which already has listings, offers and reviews.
4. Post an item with a few photos, save something in the Marketplace, offer a swap, then answer an offer in Swaps.
5. Log out and log in with a different account: each account only sees its own data.

## Folder structure

```
CampusMarketplace/
├── index.html, listing.html, login.html, register.html, safety.html   Landing pages
├── dashboard/        index.html (overview), browse.html, sell.html, my-listings.html,
│                     saved.html, swaps.html, profile.html
├── assets/
│   ├── css/
│   │   ├── main.css          Linked on every page, imports base/, components/ and utilities/
│   │   ├── base/             reset.css, variables.css (colors, radii, shadows), typography.css
│   │   ├── components/       buttons, cards, forms, header, modal, sidebar, toast
│   │   ├── layout/           landing.css, dashboard.css
│   │   ├── utilities/        animations.css (keyframes), helpers.css
│   │   └── pages/            one file per page, in landing/ and dashboard/
│   ├── js/
│   │   ├── components/       header.js, sidebar.js, modal.js, toast.js, listing-card.js
│   │   ├── utils/            validation.js, format.js, storage.js, auth.js
│   │   ├── data/             listings.js, users.js (sample data)
│   │   └── pages/            one file per page, in landing/ and dashboard/
│   └── images/               listings/ (photos), icons/ (favicon, Google logo)
├── presentation/             index.html, deck.css, deck.js, assets/
├── React/                    The React version (Vite project)
└── .github/workflows/        deploy.yml
```

Each page loads `main.css`, then its layout file, then its own page file. Its own script is in `assets/js/pages/`, and it uses the shared files in `data/`, `utils/` and `components/`.

## Course requirements

| Requirement | Where |
|---|---|
| 1 main page + 4 functional pages | 5 landing pages and 7 dashboard pages |
| Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`) | Every page |
| Forms, tables, lists, links, images | Register, Log in, Post an item, Edit profile; the details table on `listing.html` |
| SEO: `title`, meta description, `alt` | Every page; every listing photo has alt text |
| Accessibility: labels, keyboard use | Every field has a label; popups trap focus and close with Escape |
| Colors, backgrounds, gradients, typography | Colors and fonts in `variables.css` and `typography.css`; gradients on the Log in/Register side panel and the "Got stuff you don't need?" panel |
| Flexbox and CSS Grid | Flexbox for rows, bars and the sidebar; Grid for the listing grids, forms and the Overview, Profile and Post an item layouts |
| Responsive (desktop, tablet, mobile) | Breakpoints at 880px and 520px, plus a few per page |
| Pseudo-classes (`:hover`, `:focus-visible`, `:nth-child`) | Buttons, cards and links; `:nth-child` for staggered animations |
| Transitions, transforms, keyframes | Hover effects, the photo slider; keyframes in `animations.css` |
| Form validation, DOM, events | `validation.js`, Register, Log in, Post an item, Edit profile |
| `map`, `filter`, `reduce`, callbacks, `setTimeout` | `filter` for the Marketplace and search, `map` for building lists, `reduce` for earnings, average rating and the trade split, `setTimeout` for toasts and the log in and register loading |
| Dates and strings | `format.js` ("2h ago", prices, initials), the search |
| A library | jQuery on the home page, Log in and Swaps |
| Feedback for the user | Error and success messages, toasts, empty states |
| React + a UI library | `React/`, with Tailwind CSS and shadcn/ui |

## Testing

- Tested in Chromium (Chrome), Firefox and WebKit (Safari), on desktop and on a 390px phone screen.
- Lighthouse accessibility score: 100 on every page (mobile).
- Works with the keyboard only, and respects "reduce motion".

## How we worked

- Every task was a ticket on the [board](https://github.com/users/dreni07/projects/1): To Do → In Progress → Review → Done.
- Each task had its own branch and pull request. The lead reviewed and approved teammates' pull requests before merging them.
- `main` is protected: nobody can push to it directly, changes only go in through pull requests, and only the lead can merge.
- Every merge into `main` updated the live site automatically.

The board shows who worked on each task, and the [pull request history](https://github.com/dreni07/CampusMarketplace/pulls?q=is%3Apr+is%3Amerged) shows every change that was merged.

## Team

- Dren Llazani ([dreni07](https://github.com/dreni07)), team lead
- Dorant ([dorantii](https://github.com/dorantii))
- Atien ([atienmati-stu](https://github.com/atienmati-stu))
- Bled ([BledToshi-UP](https://github.com/BledToshi-UP))
- Blin ([BlinVis](https://github.com/BlinVis))

Mentors: Prof. Ass. Dr. Dhuratë Hyseni and Ass. MSc. Ariana Kadriu.

## License

MIT, see [LICENSE](LICENSE).
