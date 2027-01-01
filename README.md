# Pigeon Chess Club — public frontend

This repository contains only the static browser frontend and the Stockfish Lite engine files used by Pigeon Chess.

The Node.js API and account database are intentionally kept in a separate private repository and are not included here.

## Hosting

GitHub Pages serves the static frontend only. It cannot run Node.js, Socket.IO, matchmaking, authentication, or store account data. Public multiplayer requires the separately deployed API and a persistent PostgreSQL database.

Before publishing, configure the repository variable `PIGEON_BACKEND_URL` with the public HTTPS origin of the API. The Pages workflow also accepts the same value as the `backend_url` input when manually started. The workflow rejects empty, HTTP, localhost, and private-network URLs instead of silently publishing a frontend that cannot connect to its API.

Google sign-in is optional. To enable it, configure the public OAuth Web Client ID in the repository variable `PIGEON_GOOGLE_CLIENT_ID`. Never place a Google client secret, database URL, password, or other private credential in this public repository.

The API backend and account data belong in the separate private repository. Use a supervised cloud deployment with HTTPS and PostgreSQL; do not expose a home PC or router to the public internet.
