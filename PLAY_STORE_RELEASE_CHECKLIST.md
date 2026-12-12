# Scrap Market UAE — Google Play release checklist

## Android package configuration

- Trusted Web Activity configuration: `twa-manifest.json`
- Proposed Android application ID: `ae.scrapmarketuae.marketplace`
- Website origin: `https://scrap-market-uae.github.io`
- PWA start path: `/Scrap-Market-UAE/`
- Launcher name: `Scrap Market`
- Current PWA manifest: `manifest.json`
- Android release signing key: `android.keystore` (must be generated and kept private; never commit it to this repository).

The application ID is a proposed identifier. It must be checked for availability in Play Console before the first upload; after publication, changing it creates a different app.

## Required TWA domain verification

A Trusted Web Activity must be verified using Digital Asset Links. The final file must be served from:

`https://scrap-market-uae.github.io/.well-known/assetlinks.json`

It must contain the exact Android package ID and SHA-256 fingerprint of the certificate used to sign the Play-distributed app. Do not publish a placeholder fingerprint. If Play App Signing is enabled, include the Play App Signing certificate fingerprint shown in Play Console.

**Hosting constraint:** this website currently uses a GitHub Pages project path (`/Scrap-Market-UAE/`). A `.well-known/assetlinks.json` file inside this project repository would be served below that path and would not satisfy the origin-root URL above. Before a full-screen verified TWA release, host the root `.well-known` file at the origin root (for example, with an organization Pages root site) or move the site to a custom domain whose root can serve it.

## Build and signing

1. Install Node.js and Java 17 or a compatible JDK, Android SDK command-line tools, and Bubblewrap CLI (`@bubblewrap/cli`).
2. Run Bubblewrap initialization using `twa-manifest.json`, review the generated Android project, and build the Android App Bundle (.aab).
3. Keep the upload keystore, alias, and passwords in a secure password manager or CI secrets. Never commit the keystore or passwords.
4. Verify the generated bundle targets Android API level 36 or higher for new Google Play submissions from 31 August 2026.
5. Test the signed app on real Android devices, including sign-in redirects, WhatsApp links, file upload, back navigation, offline behavior, and every supported language.

## Marketplace safety and account-data controls

- Terms of Use and Marketplace Safety Rules are linked in the app and must be accepted before an advertisement can be submitted; the database also requires a non-null terms-acceptance timestamp.
- Users can report advertisements and other users, and can block/unblock users in direct marketplace chat.
- In-app and external account deletion pages are available. The deletion flow removes the account, its advertisements, messages, reports, block records and files in the user's `market-media` folder.
- Supabase Auth redirect allow-list must include the exact account-deletion page URL:
  `https://scrap-market-uae.github.io/Scrap-Market-UAE/account-deletion.html`
- Review the privacy policy and Data safety declarations against the final production configuration before submission.

## Google Play Console release

1. Create/verify the Google Play developer account and create the app listing.
2. Complete app access, privacy policy, Data safety, content rating, target audience, store listing, app icon, screenshots, and other required declarations.
3. Upload the signed .aab to Internal testing first.
4. Complete the required testing track. For personal developer accounts created after 13 November 2023, Google requires a closed test with at least 12 testers continuously opted in for 14 days before applying for production access.
5. Apply for production access, respond to Google's review questions, and submit the release for review.

## Release status

This repository now contains the initial TWA configuration, marketplace Terms, Privacy Policy, external account-deletion page, and the related moderation/deletion controls. It does not yet contain a signed Android App Bundle, a release signing key, a verified origin-root Digital Asset Links file, or a Play Console submission. The app must not be described as published on Google Play until Google approves and releases it.
