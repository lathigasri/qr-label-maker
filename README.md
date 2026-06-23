# QR Label Maker

A small, free, instant QR code generator. Type a link or any text and it
renders a clean, downloadable, print-ready QR label — entirely in the
browser, no backend, no upload, no sign-up.

Built as a trial task for **Digital Heroes** (digitalheroesco.com).

**Live tool:** _add your Vercel URL here after deploying_
**Repo:** _add your GitHub URL here_

---

## What it does

- Generates a QR code live as you type (debounced, no submit button needed).
- Three sizes (small / medium / large) and two error-correction levels —
  Standard, and Extra-Durable for codes that will be printed and handled a
  lot (creases, smudges, scratches).
- Four ink/paper color presets.
- One-click PNG download with a clean quiet-zone border, ready to print as
  a sticker or label.
- No data ever leaves the browser — the QR is rendered entirely client-side.

**Why I built this:** I've used QR generators for things like sharing a
Wi-Fi password or a payment link on a sign, and most of them are cluttered
with ads, force an account, or hide the download button behind a paywall.
This is the stripped-down version I actually wanted: type, see it, download
it, done.

---

## Tech stack

Plain HTML, CSS, and vanilla JavaScript — no framework, no build step.
QR rendering uses [qrcodejs](https://github.com/davidshimjs/qrcodejs)
(MIT licensed) loaded from a CDN. That's it — this is intentional, so the
whole project deploys to Vercel with zero configuration.

```
qr-label-maker/
├── index.html      page markup
├── style.css        all styling
├── script.js         all behavior (QR generation, controls, download)
└── README.md
```

---

## Run it locally

No build tools or installs required. Either:

- Open `index.html` directly in a browser, **or**
- Serve it locally (recommended, avoids any local file-permission quirks):

```bash
cd qr-label-maker
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## Deploy — step by step (all free)

### 1. Push the code to GitHub

```bash
cd qr-label-maker
git init
git add .
git commit -m "QR Label Maker"
```

Then on [github.com](https://github.com):
1. Click **New repository**.
2. Name it (e.g. `qr-label-maker`), keep it **Public**, don't add a README
   (you already have one) — click **Create repository**.
3. Copy the commands GitHub shows under "…or push an existing repository
   from the command line" and run them, e.g.:

```bash
git remote add origin https://github.com/YOUR-USERNAME/qr-label-maker.git
git branch -M main
git push -u origin main
```

### 2. Deploy on Vercel (free Hobby plan)

1. Go to [vercel.com](https://vercel.com) and sign in with your **GitHub**
   account (free, no card needed).
2. Click **Add New → Project**.
3. Select the `qr-label-maker` repo and click **Import**.
4. Framework preset: leave it as **Other** (it's a static site — there's
   nothing to build). Click **Deploy**.
5. Vercel gives you a live URL like `qr-label-maker-yourname.vercel.app`
   in under a minute. That's your live tool URL.

No payment details are requested anywhere in this flow on the free Hobby
plan — if you ever see a card prompt, you've clicked into a paid plan by
mistake; back out and use Hobby.

### 3. Update the README

Paste your live Vercel URL and GitHub repo link into the top of this file
and push again, so anyone opening the repo can find both immediately.

---

## Before you submit to Digital Heroes

The brief asks for seven specific things — here's where each one lives in
this project, so you can double-check before sending your reply:

| Requirement | Where it is |
|---|---|
| Tool works, real output | Type anything in the box → a real, scannable QR renders instantly; default content is pre-filled so it works the moment the page loads |
| "Built for Digital Heroes" button → digitalheroesco.com | Bottom-left of the footer, `index.html` |
| Your full name + email visible | Bottom-right of the footer, `index.html` |
| Live on Vercel free plan | After step 2 above |
| Public GitHub repo | After step 1 above |
| Added to your portfolio | Add it yourself once live — link it from your portfolio site or page |
| ₹0 spent | GitHub, Vercel Hobby, and the qrcodejs CDN are all free; nothing here requires a card |

If you want to swap the name/email in the footer, they're plain text in
`index.html` — search for `Lathiga Sri` and `lathigasri2006@gmail.com`.

---

## License

MIT — see `LICENSE`.
