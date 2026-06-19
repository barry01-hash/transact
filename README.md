# Stellar Network Transaction History

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![GitHub ready](https://img.shields.io/badge/status-github%20ready-77e2d1.svg)](#)

An elegant, dependency-free Stellar explorer for viewing an account's recent transaction history on mainnet or testnet.

This project is ready for GitHub from day one:

- Clear project overview and setup instructions
- Professional open-source governance files
- A lightweight, maintainable front-end implementation
- Drips Wave-friendly issue and contribution structure

## Current Status

- Front-end app included and runnable with a simple static server
- Core open-source files in place
- GitHub workflow templates included
- Ready to add issues for review and Drips Wave participation

## What it does

Enter a Stellar account ID and the app will fetch its recent successful transactions from the Stellar Horizon API.

The interface highlights the information maintainers and contributors usually need most:

- Transaction hash
- Created time
- Source account
- Ledger sequence
- Fee charged
- Operation count
- Memo
- Success state

## Why this repo is Drips-ready

Drips Wave works best when a repository is public, well documented, easy to onboard into, and already scoped with small, reviewable tasks. The Stellar Wave docs note that maintainers should onboard public repositories, add issues to the program, assign complexity, and keep issue handling responsive during the wave window.

This repo is prepared with that workflow in mind:

- A clean README for fast reviewer orientation
- `CONTRIBUTING.md` for contribution expectations
- `CODE_OF_CONDUCT.md` and `SECURITY.md` for project hygiene
- GitHub issue and pull request templates
- A small, focused codebase that is easy to scope for good first issues

## Screenshots

If you add screenshots later, place them in `docs/` or `assets/` and reference them here. A visual preview makes the repository feel more complete to reviewers.

## Features

- Search by Stellar account ID
- Switch between Stellar mainnet and testnet
- Recent transaction table with readable labels
- Responsive layout for desktop and mobile
- Fast client-side rendering with no build step

## How it works

The app queries the Stellar Horizon endpoint for account transactions:

- `GET /accounts/:account_id/transactions`

Horizon returns successful transactions for the selected account, which this app renders into a chronological history view.

## Project Structure

- `app.js`
- `index.html`
- `styles.css`
- `assets/`
- `README.md`
- `CONTRIBUTING.md`
- `CODE_OF_CONDUCT.md`
- `SECURITY.md`
- `LICENSE`
- `CHANGELOG.md`
- `.editorconfig`
- `.gitattributes`
- `.gitignore`
- `.github/`

## Quick Start

### 1. Open the project

You can open the repository in any editor or clone it locally.

### 2. Run a local server

Because the app uses browser fetch requests, serve the files over HTTP instead of opening `index.html` directly.

```powershell
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

### 3. Search an account

Paste a valid Stellar public account ID and choose the network.

## Example accounts

For testing, use any publicly known Stellar account from the network you selected. If you do not have one handy, you can find one through the Stellar Explorer or your own wallet history.

## Contribution Workflow

1. Open or pick an issue.
2. Keep changes small and reviewable.
3. Reference the issue number in your PR.
4. Make sure the repo stays documentation-complete and easy to maintain.

If you plan to use this repository with Drips Wave:

- Create scoped issues with clear acceptance criteria
- Mark beginner-friendly tasks as `good first issue`
- Label and assign issues promptly during wave windows
- Keep PR reviews fast so contributors can close work before the wave ends

## Recommended Next Issues

- Add transaction-operation drill-down
- Add account balance summary
- Add pagination controls for older transactions
- Add copy-to-clipboard for hashes and account IDs
- Add a transaction details drawer

## License

MIT. See [`LICENSE`](LICENSE).

## Security

If you discover a vulnerability, please follow the steps in [`SECURITY.md`](SECURITY.md).

## Acknowledgements

Built for the Stellar ecosystem and prepared with Drips Wave maintainership workflows in mind.
