#!/usr/bin/env bash
# Runs the actor with input.json and prints the results as JSON.
# Needs your Apify API token:  export APIFY_TOKEN=...   (Apify Console > Settings > API & Integrations)
cd "$(dirname "$0")"
curl -s -X POST "https://api.apify.com/v2/acts/benchmarked~autoscout24-car-listings-scraper/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @input.json
