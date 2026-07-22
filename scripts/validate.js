#!/usr/bin/env node
// Validates every data file against the schema in SCHEMA.md.
import fs from 'fs';
import path from 'path';

const DATA_DIR = new URL('../data/', import.meta.url).pathname;
const REQUIRED = ['id', 'name', 'category', 'subcategory', 'importance', 'start_date', 'recurrence', 'status'];
const STATUSES = ['confirmed', 'listed', 'needs-verification'];
const IMPORTANCE = ['flagship', 'major', 'regional'];
let errors = 0;
const seen = new Set();

for (const file of fs.readdirSync(DATA_DIR).filter((f) => f.endsWith('.json'))) {
  const events = JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8'));
  for (const e of events) {
    const where = `${file} → ${e.id || e.name || '?'}`;
    for (const k of REQUIRED) if (!e[k]) { console.error(`MISSING ${k}: ${where}`); errors++; }
    if (!e.source?.url || !/^https?:\/\//.test(e.source.url)) { console.error(`BAD source.url: ${where}`); errors++; }
    if (!e.source?.retrieved_at) { console.error(`MISSING source.retrieved_at: ${where}`); errors++; }
    if (!e.location?.country) { console.error(`MISSING location.country: ${where}`); errors++; }
    if (e.start_date && !/^\d{4}-\d{2}-\d{2}$/.test(e.start_date)) { console.error(`BAD start_date: ${where}`); errors++; }
    if (e.end_date && e.end_date < e.start_date) { console.error(`end_date before start_date: ${where}`); errors++; }
    if (!STATUSES.includes(e.status)) { console.error(`BAD status "${e.status}": ${where}`); errors++; }
    if (!IMPORTANCE.includes(e.importance)) { console.error(`BAD importance: ${where}`); errors++; }
    if (seen.has(e.id)) { console.error(`DUPLICATE id: ${where}`); errors++; }
    seen.add(e.id);
  }
  console.log(`${file}: ${events.length} events`);
}
if (errors) { console.error(`\n${errors} error(s)`); process.exit(1); }
console.log('\nAll valid.');
