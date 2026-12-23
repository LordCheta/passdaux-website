# Pass d'Aux website

The website for Pass d'Aux, a shared music queue for parties. Built with SvelteKit, served as static files.

```bash
npm install
npm run dev
```

- `npm run check` checks types, `npm test` runs the queue rules' tests
- `src/lib/queue.ts` holds the demo's rules, `src/lib/Demo.svelte` draws it

The survey numbers on the page come from the team's own needfinding. The course project's simulated evaluation results are left out on purpose.

## Deploy

The site runs on Cloudflare as static assets (`wrangler.jsonc`). The GitHub repo is imported once under **Workers & Pages > Create > Import a repository**, with these settings:

| Setting        | Value                                                      |
| -------------- | ---------------------------------------------------------- |
| Project name   | `passdaux-website` (must match `name` in `wrangler.jsonc`) |
| Build command  | `npm run check && npm test && npm run build`               |
| Deploy command | `npx wrangler deploy`                                      |

After that, every push to `main` deploys.
