# mobile-sensei-web

Static website for Mobile Sensei: https://mobilesensei.ru

## Structure

- `index.html`, `en/index.html` - landing pages (RU / EN);
- `privacy.html`, `en/privacy.html` - privacy policy;
- `press.html`, `en/press.html` - press kit and downloadable assets;
- `guides.html`, `en/guides.html` - guides hub;
- `guides/*.html`, `en/guides/*.html` - articles;
- `styles.css`, `assets/site.js` - site styles and UI (theme, gallery tabs);
- `assets/fonts/` - self-hosted Source Sans 3, Source Serif 4 and Shippori Mincho (see OFL-* licenses);
- `assets/analytics.js` - optional privacy-friendly analytics hook (disabled by default);
- `images/` - screenshots, dark screenshots, icons, OG images, QR code;
- `press/` - press-kit assets and `press-kit.zip`;
- `sitemap.xml`, `robots.txt`, `site.webmanifest`, `.nojekyll`.

## Local preview

```powershell
python -m http.server 8765
# open http://127.0.0.1:8765/index.html
```

## Analytics (optional)

No analytics requests are made by default. To enable cookie-free GoatCounter analytics, add this tag to the `<head>` of pages you want to track:

```html
<meta name="ms-analytics" content="https://YOURCODE.goatcounter.com/count" />
```

Create a GoatCounter site first. `assets/analytics.js` sends a pageview and `/outbound/<name>` events for links with `data-track`. If you enable analytics, update the privacy policy accordingly.

## Notes

- Store links include UTM parameters (`utm_source=mobilesensei.ru`, `utm_medium=website`, campaign names in the URL).
- The theme toggle stores the choice in `localStorage` (`ms-theme`: light / dark / system) and defaults to the system theme.
- Screenshots are available in JPEG and WebP; the gallery has light and dark tabs.
