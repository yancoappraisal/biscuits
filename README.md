# Biscuits Technology, LLC — Marketing Site

The official site for [biscuitstechnology.com](https://biscuitstechnology.com) — a boutique Android development studio building native apps for personal finance and Dungeons & Dragons.

## Stack

Plain HTML + CSS + React (loaded via UMD from unpkg, no build step). The entire site is static and works as-is when served from any web root.

```
index.html        ← entry point
styles.css        ← design tokens, layout, animations
app.jsx           ← Nav, Hero, Products, Strip, icons
app-extras.jsx    ← Contact form, Footer, Tweaks panel, App shell
assets/           ← logo + app screenshots
CNAME             ← custom domain for GitHub Pages
```

## Deploying to GitHub Pages

1. Push the contents of this folder to the **root** of your repository (not inside a subfolder).
2. In the repo's **Settings → Pages**, set:
   - Source: **Deploy from a branch**
   - Branch: **`main`** / `/ (root)`
3. Set **Custom domain** to `biscuitstechnology.com`. The `CNAME` file in this repo already declares it, so GitHub will pick it up.
4. At your DNS provider, point `biscuitstechnology.com` at GitHub Pages:
   - **A records** for the apex domain → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - **CNAME** for `www.biscuitstechnology.com` → `<your-username>.github.io`
5. Tick **Enforce HTTPS** once the cert provisions (usually a few minutes).

## Local preview

Just open `index.html` in a browser — no server required. If your browser blocks CORS on local files (some do for fonts/Babel), serve it instead:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Editing copy

The hero tagline, accent color, and a couple of visual knobs are exposed as a **Tweaks** panel — the toolbar toggle in the live preview opens it. App names, services, contact form labels, and footer text live in `app.jsx` / `app-extras.jsx` and can be edited directly.

## Contact form

The form opens the visitor's default mail client pre-filled to `info@biscuitstechnology.com`. No backend required, works offline, no third-party services. If you ever want server-side submission, swap the `submit` handler in `app-extras.jsx` for a Formspree / Web3Forms endpoint.

## License

© Biscuits Technology, LLC. All rights reserved.
