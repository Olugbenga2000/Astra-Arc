# App Kit Quickstart: Send Payment

A small example showing how to integrate payments with Circle AppKit.

## Prerequisites

- Node.js installed
- A `.env` file in the project root
- `dependencies` installed via `npm install`

## Environment Variables

Create a `.env` file and add the required values

```env
PRIVATE_KEY=<PRIVATE_KEY> # if connecting w/ private key
RECIPIENT_ADDRESS=<RECIPIENT_ADDRESS>
```

## Usage

### Run with a private key

```bash
npx tsx --env-file=.env index.ts
```

### Run with a browser wallet

```bash
npx tsx --env-file=.env index_provider.ts
```

## Notes

- Use `index.ts` when authenticating with a private key.
- Use `index_provider.ts` when connecting with a browser wallet provider.
