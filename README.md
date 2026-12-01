<div align="center">

<img src="./assets/order-quest-forge-banner.svg" alt="OrderQuest project banner" width="100%"/>

</div>

<div align="center">

# OrderQuest

**A storefront prototype that makes data structures part of the order flow.**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/) [![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vite.dev/) [![Supabase](https://img.shields.io/badge/Supabase-Functions-3FCF8E?logo=supabase&logoColor=white)](https://supabase.com/)

<img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,supabase" alt="React, TypeScript, Vite, Tailwind CSS and Supabase" />

</div>

## Features

- Product catalogue, search and category filters.
- Cart quantities, totals and local persistence.
- Mock login/signup flow.
- Checkout interface connected to the **place-order** Edge Function.
- Custom hash table and AVL tree used to demonstrate order indexing.

## Data-structure demo

| Structure | Operation |
|---|---|
| Separate-chaining hash table | Insert, search and delete by order ID |
| AVL tree | Insert by order total and retrieve highest-value orders |

**Scope:** both structures are in-memory inside the Edge Function. Authentication is simulated, products are local, and no real payment processor or durable order database is implemented.

## Storefront preview

![OrderQuest local storefront](./screenshots/homepage.png)

The screenshot shows the local catalogue experience. Checkout remains a prototype and requires the configured Edge Function for order submission.

## Run locally

**Requirements:** Node.js 18+, npm. Supabase CLI is only needed for the Edge Function.

~~~bash
git clone https://github.com/AzmatSiddiqui18/order-quest-forge.git
cd order-quest-forge
npm install
~~~

Create **.env.local**:

~~~env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
~~~

~~~bash
npm run dev
npm run build
npm run lint
~~~

Open http://localhost:5173.

## Deploy the Edge Function

~~~bash
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase functions deploy place-order
~~~

## Project layout

~~~text
src/
├── components/       # Storefront and shared UI
├── contexts/         # Cart and mock authentication
├── lib/              # Product data and types
└── pages/            # Store, cart, checkout and account routes
supabase/functions/
└── place-order/      # Hash table + AVL tree demonstration
~~~

## Deploy

The Vite frontend is Vercel-compatible. Add the two Vite environment variables in project settings and deploy the Supabase function separately.

**Not a production checkout:** do not enter real payment details or use this prototype for real orders.
