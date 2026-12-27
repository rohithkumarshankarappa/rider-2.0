# RideVibe
A prototype website for motorcycle riders: accounts, crews, route sketches, rentals and safety tools. Plain HTML, CSS and JavaScript, no build step.

## Structure
- `index.html` – page shell
- `css/styles.css` – styling
- `js/` – config, data, core, views, safety, app (loaded in that order)
- `assets/` – images

## Run locally
    python3 -m http.server 8000
Then open http://localhost:8000.

## Deploy (GitHub Pages)
Settings → Pages → Deploy from a branch → main, / (root).

## Supabase
Accounts use Supabase Auth. Put the project URL and publishable key in `js/config.js`. Set the Site URL in Authentication → URL Configuration, and set up custom SMTP for confirmation emails. Never commit a secret or service_role key.

## Limitations
- Crews, riders and ride details are sample data; group registrations stay on one device.
- Level answers are not identity or licence verification.
- No live tracking, messaging, password reset or full offline maps.
- Images are cropped from a design mockup: replace them with licensed ones.
- The world map's borders may not match official maps.
