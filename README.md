# Scrap Market UAE

A mobile-first marketplace for scrap materials, recycling goods, vehicle parts, machinery and relevant used goods across the United Arab Emirates.

## Main features

- English, Arabic, Urdu and Bengali support, with additional language options in the interface.
- Browse approved listings across UAE locations.
- Post advertisements that remain pending until an administrator approves them.
- Buyer-to-seller messaging for account-based listings.
- WhatsApp contact for approved legacy scrap listings.
- Administrator dashboard for approving, rejecting and deleting listings, reviewing reports and viewing marketplace messages.
- Supabase authentication, database Row Level Security and private admin authorization.
- Installable Progressive Web App (PWA) with an offline app shell.

## Android installation

Open the published site in Chrome, open the browser menu, and choose **Install app** or **Add to Home screen** when available. Marketplace data, sign-in and messaging require an internet connection.

## Technology

- Front end: HTML, CSS and JavaScript
- Hosting: GitHub Pages
- Authentication, database and media: Supabase

## Moderation

New account-based listings are submitted as pending. Only an authenticated account present in the Supabase `admin_users` table can access administrator actions. Public visitors can see approved listings only.

## Safety

Scrap Market UAE connects buyers and sellers. Users must independently verify counterparties, materials, permits and payments. Do not share one-time passwords or send advance payments to unknown people.
