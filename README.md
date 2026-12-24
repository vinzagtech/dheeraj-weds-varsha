# Wedding-site

The wedding invitation website for **Dheeraj & Varsha**, 24 January 2027. It's built with React and Vite and is mobile-first.

**Live demo:** https://dheeraj-weds-varsha.vercel.app/

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Content

| What | Where |
|---|---|
| All wedding details | `src/data/site.json` |
| Photos | `public/photos/`, `couple.jpg` (opening screen) and `radha-krishna.jpg` (hero), listed under `photos` in site.json |
| Opening video | `public/videos/couple.mp4` (`couple.jpg` is its still) |
| Radha Krishna video | `public/videos/radha-krishna.mp4` (`radha-krishna.jpg` is its still) |
| Music | `public/music/wedding-song.mp3`; `music.startAt` is the start second |

Personalised guest link: `…/Wedding-site/?to=Mr.%20%26%20Mrs.%20Krishnan`. Skip the envelope with `?open=1`.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.

In this demo, RSVPs and wishes are saved in the guest's own browser. The production backend (Express, then Firebase) is kept separately.
