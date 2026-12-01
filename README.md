# OrderQuest — DSA-Powered Commerce Prototype

A React storefront prototype built to connect familiar e-commerce flows with explicit data-structure implementations. The project combines product discovery, cart state and a checkout interface with a Supabase Edge Function that demonstrates order indexing using a manually implemented hash table and AVL tree.

> **Project status:** Prototype / academic engineering demonstration. Authentication is simulated in browser storage, product data is local, and the Edge Function keeps its data structures in memory. It is not a production payment or order-persistence system.

## What is implemented

- **Storefront:** landing page, featured products, category navigation and product catalogue.
- **Product discovery:** client-side search across product names and descriptions, plus category filtering.
- **Cart:** add/remove items, change quantities, derived totals and `localStorage` persistence.
- **Account flow:** mock login/signup state stored in `localStorage`.
- **Checkout UI:** shipping and payment form that submits the cart payload to the `place-order` Supabase Edge Function.
- **Algorithm demonstration:** the Edge Function inserts orders into a manually implemented hash table and an AVL tree.

## The engineering detail: order indexing

The Edge Function in `supabase/functions/place-order/index.ts` contains two custom structures:

| Structure | Operation | Intended complexity |
|---|---|---|
| Separate-chaining hash table | Insert, search and delete by order ID | Average O(1); worst case O(n) |
| AVL tree | Insert orders by total price; retrieve highest-priced orders using reverse in-order traversal | O(log n) insertion; O(log n + k) top-k traversal, depending on traversal and result size |

The hash table uses a polynomial rolling hash and separate chaining for collisions. The AVL tree stores multiple orders at the same price and performs LL, RR, LR and RL rotations to maintain balance.

**Important implementation boundary:** these structures are initialized in the Edge Function runtime and are in-memory. They demonstrate algorithm behaviour; they do not provide durable storage across cold starts or distributed function instances.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui and Radix primitives
- React Router
- TanStack Query
- Supabase JavaScript client
- Supabase Edge Functions (Deno)

## Application routes

| Route | Purpose |
|---|---|
| `/` | Storefront and featured products |
| `/products` | Product catalogue, search and category filters |
| `/cart` | Cart review and quantity management |
| `/checkout` | Shipping/payment form and order submission |
| `/orders` | Order history view |
| `/auth` | Mock login and signup |

## Run locally

### Requirements

- Node.js 18+
- npm
- Supabase CLI (only if running the Edge Function locally)

```bash
git clone https://github.com/AzmatSiddiqui18/order-quest-forge.git
cd order-quest-forge
npm install
```

Create a local `.env.local` file:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
```

Start the Vite development server:

```bash
npm run dev
```

### Edge Function

With the Supabase CLI configured for your own project:

```bash
supabase functions serve place-order
supabase functions deploy place-order
```

The frontend checkout currently expects the function at `/functions/v1/place-order`.

## Repository map

```text
src/
├── components/       # Navbar, footer, product card and UI primitives
├── contexts/         # Cart and mock-auth state
├── lib/
│   ├── products.ts   # Local product catalogue
│   └── types.ts      # Product, user and cart types
├── pages/            # Storefront, products, cart, checkout, orders, auth
└── App.tsx           # Providers and route configuration

supabase/
└── functions/
    └── place-order/
        └── index.ts  # Hash table + AVL tree order demonstration
```

## Known limitations

- Login/signup are simulated; no Supabase Auth session is created by the current AuthContext.
- The product catalogue is a local TypeScript array.
- The Edge Function's hash table and AVL tree are ephemeral in-memory structures.
- No real payment gateway is integrated. Do not enter real payment credentials.
- Production use would require server-side validation, durable database transactions, authorization checks, idempotency, payment-provider integration and restrictive CORS policies.

## Why this project is useful

OrderQuest makes data structures visible inside an application flow rather than leaving them as isolated coding exercises. It provides a concrete place to discuss hashing, collision handling, balanced-tree rotations, traversal and the boundary between an algorithm demo and a production order system.
