# Manav Singh — 3D portfolio (React + Vite + Three.js)

## Run it
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # creates /dist, upload its contents to public_html

## Edit content
Everything the site says lives in `src/data.js`.
Put `resume.pdf` inside `/public` so the Download Resume button works.
Swap the portrait by replacing `src/assets/manav.jpg`.

## Files
- src/Hero3D.jsx  the WebGL scene (portrait disc, glowing ring, orbiting shapes, star dust)
- src/App.jsx     page sections
- src/styles.css  theme (Bootstrap + small custom layer)
