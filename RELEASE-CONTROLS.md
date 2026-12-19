# RO’Lyfe App Store — release controls

## Version 0.2
The catalog is maintained in `catalog.js`; add an application only after confirming ownership, intended audience, source entry point and deployment evidence. Successful GitHub Pages workflows are not proof of runtime functionality. Never include private, owner-only or confidential destinations in a public catalog.

## Artwork and screenshots
Existing approved promotional assets can be linked individually from the media repository. They are promotional artwork, not application screenshots. Browser smoke-test screenshots are review artifacts only; inspect every image for private data, rights and accurate version before adding a screenshot path to the catalog. Do not publish screenshots of authenticated pages or financial accounts. Public marketplace artwork and copy must remain business-branded: exclude personal or family photographs, family identifiers, private addresses, personal contact details, personal account records, and personal-name bylines in marketplace promotional artwork. Use approved neutral product imagery or branded icons instead. Preserve legitimate creator attribution inside the original publishing destination, approved business contact channels, and exact affiliate referral URLs. Review all linked destinations before approving public distribution; do not assume a linked application is privacy-cleared because its marketplace card is clean.

## Android
No APK is authorized for marketplace download. For each release record package name, version/versionCode, minimum SDK, file size, SHA-256, signing-certificate SHA-256, permission review, malware assessment, publisher identity and evidence of distribution rights. Use Android SDK apksigner verify --verbose --print-certs and apkanalyzer manifest print on an isolated copy. Signature validity is not proof of distribution rights or safety. Require approved publisher and rights, and use private storage with short-lived authorized links for restricted packages.

## Commercial infrastructure
The existing ROLyfe-Trading-Intelligence-Classroom Supabase project contains the isolated public.rol_store_entitlements table. It is empty, RLS is enabled, and only authenticated non-anonymous users may select their own active grants. Anonymous role has no read access; authenticated users have no insert/update/delete grants; only trusted backend service role may modify grants. No payment processing, customer signup, checkout or downloads are active. Existing machine tables were not modified.
Before activation: independently verify account isolation with separate test users, configure explicit auth redirect allowlists, define entitlement scope and revocation, use verified payment webhooks and idempotency, use private storage and server-side download authorization, and confirm product/pricing approval. Never store service-role keys in the browser. Do not use a static JavaScript check as authorization for a premium app; the destination itself must enforce access.

## Atlas
Local catalog search is functional in the storefront code. Existing Supabase Atlas music and property functions have task-specific prompts and access assumptions. Do not repurpose or expose them as unrestricted marketplace endpoints. A marketplace-specific authenticated adapter, quota controls, and provider configuration must be verified before enabling cloud AI. Browser language preference translates primary navigation only; all other content remains English.

## Affiliate links
Preserve exact approved tracking URLs. An ordinary partner homepage is not a verified referral link. QR codes encode the exact catalog URL and are generated locally, not via a third-party QR endpoint.
