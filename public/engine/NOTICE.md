# Third-party engine notice

Pigeon Chess bundles **Stockfish.js 19.0.2 (Lite, single-threaded WebAssembly)** for optional in-browser post-game analysis.

- Engine files: `stockfish-19-lite-single.js` and `stockfish-19-lite-single.wasm`
- License: GNU General Public License, version 3 (GPL-3.0); see `Copying-Stockfish-GPLv3.txt`.
- Stockfish.js source and release information: https://github.com/nmrugg/stockfish.js/releases/tag/v19.0.2
- Upstream Stockfish engine: https://github.com/official-stockfish/Stockfish

The single-threaded Lite build runs inside a Web Worker on each player's own device. It uses no remote analysis service. Lite uses a smaller neural network and the website's per-position search time is intentionally short, so move labels are estimates rather than official Chess.com classifications.
