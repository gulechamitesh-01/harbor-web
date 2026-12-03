# harbor-web

The storefront for Harbor Labs. It shows what harbor-api returns.

## Commands

- `npm run typecheck` checks the types. Run it before you say a change is done.

## Conventions

- Money arrives from the API in whole cents. Only `src/format.ts` turns it into text.
- `src/api.ts` mirrors the shapes harbor-api returns. When the API gains a field, add it there first, with the same name.
- Pages build plain HTML strings. Text that came from a customer goes through `escapeHtml`.
- One file per page: `orderSummary.ts`, `cart.ts`.
