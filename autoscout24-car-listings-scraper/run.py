"""Runs the actor with input.json and prints each result row.
pip install apify-client ; export APIFY_TOKEN=...   (Apify Console > Settings > API & Integrations)"""
import json
import os
from pathlib import Path

from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = json.loads((Path(__file__).parent / "input.json").read_text())

run = client.actor("benchmarked/autoscout24-car-listings-scraper").call(run_input=run_input)
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(json.dumps(item, ensure_ascii=False))
