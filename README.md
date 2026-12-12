# Splash card maker (PWA)

Installable web app. Runs fully offline after the first visit; renders and settings stay on the device.

## Put it online (GitHub Pages, free)
1. Create a new public repo on GitHub, e.g. `splash-cards`.
2. Upload everything in this folder to the repo root (index.html at the top level).
3. Repo → Settings → Pages → Source: "Deploy from a branch", Branch: `main`, folder `/ (root)` → Save.
4. After a minute it's live at `https://<your-username>.github.io/splash-cards/`.

(Netlify works too: drag this folder onto app.netlify.com/drop.)

## Install on a phone
- iPhone (Safari): open the link → Share → Add to Home Screen.
- Android (Chrome): open the link → "Install app" button in the header, or menu → Install app.

Export on a phone opens the share sheet → "Save Image" puts it in Photos. On desktop it downloads the PNG.

## Updating
Edit files, then bump `VERSION` in `sw.js` (e.g. `splash-v2`) so installed copies pick up the change. Users get the new version the next time they open it online.

## Test locally
`npx serve .` then open the printed URL. (Service workers don't run from file://.)
