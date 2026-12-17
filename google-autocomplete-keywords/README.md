# Google Autocomplete Keyword Scraper + YouTube, Amazon, Bing

<p><a href="https://apify.com/benchmarked/google-autocomplete-keywords"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-autocomplete-keywords-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-autocomplete-keywords-light.png" alt="Google Autocomplete Keyword Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Keyword ideas from Google autocomplete, plus YouTube, Amazon and Bing suggestions, with a-z and question expansions, for SEO writers, marketers and sellers: $0.10 per 1,000 unique keywords, against $0.90 for the most used alternative, priced per keyword (not per query) with no start fee.

[![Google Autocomplete Keyword Scraper + YouTube, Amazon, Bing: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-google-autocomplete.png?signature=1eZZBi99S9OhFTwCQPS7O&v=5)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/google-autocomplete-keywords](https://apify.com/benchmarked/google-autocomplete-keywords)**

## Quick start

Input ([`input.json`](input.json)):

```json
{}
```

Get your API token from Apify Console > Settings > API & Integrations, then:

```bash
export APIFY_TOKEN=<YOUR_API_TOKEN>
./run.sh                                   # curl
pip install apify-client && python run.py  # Python
npm install apify-client && node run.mjs   # JavaScript
```

Files: [`run.sh`](run.sh) · [`run.py`](run.py) · [`run.mjs`](run.mjs) · [`n8n-workflow.json`](n8n-workflow.json)

### In n8n, Make or Zapier

- **n8n:** Workflows > Import from file > [`n8n-workflow.json`](n8n-workflow.json). Open the "Run on Apify" node, create a "Header Auth" credential with name `Authorization` and value `Bearer <YOUR_API_TOKEN>`, then run it. Each result row comes out as one n8n item; change the input in the node's JSON body.
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-autocomplete-keywords/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "keyword": "coffee maker with grinder",
  "seed": "coffee maker",
  "source": "google",
  "query": "coffee maker",
  "expansionType": "seed",
  "expansion": "",
  "position": 1,
  "relevance": 601,
  "wordCount": 4,
  "language": "en",
  "country": "us",
  "scrapedAt": "2026-12-17T16:09:37+00:00",
  "modifierType": "plain",
  "modifier": "",
  "parentKeyword": "coffee maker",
  "depth": 0,
  "isQuestion": false
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.10 | none | new (test: 94.8% of seed-source pairs) |
| Most used alternative | $0.90 | $0.00475 | 99.1% |
| 2nd most used alternative | n/a (charges per call) | $0.00005 | 98.6% |
| 3rd most used alternative | $0.50 | $0.005 | 98.7% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone. Alternatives count different units (keyword expanded, call, suggestion).

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Keyword idea | $0.10 per 1,000 ($0.0001 each) | One unique keyword returned for one source |

Bronze, Silver and Gold plans pay less: Gold is $0.07 per 1,000. Free: duplicates, rows removed by the filters (`mustContainSeed`, `excludeWords`) and error rows for seeds with no suggestions when the run also returns data. A run that finds nothing at all because of the input returns one summary row with the reason, charged as one keyword ($0.0001). A run blocked on our side costs $0. There is no start fee. All sources and expansions cost the same per keyword.

Example: 1,000 keywords = $0.10 on the Free plan, $0.07 on Gold. A full expansion of one seed gives roughly 300-650 unique keywords per source, so about $0.03-0.065 per seed per source.

## What it can't do

- No search volume, CPC or difficulty.
- Each source answers with at most a few suggestions per query: Google 15, Bing up to 25, YouTube 10, Amazon 10.
- Amazon suggests only shopping words: "how to learn python" gave 2 Amazon keywords against 509 from Google.
- Amazon stores: us, ca, mx, br, gb, de, fr, it, es, nl, in, jp, au. Other countries use amazon.com.
- Nonsense seeds return an empty error row on Amazon and Bing. Google often still completes them with something loosely related.
- Very large runs (thousands of seeds) take minutes to hours, because Google limits frequent searches.
- `isQuestion` knows question words in English and a few big European languages only; `depth` is 0 or 1 (no recursive expansion).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-autocomplete-keywords](https://apify.com/benchmarked/google-autocomplete-keywords) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
