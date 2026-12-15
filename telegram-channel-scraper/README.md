# Telegram Channel Scraper & New Post Monitor

<p><a href="https://apify.com/benchmarked/telegram-channel-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-telegram-channel-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-telegram-channel-scraper-light.png" alt="Telegram Channel Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Posts from any public Telegram channel (text, date, views, reactions, media URLs, link previews, forwards, replies) plus the exact subscriber count, for analysts, media monitors and researchers: $0.50 per 1,000 posts, against $0.87 for the most used alternative, with no start fee, no login and no API keys.

[![Telegram Channel Scraper & New Post Monitor: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-telegram.png?signature=1sJ66vNJtJYbsMKyUIs5M&v=3)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/telegram-channel-scraper](https://apify.com/benchmarked/telegram-channel-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~telegram-channel-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "type": "channel",
  "channel": "telegram",
  "url": "https://t.me/telegram",
  "title": "Telegram News",
  "description": "The official Telegram on Telegram. Much recursion. Very Telegram. Wow.",
  "subscribers": 8949363,
  "photos": 16,
  "videos": 228,
  "files": null,
  "links": 378,
  "verified": true,
  "photo": "https://cdn1.telesco.pe/file/PAvmD75MALQ4Hmn0E3SxSu8fHQN0UJqPojyjqPzLte_Dx9tj7uxXy6yMTJSTVw91EIkpAfwZy7HpKSdhSMUmBBYQy30Fa8eUyT8ZXp_JuCz0v0ktwUp3rMRL8Vd1xmXUnESJoZDdIieTYJBCOG9mAh4d8UMks7URexWyBYr58veEli8HX-5pmeCSev_kjk5EtAHnVpWbXM6pfLxpfo7…",
  "avatarUrl": "<hidden in this sample>",
  "isScam": false,
  "isFake": false,
  "latestPostId": 460,
  "latestPostDate": "2026-08-26T19:12:34+00:00",
  "input": "telegram",
  "scrapedAt": "2026-12-15T19:14:44+00:00"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 | none | new (test: 14 of 15 runs) |
| Most used alternative | $0.87 | $0.005 | 99.6% |
| 2nd most used alternative | $5.00 | $0.0001 | 99.9% |
| 3rd most used alternative | $0.75 | $0.01 | 99.4% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Post | $0.50 | One post returned |
| Channel info | $0.50 | One row per channel that returned at least one post; turn off with `includeChannelInfo: false` |

Bronze, Silver and Gold plans pay less: on Gold both events are $0.35 per 1,000.

Free: error rows when the run also returns data (private invite links, groups, users, channels that do not exist or hide their web preview), posts removed by the date or keyword filters, posts already seen in only-new mode, and the run start. A run that finds nothing at all because of the input (only wrong channels, nothing new, nothing matching your filters) returns one summary row with the reason, charged as one post ($0.0005). A run blocked on our side costs $0.

Worked example: 1,000 posts from 10 channels = $0.50 + 10 channel rows ($0.005) = $0.505.

## What it can't do

- Only **public channels** with the web preview turned on. Groups, private channels and invite links (`t.me/+...`) return an error row (free when the run also returns data).
- No comments, no member lists, no search across all of Telegram.
- Views and reaction counts above 1,000 come rounded ("11.6K"), as Telegram's web page shows them; no exact view count exists there.
- The source of a forward is usually hidden by the web page: `forwardedFromName` was filled for 29 of 40 forwards, `forwardedFromUrl` for 19.
- A few channels are hidden from the web in some countries; Telegram shows them as "not found". Some names are a second username of a channel (6 of 100 in our grade test): `channelUsername` on the rows shows the name Telegram links the posts under.
- Some posts show "Please open Telegram to view this post" on the web; the row still has the date, views and any text.
- Media URLs are temporary Telegram CDN links: download soon.
- Pages of one channel are read in sequence (about 0.6 s per 20 posts). Rare keywords mean reading many pages: 4 keywords on 4 channels checked about 21,000 posts in 697 s to find 200 (skipped posts are free).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/telegram-channel-scraper](https://apify.com/benchmarked/telegram-channel-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
