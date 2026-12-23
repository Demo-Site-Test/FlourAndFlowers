# Flour & Flowers by Pimidi — Website Project

A responsive boutique patisserie and floral gifting storefront for **Flour & Flowers by Pimidi** (Ratnapura City, Sri Lanka), built with semantic HTML5, Tailwind CSS, custom CSS variables, and modular vanilla JavaScript.

## Project Structure

```text
flour-and-flowers-project/
├── index.html               # Main semantic HTML markup
├── README.md                # Project documentation
├── css/
│   └── styles.css           # Brand color tokens, typography helpers, and UI transitions
├── js/
│   ├── tailwind-config.js   # Custom Tailwind palette (ivory, linen, cocoa, blush, sage) and fonts
│   ├── products.js          # Product catalog data (15 cakes, floral combos, and savoury items)
│   └── app.js               # Category filters, quick-view modal, inquiry bag, FAQ accordion & WhatsApp quote builder
└── assets/
    └── images/              # Brand logo and 15 watermark-free product photos
```

## Key Features
- **Shop by Occasion & Category Tabs:** Instant filtering across All, Custom Cakes, Flowers & Combos, and Savoury & Brownies.
- **Quick-View Product Modal:** Inspect any item and add it directly to the Inquiry Bag or jump to the Quote Builder.
- **Live WhatsApp Quote Builder:** Dynamically formats selected items, preferred date (3-day lead time), fulfilment mode, and custom notes into a pre-filled WhatsApp message (`https://wa.me/94781901094`).
- **Zero Build Step Required:** Works directly when opened in a browser or deployed to any static host.

## How to Run Locally
1. Unzip the project folder.
2. Double-click `index.html` to open it in any browser, or open the folder in VS Code and run with **Live Server**.

## How to Host for Free (Netlify Drop)
1. Sign in to a free account at [Netlify](https://www.netlify.com).
2. Open [Netlify Drop](https://app.netlify.com/drop).
3. Drag and drop the unzipped project folder onto the upload area.
