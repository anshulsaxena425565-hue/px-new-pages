# ParcelX project map

The app lives at the repository root. Use npm ci with the checked-in .npmrc, then npm start. Run npm run build for the production bundle. Vercel serves build/ and routes page URLs to index.html. The preview build allows existing lint warnings and omits source maps.

## Editing pages

- src/index.js registers 23 routes under src/Layout.jsx. Layout renders the shared Header and Footer from src/includes around the route outlet. ScrollToTop handles navigation.
- The home route loads src/App.js and src/pages/Home.js. Other routes load src/pages directly.
- Shared UI lives in src/component, including forms, tracking views, career dialogs, sliders and buttons. Images live in src/images.
- Check src/App.css and src/index.css before adding styles. Career imports src/includes/Old.css globally. Scope page-specific selectors to avoid changing other pages.
- /tracking uses TrackingNew.js and /tracking_one uses Tracking.js. Both call staging APIs. /custom-tracking is the BrandedTracking page. /tracking.php redirects to /tracking.
- /volumetric and /shipmentrate are separate calculators. Other page groups cover logistics services, integrations, pricing, company, careers and policies.

## Verification

Open the changed route directly, reload it and test navigation on mobile and desktop. Check the shared header and footer. Forms can submit to Google Forms or the ParcelX job application endpoint. Use mocks for submission tests. Rating code references both a placeholder service and /api/save-rating, which has no backend in this project.

The supplied App.test.js still checks for the Create React App starter link. It does not verify ParcelX functionality.
