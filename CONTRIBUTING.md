# Contributing

1. **Organizer URL or it doesn't ship.** Every entry's `source.url` must be
   the event organizer's own page showing the date. Aggregators, news
   stories, and social posts don't qualify (use them to *find* events, then
   cite the organizer).
2. Run `node scripts/validate.js` before opening a PR — CI runs the same check.
3. New entries start at `status: "listed"`. Maintainers flip to `confirmed`
   after checking the organizer page.
4. One event per record; recurring events get one record per edition year.
