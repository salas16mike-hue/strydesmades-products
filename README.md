# Strydesmade

Landing page for [strydesmade.com](https://strydesmade.com).

GitHub Actions builds this site and deploys it to GitHub Pages when `main` changes.

`netlify.toml` sets the Netlify build to `npm run build` and publishes `dist`.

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

Until `formEndpoint` is set, the quote-audit form validates in the browser and shows the success state without sending data.
