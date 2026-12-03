# AAROHYA — Gifting & Experiences

A responsive React + Vite multi-page gifting storefront concept for AAROHYA. The project includes eight routes, a reusable product catalogue, local-storage cart, search, product quick view, category filters and sorting, a gift-box builder, and responsive enquiry forms.

## Run locally

1. Install Node.js 18 or newer.
2. Extract this folder and open it in VS Code.
3. In the project folder, run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Routes

- `/` — Home
- `/services` — Services
- `/festive-combos` — Festive Combos
- `/snacks-combos` — Snacks Combos
- `/premium-gifts` — Premium Gifts
- `/custom-gifts` — Custom Gifts
- `/bulk-orders` — Bulk Orders
- `/contact` — Contact

## Customize

- Product names, categories, prices and image URLs: `src/data/products.js`
- Collection images and category descriptions: `src/data/products.js`
- Brand colours, typography and responsive styles: `src/styles/global.css` and `src/styles/storefront-polish.css`
- Placeholder contact details: `src/components/Footer.jsx` and `src/pages/Contact.jsx`

## Important production notes

- Product prices and imagery are illustrative sample content. Replace them with approved catalogue details and licensed product photography before launch.
- Contact information is deliberately shown as editable placeholder information. Replace it with verified business details.
- Cart data persists in the browser using `localStorage`. Checkout opens an itemized WhatsApp enquiry; it does not place or pay for an order. Configure the WhatsApp link in `src/components/CartDrawer.jsx` with a verified business number before launch.
- Enquiry and newsletter forms currently demonstrate client-side validation and success feedback only. Connect a secure backend, CRM or form provider to receive submissions.
- For direct hosting on Vercel or another static host, configure SPA rewrites so nested routes resolve to `index.html`.
