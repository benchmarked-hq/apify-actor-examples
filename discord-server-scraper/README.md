# Discord Server Scraper & New Server Finder

<p><a href="https://apify.com/benchmarked/discord-server-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-discord-server-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-discord-server-scraper-light.png" alt="Discord Server Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Public Discord servers for a keyword, category or tag, with invite link, member and online counts, tags, category, language and created date, from Discord's own Discover directory and from disboard.org, for $0.35 per 1,000 servers ($0.25 on Gold). That is $0.35 vs $3.99 per 1,000 for the most used alternative on the Store, and we charge no start fee.

**Run it on Apify: [benchmarked/discord-server-scraper](https://apify.com/benchmarked/discord-server-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "searchQueries": [
    "minecraft"
  ],
  "source": "both",
  "maxResultsPerInput": 30
}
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~discord-server-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "source": "discord",
  "searchInput": "minecraft",
  "rank": 1,
  "serverId": "302094807046684672",
  "name": "MINECRAFT",
  "description": "The official Minecraft Discord!",
  "inviteUrl": "https://discord.gg/minecraft",
  "vanityCode": "minecraft",
  "memberCount": 4369019,
  "onlineCount": 377630,
  "tags": [
    "minecraft",
    "mc",
    "mcpe"
  ],
  "category": "Gaming",
  "categories": [
    "Gaming"
  ],
  "language": "en-US",
  "createdAt": "2017-04-13T14:56:54Z",
  "verified": true,
  "partnered": false,
  "boosts": 549,
  "bumpedAt": null,
  "rating": null,
  "reviews": null,
  "about": null,
  "socialLinks": [],
  "iconUrl": "https://cdn.discordapp.com/icons/302094807046684672/48ccb5065ff5b507c0419e718bcd7292.png?size=256",
  "listingUrl": "https://discord.com/servers/302094807046684672",
  "bannerUrl": "https://cdn.discordapp.com/banners/302094807046684672/dbdf056b93bfa7a171f567c513ebf065.png?size=1024",
  "splashUrl": "https://cdn.discordapp.com/discovery-splashes/302094807046684672/b508fa8d871dc606c3658e6a5b7293ce.jpg?size=2048",
  "features": [
    "AGE_VERIFICATION_LARGE_GUILD",
    "ANIMATED_BANNER",
    "ANIMATED_ICON"
  ],
  "community": true,
  "joinUrl": "https://discord.gg/minecraft",
  "searchPage": "home",
  "matchedIn": [
    "name",
    "description",
    "tags"
  ],
  "scrapedAt": "2026-12-07T08:15:15Z"
}
```

## Measured

Runs on Apify, 256 MB memory. Discord is read directly; disboard through the Apify datacenter proxy.

| Tested | Input | Inputs answered | Servers | Run time | Time per 100 servers | Cost to you per 1,000 |
|---|---|---|---|---|---|---|
| 3 Dec 2026 | 60 inputs: 25 keywords in 5 languages on both sources, 10 disboard tags, 12 each | 60 / 60 (100%) | 679 | 222 s | 32.5 s | $0.35 |
| 3 Dec 2026 | `{}` (default input: "minecraft" on both sources, 30 each) | 2 / 2 | 60 | 43 s | 72 s (start included) | $0.35 |
| 4 Dec 2026 | `{}` five times in a row (version 0.2) | 10 / 10 | 5 × 60 | 25 to 47 s | 42 to 78 s (start included) | $0.35 |
| 4 Dec 2026 | 5 keywords on both sources, 30 each | 10 / 10 | 300 | 100 s | 33 s | $0.35 |
| 4 Dec 2026 | "anime" + category Gaming, 300 each | 3 / 3 | 650 | 157 s | 24 s | $0.35 |

disboard sometimes blocks a run of proxy IPs: we retry with new IPs (12 tries); in 1 of 16 runs on 4 Dec one disboard input still failed (free error row, the Discord half was saved).

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.35 | none | new (test: 60 of 60 inputs) |
| Most used alternative | $3.99 | $0.09 | 98.3% |
| 2nd most used alternative | $4.00 | $0.00005 | 100.0% |
| 3rd most used alternative | $1.00 | none | 97.8% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price |
|---|---|
| Server returned, Free plan | $0.35 per 1,000 ($0.00035 each) |
| Server returned, Bronze / Silver / Gold | $0.30 / $0.27 / $0.25 per 1,000 |

Not charged: inputs with no servers, error rows, servers your filters skip, servers found twice (by another keyword or on the other source), servers already seen in only-new mode. Filters and the full details for Discord keyword results are included in the server price. No start fee.

Example: 1,000 servers on the Free plan cost $0.35.

## What it can't do

- Discord's keyword search has no further pages: we ask its home page and 5 category pages (72 hits), about 50 unique servers per keyword. disboard goes to 1,200 per keyword (50 pages). For more Discord servers, browse a whole category or add disboard tags.
- No member lists: we list servers, not the people in them. No member names, IDs or messages.
- disboard shows no member count and hides the invite behind a captcha: disboard rows have online count, tags and the listing link, not an invite.
- Only servers listed publicly (Discover or disboard). No private servers.
- disboard lists by last bump (order changes by the minute) and stops at 50 pages. A server on both sites comes back once (from the first source that found it).
- Minimum members drops every server without a member count, so it skips disboard.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/discord-server-scraper](https://apify.com/benchmarked/discord-server-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
