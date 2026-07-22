# publishing-events

An open, structured dataset of the publishing world's calendar: book
festivals, book fairs, writers' conferences — with dates, locations, and
organizer sources. Built because no machine-readable dataset of these
events existed anywhere.

Maintained as the event backbone of [Bookcast](https://author42.com), and
free for anyone to use.

## Data

- `data/publishing-festivals-2026.json` — book festivals and writers'
  conferences with 2026 dates (US + international).

Every record carries a `source.url` (the organizer's own page) and a
`status`:

| status | meaning |
|---|---|
| `confirmed` | date verified against the organizer's page by a maintainer |
| `listed` | collected with an organizer URL; verification pending |
| `needs-verification` | the source URL is stale or non-organizer — do not rely on the date |

## Record shape

See [SCHEMA.md](SCHEMA.md). Validate with `node scripts/validate.js`.

## Contributing

PRs welcome — one rule is non-negotiable: **every entry must cite the
organizer's own URL with the date on it.** See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Data: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Code: MIT.
