# Experiment 06: Express Server Serving Separate HTML Pages

## Aim
Create an Express.js server (ES modules) that reads and serves `public/index.html`, `public/about.html`, and `public/contact.html` at `/`, `/about`, and `/contact` using `fs/promises`, `path`, and `fileURLToPath`. Return `500` on read errors and `404` (`Page not found`) on unknown routes.

## Steps to Run
```bash
cd Experiment-06-Express-HTML-Pages
npm install
node server.js
```
Visit in a browser:
- `http://localhost:3000/`
- `http://localhost:3000/about`
- `http://localhost:3000/contact`
- `http://localhost:3000/services` (should return `404 Page not found`)

## Screenshots
Save as `../output/Experiment-06.png` (or `Experiment-06-Home.png`, `Experiment-06-About.png`, `Experiment-06-Contact.png`, `Experiment-06-404.png`).

## Result
*(Record your observation after visiting all routes in a browser.)*
