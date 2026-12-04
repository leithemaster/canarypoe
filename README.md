# CanaryPoE — Price Checking Services

A fast, low-noise price checker overlay for Path of Exile 2. Built with Tauri v2 (Rust) + Vue 3 + TypeScript.

## How it works

1. Hover an item in game and press **Ctrl+D**.
2. Rust sends one Ctrl+C to the game, reads the item text and restores your clipboard (`src-tauri/src/lib.rs`).
3. The overlay opens at the cursor, parses the item (`src/parser/item.ts`) and searches the official trade API (`src/trade/api.ts`).
4. Press **Esc** or click away to hide it.

All HTTP goes through the Rust `api_request` command. It only allows the trade API and poe.ninja, and it sends a `CanaryPoE/<version>` User-Agent.
The rate limiter is ported from Exiled Exchange 2 and follows GGG's `x-rate-limit-*` headers (`src/trade/rate-limits.ts`).

## Setup

You need Node 20+, Rust (https://rustup.rs) and the MSVC C++ build tools.

```powershell
npm install
npm run tauri dev
```

Before you share builds: put a real contact in `USER_AGENT` in `src-tauri/src/lib.rs`.

## Status / next steps

- [x] Hotkey → copy → overlay → trade search for uniques, currency and bases
- [ ] Port the full Exiled Exchange 2 parser (mods, stat filters) for rare items
- [ ] poe.ninja / poe2scout prices for currency, without spending trade API calls
- [ ] Only react to Ctrl+D while the PoE2 window is focused. Right now the hotkey is captured system-wide.
- [ ] Regex builder: waystones, tablets, vendor, and a "highlight what's worth money" mode
- [ ] Settings window, tray icon

## Download

TBD. There are no releases yet.

## Features

TBD

## Screenshots

TBD

## FAQ

TBD

## Community / Discord

TBD

## Contributing

TBD

## License

MIT. See `LICENSE`. Code taken from other projects keeps its own license, listed in `THIRD_PARTY_NOTICES.md`.

## Credits

See `THIRD_PARTY_NOTICES.md`.

CanaryPoE is not affiliated with or endorsed by Grinding Gear Games.
