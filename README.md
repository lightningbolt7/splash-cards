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

## Background removal
The "Remove background" button runs BRIA RMBG-1.4 in the browser via Transformers.js (in `bg-worker.js`). The first use downloads the model (~45 MB on phones, ~90 MB on desktops with WebGPU) from Hugging Face; after that it's cached and works offline. RMBG-1.4 is free for non-commercial use only, so keep this app free.

## Custom role icons
Each role slot takes your own image. "Flat colour" removes the background colour found in the corners instantly; "Smart (AI)" uses the same RMBG model as the character cutout. Icons are stored only on the device, never in this repo.

## Live motion
Turn on **Animate** to give the character idle motion: breathing, head sway, hands, and hair/cloth sway, driven by six points (head, neck, chest, hips, two hands). **Detect face & hands** finds them with MediaPipe Pose (downloads ~10 MB once); **Edit points** lets you drag them. **Export video loop** renders a seamless MP4 frame by frame with WebCodecs where available, and falls back to real-time recording otherwise.

## Updating
Edit files, then bump `VERSION` in `sw.js` and `APP_VERSION` in `index.html` (e.g. `splash-v10` / `v10`) so installed copies pick up the change. Users get the new version the next time they open it online.

## Test locally
`npx serve .` then open the printed URL. (Service workers don't run from file://.)
