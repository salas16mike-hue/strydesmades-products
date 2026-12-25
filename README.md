# Strydesmade

Landing page for [strydesmade.com](https://strydesmade.com).

GitHub Actions builds this site and deploys it to GitHub Pages when `main` changes. Netlify can build the same site with `netlify.toml`.

The earlier product prototype remains in this repository's git history.

## Run locally

```sh
npm ci
npm run dev
```

## Where to edit

| What | File |
| --- | --- |
| Headlines, section copy, founder note, CTA labels | `src/content.ts` |
| Booking URL | `bookingUrl` in `src/content.ts` |
| Form backend URL | `formEndpoint` in `src/config.ts` |
| Sample diagnostic rows | `src/data/sampleDiagnostic.ts` |
| Colors, type, layout | `src/styles.css` |

On the published Netlify site, the quote-audit form posts to Netlify Forms when `formEndpoint` is empty. Local `npm run dev` still validates in the browser and shows the success state without sending data. Set `bookingUrl` to a real scheduling link before showing the booking button.
