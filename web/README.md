# Qwik Payload + Zitadel + Matrix demo

QwikCity app that:
- fetches product data from Payload CMS via GraphQL
- authenticates with Zitadel (PKCE OAuth)
- posts/receives chat messages in a Matrix room

## Prerequisites
- Node 18.17+ (or 20.3+/21+)
- Payload CMS running with GraphQL enabled
- Zitadel project with a public client configured
- Matrix homeserver (tested against matrix.org)

## Setup
1) Install deps
```
npm install
```
2) Configure environment (see `.env.local` example):
```
PUBLIC_PAYLOAD_GRAPHQL_URL=http://localhost:3000/api/graphql
PUBLIC_ZITADEL_ISSUER=...
PUBLIC_ZITADEL_CLIENT_ID=...
PUBLIC_ZITADEL_REDIRECT_URI=http://localhost:5173/auth/callback
PUBLIC_ZITADEL_SCOPES=openid profile email
PUBLIC_MATRIX_HOMESERVER=https://matrix.org
```
3) Start dev server
```
npm start
```
App runs at http://localhost:5173.

## Usage
- Home (`/`): shows latest product from Payload with variants, respecting `Authorization: Bearer <access_token>` when logged in.
- Auth (`/auth/login`): redirects to Zitadel with PKCE; `/auth/callback` exchanges the code and stores tokens in localStorage.
- Chat (`/chat`): uses Matrix access; set `matrix_access_token` and `matrix_user_id` in localStorage, provide a room ID, and send messages.

## Scripts
- `npm start` – dev server (SSR)
- `npm run preview` – build + preview prod bundle
- `npm run build` – full build
- `npm run build.types` – type-check only
- `npm run lint` – lint sources
- `npm run fmt` – format with Prettier
