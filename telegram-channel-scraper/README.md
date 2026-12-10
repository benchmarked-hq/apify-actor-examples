# Telegram Channel Scraper & New Post Monitor

<p><a href="https://apify.com/benchmarked/telegram-channel-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-telegram-channel-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-telegram-channel-scraper-light.png" alt="Telegram Channel Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Posts from any public Telegram channel (text, date, views, reactions, media URLs, link previews, forwards, replies) plus the exact subscriber count, for analysts, media monitors and researchers: $0.50 per 1,000 posts, against $0.87 for the most used alternative, with no start fee, no login and no API keys.

[![Telegram Channel Scraper & New Post Monitor: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-telegram.png?signature=1sJ66vNJtJYbsMKyUIs5M&v=2)](https://github.com/benchmarked-hq/scrapeoff)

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
  "type": "post",
  "postId": 584,
  "channel": "durov",
  "url": "https://t.me/durov/584",
  "date": "2026-12-09T19:30:05+00:00",
  "dateUnix": 1796844605,
  "isEdited": true,
  "text": "AI lets you build an app in minutes.\nBut Apple can still take months to approve it.\nThat review process won't survive the AI age.\n\nOn Telegram, you can launch and update Mini Apps instantly.\nUsers don't need to sign up. Monetization and vir…",
  "textHtml": "AI lets you build an app in minutes.<br>But Apple can still take months to approve it.<br>That review process won't survive the AI age.<br><br>On Telegram, you can launch and update Mini Apps instantly.<br>Users don't need to sign up. Monet…",
  "mentions": [],
  "views": 658000,
  "viewsText": "658K",
  "author": "<hidden in this sample>",
  "mediaType": "photo",
  "media": [
    {
      "type": "photo",
      "url": "https://cdn4.telesco.pe/file/fDcWzFsk67nvdUAMxIdWnAPbF3mROpDfIJDzyqB09_83RuCWbcANqM7ch0iD-KLmGpfUByeg0yxrU_WzGV3i2rFh3oiAuAp-E-S3bRrJ5NP6iGp8KAdR8ANlfmn8ZZax3doIdjTovtCHWgf8kBGBLxJslsX7Waz5eQBSOqjzaK6ms-TNutYSly5BdmjqvQqyUS84LHA2XDdrLuF3e9w…",
      "postUrl": "https://t.me/durov/584"
    }
  ],
  "links": [],
  "hashtags": [],
  "linkPreview": null,
  "forwardedFrom": null,
  "replyTo": null,
  "poll": null,
  "location": null,
  "reactions": [
    {
      "emoji": "star",
      "count": 8280
    },
    {
      "emoji": "custom:5334575279731909928",
      "count": 16400
    },
    {
      "emoji": "custom:5399847211989246390",
      "count": 6670
    }
  ],
  "reactionsTotal": 36260,
  "reactionsByEmoji": {
    "star": 8280,
    "custom:5334575279731909928": 16400,
    "custom:5399847211989246390": 6670,
    "custom:5373223594484587136": 4910
  },
  "mediaTypes": [
    "photo"
  ],
  "photoUrls": [
    "https://cdn4.telesco.pe/file/fDcWzFsk67nvdUAMxIdWnAPbF3mROpDfIJDzyqB09_83RuCWbcANqM7ch0iD-KLmGpfUByeg0yxrU_WzGV3i2rFh3oiAuAp-E-S3bRrJ5NP6iGp8KAdR8ANlfmn8ZZax3doIdjTovtCHWgf8kBGBLxJslsX7Waz5eQBSOqjzaK6ms-TNutYSly5BdmjqvQqyUS84LHA2XDdrLuF3e9w…"
  ],
  "videoUrl": null,
  "videoDurationSeconds": null,
  "videoThumbnail": null,
  "documentName": null,
  "documentSize": null,
  "pollQuestion": null,
  "pollOptions": null,
  "pollVoters": null,
  "linkPreviewUrl": null,
  "linkPreviewSite": null,
  "linkPreviewTitle": null,
  "linkPreviewDescription": null,
  "linkPreviewImage": null,
  "isForwarded": false,
  "forwardedFromName": null,
  "forwardedFromUrl": null,
  "replyToPostId": null,
  "groupedId": null,
  "albumPostIds": null,
  "channelTitle": "Pavel Durov",
  "scrapedAt": "2026-12-10T18:42:03+00:00"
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

Free: error rows (private invite links, groups, users, channels that do not exist or hide their web preview), posts removed by the date or keyword filters, posts already seen in only-new mode, and the run start. A run where every channel fails costs $0 (tested: 5 failing inputs, 0 charged rows).

Worked example: 1,000 posts from 10 channels = $0.50 + 10 channel rows ($0.005) = $0.505.

## What it can't do

- Only **public channels** with the web preview turned on. Groups, private channels and invite links (`t.me/+...`) return a free error row.
- No comments, no member lists, no search across all of Telegram.
- Views and reaction counts above 1,000 come rounded ("11.6K"), as Telegram's web page shows them; no exact view count exists there.
- The source of a forward is usually hidden by the web page: `forwardedFromName` was filled for 29 of 40 forwards, `forwardedFromUrl` for 19.
- A few channels are hidden from the web in some countries; Telegram shows them as "not found". Some names open a different channel than you expect (6 of 100 in our grade test): check `channel` on the rows.
- Some posts show "Please open Telegram to view this post" on the web; the row still has the date, views and any text.
- Media URLs are temporary Telegram CDN links: download soon.
- Pages of one channel are read in sequence (about 0.6 s per 20 posts). Rare keywords mean reading many pages: 4 keywords on 4 channels checked about 21,000 posts in 697 s to find 200 (skipped posts are free).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/telegram-channel-scraper](https://apify.com/benchmarked/telegram-channel-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
