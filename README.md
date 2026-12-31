# Pigeon Chess Club — public frontend

This repository contains only the static browser frontend and the Stockfish Lite engine files used by Pigeon Chess.

The Node.js API and account database are intentionally kept in a separate private repository and are not included here.

## Hosting

GitHub Pages is deployed by the workflow once the HTTPS backend URL is configured as the repository variable PIGEON_BACKEND_URL (or supplied as a workflow dispatch input).

The static Pages site cannot run Node.js, Socket.IO, or store account data. Multiplayer, authentication, matchmaking, and chat need the separately hosted API.

See the private project documentation for the backend deployment and database import process.