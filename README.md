# CampusSwap

A marketplace where university students buy, sell and swap things with each other: textbooks, notes, electronics and dorm essentials.

Group project for the course "Programimi në Ueb nga Ana e Klientit" at the University of Prishtina (FIEK).

- **Live site:** https://dreni07.github.io/CampusMarketplace/
- **React version:** https://dreni07.github.io/CampusMarketplace/react/
- **Task board:** https://github.com/users/dreni07/projects/1

## What's inside

**Landing pages**
- `index.html`: the home page, with search, fresh listings, how it works, swaps, numbers and a call to sell
- `listing.html`: the details of one listing (`listing.html?id=3`)
- `register.html`: create an account
- `safety.html`: tips for meeting and trading safely

**Dashboard (after signing up)**
- `dashboard/index.html`: overview of your listings, earnings and swap offers
- `dashboard/browse.html`: the marketplace, with search, categories and sorting
- `dashboard/my-listings.html`, `dashboard/saved.html`, `dashboard/swaps.html`

**React version** (`React/`): the landing page rebuilt with React, Tailwind CSS and shadcn/ui.

There is no backend. Listings are sample data in `assets/js/data/`, and the account, saved items and offers are kept in the browser (localStorage).

## Built with

- HTML, CSS and JavaScript, plus jQuery
- React, Vite, Tailwind CSS and shadcn/ui for the React version
- Lucide icons and Google Fonts (Bricolage Grotesque, Figtree)

## Run it locally

Main site: open the folder in VS Code and start Live Server on `index.html`. There is no build step.

React version:

```bash
cd React
npm install
npm run dev
```

## Folder structure

```
index.html, listing.html, ...   Landing pages
dashboard/                      Dashboard pages
assets/css/                     base, components, layout, utilities, pages
assets/js/                      components, utils, data, pages
assets/images/                  Images
React/                          The React version
```

## How we work

- Every task is a card on the board: To Do → In Progress → Review → Done.
- Each task gets its own branch and pull request. Nothing goes into `main` without the lead's approval.
- Every merge into `main` updates the live site through GitHub Actions in about a minute.

## Team

- Dren Llazani ([dreni07](https://github.com/dreni07)), team lead
- Dorant ([dorantii](https://github.com/dorantii))
- Atien ([atienmati-stu](https://github.com/atienmati-stu))
- Bled ([BledToshi-UP](https://github.com/BledToshi-UP))
- Blin ([BlinVis](https://github.com/BlinVis))
