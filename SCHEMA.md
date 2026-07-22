# Record schema

```json
{
  "id": "miami-book-fair",
  "name": "Miami Book Fair",
  "category": "publishing",
  "subcategory": "book-festival | writers-conference | book-fair | rights-fair | library-conference",
  "importance": "flagship | major | regional",
  "start_date": "2026-11-15",
  "end_date": "2026-11-22",
  "recurrence": "annual | one-off",
  "location": { "country": "US", "city": "Miami" },
  "audiences": ["readers", "authors", "publishers", "agents", "booksellers"],
  "source": {
    "url": "https://miamibookfair.com/",
    "authority": "organizer",
    "retrieved_at": "2026-07-21"
  },
  "status": "confirmed | listed | needs-verification"
}
```

Required: `id`, `name`, `category`, `subcategory`, `importance`,
`start_date`, `recurrence`, `location.country`, `source.url`,
`source.retrieved_at`, `status`. Dates are ISO `YYYY-MM-DD`.
`location.city` is optional but encouraged.
