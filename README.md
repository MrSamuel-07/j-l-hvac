# J & L Heating and Cooling — Website Concept

A responsive HVAC website concept for **J & L Heating and Cooling** in Rochester, New York. Its problem-to-service flow helps visitors understand the next step without burying contact options.

## Highlights

- Common-problem and heating/cooling service sections
- Simple service-process and proof/trust sections
- Booking/contact UI, FAQs, and mobile-friendly navigation
- Reusable content in `src/data/hvacData.ts`

This is a front-end marketing site, not a diagnostic or appointment-management system. Confirm current business information, service availability, customer proof, and contact links before launch.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. Run `npm run build` to create a production bundle, then `npm run preview` to preview it.

## Project map

- `src/data/hvacData.ts` — service and site content
- `src/components/` — page sections and interactions
- `src/index.css` — styles

Runtime configuration is described in `.env.example`; do not commit real API keys.