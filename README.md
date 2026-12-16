# BOOKNEST

BOOKNEST is a small installable Progressive Web App for a personal reading library.

## Included
- Personal bookshelf saved in browser local storage
- Add books manually or look up an ISBN through Open Library
- Barcode scanning where the browser supports `BarcodeDetector` (typically Chrome on Android)
- Reading statuses, ratings, page counts
- Reading journal and simple statistics
- Offline app shell after first visit

## Run / publish
A PWA needs to be served from **HTTPS** (or localhost). Upload the contents of this folder to a static host such as GitHub Pages or Netlify. Then open the HTTPS address in Chrome on Android and choose **⋮ > Add to Home screen** or **Install app**.

## Notes
- Book details lookup requires internet and tries the Open Library Books API first and Google Books as a fallback.
- Barcode scanning requires camera permission and browser support. If unsupported, type the ISBN and tap Find.
- Your collection and journal are stored locally in the browser on this device. Clearing browser site data may erase them. Export/backup and cloud sync are not included in this starter version.
