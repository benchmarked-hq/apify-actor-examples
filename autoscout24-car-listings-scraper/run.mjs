// Runs the actor with input.json and prints the result rows.
// npm install apify-client ; export APIFY_TOKEN=...   (Apify Console > Settings > API & Integrations)
import { readFileSync } from 'node:fs';
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = JSON.parse(readFileSync(new URL('./input.json', import.meta.url), 'utf8'));

const run = await client.actor('benchmarked/autoscout24-car-listings-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(JSON.stringify(items, null, 2));
