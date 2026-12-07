# Winners Collection – demo store
Open `index.html` in a browser. Fonts and product photos load from the web; if a photo fails, a built-in fallback appears.
- **Structure**: one HTML shell per page; `js/app.js` renders each page, nav and footer. Data in `js/products.js`, text in `js/translations.js`, cart in `js/cart.js`, theme/language in `js/theme.js`, effects in `js/animations.js`.
- **Add a product**: put the image in `assets/images/products/`, add a row to `R` in `js/products.js`.
- **Translations**: edit `en`, `fr`, `ar` in `js/translations.js`; use `t('key')` in code.
- **Colors**: CSS variables at the top of `css/style.css`.
- **Images**: local files in `assets/images/products/`. A product's name and image come from the file name; add a row in `js/products.js` for each new file. A built-in inline fallback shows only if a file is missing. Prices/sizes are placeholders. Independent concept, not the official store.
- **Cart**: saved in localStorage (`cart`, `wish`); shipping is 35 MAD under 800 MAD.
- **Theme**: `data-theme` on `<html>`, saved in localStorage; language sets `lang`/`dir` (RTL for Arabic).
Independent fan project, not affiliated with Wydad Athletic Club.
