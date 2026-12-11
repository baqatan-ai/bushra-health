# Deploying Bushra (بُشرى) — Pure Static Hosting Guide

Bushra is a **100% static Progressive Web App (PWA)** with **zero backend**, **zero API keys**, and **zero `.env` variables**.

---

## 1. Build Locally

```bash
npm ci
npm run lint
npm test
npm run build
```

This produces a self-contained static folder in `dist/` (including self-hosted Cairo `.woff2` fonts, `sw.js`, `_redirects`, and `_headers`).

---

## 2. Cloudflare Pages (Recommended Free Host)

1. Connect the Git repository (or drag-and-drop `dist/`).
2. Build command: `npm run build`
3. Output directory: `dist`
4. Environment variables: **None**.
5. In Cloudflare Dashboard:
   - **SSL/TLS → Edge Certificates → Always Use HTTPS:** ON
   - **Speed → Optimization → Rocket Loader:** OFF
6. `public/_redirects` and `public/_headers` are picked up automatically for SPA routing and strict CSP headers.

---

## 3. Netlify / Static File Hosts

- Build command: `npm run build`
- Publish directory: `dist`
- `public/_redirects` and `public/_headers` work out of the box.

---

## 4. Self-Hosting on Oman MoH / Linux Server

- **Caddy:** Use `deploy/Caddyfile` pointing `root * /var/www/bushra/dist`.
- **Nginx:** Use `deploy/nginx.conf` pointing `root /var/www/bushra/dist`.

---

## 5. Pre-Launch Checklist

- [ ] Review and approve any `draft` datasets in `/dev/clinical-review` (only `status: "approved"` datasets ship in `dist/`).
- [ ] Review `/legal` (Privacy, Medical Disclaimer, Terms of Use).
- [ ] Confirm `npm run lint && npm test && npm run build` all pass with exit code `0`.
