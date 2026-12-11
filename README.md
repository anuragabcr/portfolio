# Anurag Kumar — Portfolio

Next.js portfolio for selected GenAI, data, and software engineering work.

## Run locally

This project targets Node.js 26 LTS. With `nvm` installed, select the project runtime and install the locked dependencies:

```bash
nvm install
nvm use
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form setup

Copy `.env.example` to `.env.local` and configure these values before testing the
contact form:

- `GMAIL_USER`: the Gmail account used to send portfolio messages.
- `GMAIL_APP_PASSWORD`: an app password for that account. Keep it server-side;
  never use a `NEXT_PUBLIC_` variable for a secret.
- `PORTFOLIO_CONTACT_EMAIL`: the inbox that should receive messages.

Set the same variables in Vercel's project environment settings for each
deployment environment. The API validates submissions, uses a hidden honeypot,
and sends replies to the visitor's address while delivering messages only to
the configured portfolio inbox.

## Validate changes

```bash
npm run lint
npm run build
```

GitHub Actions runs these checks for pushes and pull requests. Dependabot checks npm dependencies monthly and groups compatible minor and patch updates. TypeScript updates above 6.0 are held until the current Next.js lint configuration supports them.

Vercel uses the `26.x` engine setting and rolls out Node.js 26 patch and security updates automatically.
