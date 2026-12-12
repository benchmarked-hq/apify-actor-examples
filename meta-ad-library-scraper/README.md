# Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach

<p><a href="https://apify.com/benchmarked/meta-ad-library-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-meta-ad-library-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-meta-ad-library-scraper-light.png" alt="Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach on Apify: price against the most used alternative" width="920"></picture></a></p>

Facebook and Instagram ads of any advertiser or keyword from the public Meta Ad Library, with ad text, link, button, images, videos, dates and, on request, EU / UK reach by country, age and gender, for marketers and agencies watching competitors: $0.50 per 1,000 ads, against $5.80 for the most used alternative, with no start fee.

[![Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-meta-ad-library.png?signature=UDObb1nepMnZXQ7tw8PO&v=3)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/meta-ad-library-scraper](https://apify.com/benchmarked/meta-ad-library-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~meta-ad-library-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "adArchiveId": "2650708338728013",
  "adLibraryUrl": "https://www.facebook.com/ads/library/?id=2650708338728013",
  "pageId": "101886952638461",
  "pageName": "Temu",
  "pageProfileUrl": "<hidden in this sample>",
  "pageProfilePictureUrl": "<hidden in this sample>",
  "pageLikeCount": 12894393,
  "pageCategories": [
    "Shopping"
  ],
  "isActive": true,
  "startDate": "2026-12-03",
  "endDate": "2026-12-11",
  "daysRunning": 9,
  "publisherPlatforms": [
    "facebook",
    "instagram",
    "threads"
  ],
  "displayFormat": "DPA",
  "body": "🎉 Temu welcomes your return! Click now and join the event on the Temu app！Enjoy Unbelievable DISCOUNTS! 💕",
  "title": "Women's Non-slip Glossy Platform Loafers With Metal Horsebit Accent - Slip-on Round Toe Casual Shoes Suitable For & Semi-formal Wear, - (shiny Loafers), Women Shoes",
  "linkDescription": "🚚 Local warehouse",
  "caption": "temu.com",
  "linkUrl": "https://www.temu.com/moon_subject/un3.html?subj=dpa-un&_bg_fs=1&_p_jump_id=558&_x_vst_scene=adg&goods_id=605555305368219&sku_id=100719399038780&adg_ctx=a-6d90f4b0&_p_rfs=1&_x_ads_channel=facebook&_x_ads_creative_id={{ad.id}}&_x_ads_id={{ads…",
  "ctaText": "Shop now",
  "ctaType": "SHOP_NOW",
  "imageUrls": [
    "https://scontent.ffcm1-1.fna.fbcdn.net/v/t39.35426-6/669022029_1474983030735666_7549251849655903685_n.jpg?_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=8iUjICfa1PIQ7kNvwFU_IKq&_nc_oc=AdqDeGNymiDXBWwmvakkaDDlCGSpeWZgDv…",
    "https://scontent.ffcm1-1.fna.fbcdn.net/v/t39.35426-6/670629732_1958791811402627_4014217229662750777_n.jpg?_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=wjHMcIbE4IwQ7kNvwGoM7bc&_nc_oc=AdocSyWJY23ukrLyc7s-FCGHqgw7JRUxx7…",
    "https://scontent.ffcm1-1.fna.fbcdn.net/v/t39.35426-6/669534883_1478057263848515_7046615028420626039_n.jpg?_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=m-4CvwXZFuIQ7kNvwH4wmDz&_nc_oc=Adp0T5WwgPE1viVjLLG6qUk1jotjjGKyIj…"
  ],
  "videoUrls": [],
  "videoPreviewImageUrls": [],
  "cards": [
    {
      "title": "Women's Non-slip Glossy Platform Loafers With Metal Horsebit Accent - Slip-on Round Toe Casual Shoes Suitable For & Semi-formal Wear, - (shiny Loafers), Women Shoes",
      "body": "🎉 Temu welcomes your return! Click now and join the event on the Temu app！Enjoy Unbelievable DISCOUNTS! 💕",
      "linkUrl": "https://www.temu.com/moon_subject/un3.html?subj=dpa-un&_bg_fs=1&_p_jump_id=558&_x_vst_scene=adg&goods_id=605555305368219&sku_id=100719399038780&adg_ctx=a-6d90f4b0&_p_rfs=1&_x_ads_channel=facebook&_x_ads_creative_id={{ad.id}}&_x_ads_id={{ads…",
      "ctaText": "Shop Now",
      "imageUrl": "https://scontent.ffcm1-1.fna.fbcdn.net/v/t39.35426-6/669022029_1474983030735666_7549251849655903685_n.jpg?_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=8iUjICfa1PIQ7kNvwFU_IKq&_nc_oc=AdqDeGNymiDXBWwmvakkaDDlCGSpeWZgDv…",
      "videoUrl": null
    },
    {
      "title": "Men's Golf Shirt, Golf Jersey, Golf, Men's Golf Long Sleeved Shirt, Suitable For Golf Sports, Golf Themed , Or Daily Casual Wear For Golf Enthusiasts, With Functionality And Theme Recognition.",
      "body": "🎉 Temu welcomes your return! Click now and join the event on the Temu app！Enjoy Unbelievable DISCOUNTS! 💕",
      "linkUrl": "https://www.temu.com/moon_subject/un3.html?subj=dpa-un&_bg_fs=1&_p_jump_id=558&_x_vst_scene=adg&goods_id=601105513713226&sku_id=100641284353621&adg_ctx=a-3a0a863a&_p_rfs=1&_x_ads_channel=facebook&_x_ads_creative_id={{ad.id}}&_x_ads_id={{ads…",
      "ctaText": "Shop Now",
      "imageUrl": "https://scontent.ffcm1-1.fna.fbcdn.net/v/t39.35426-6/670629732_1958791811402627_4014217229662750777_n.jpg?_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=wjHMcIbE4IwQ7kNvwGoM7bc&_nc_oc=AdocSyWJY23ukrLyc7s-FCGHqgw7JRUxx7…",
      "videoUrl": null
    },
    {
      "title": "Women's Gradient Blue-purple Peony Print Maxi Dress - Short Sleeve Crew Neck -line Dress With Full, Fitted Bodice & Hem, Machine Washable Suitable For Daily , Dates, Spring/summer Outfits",
      "body": "🎉 Temu welcomes your return! Click now and join the event on the Temu app！Enjoy Unbelievable DISCOUNTS! 💕",
      "linkUrl": "https://www.temu.com/moon_subject/un3.html?subj=dpa-un&_bg_fs=1&_p_jump_id=558&_x_vst_scene=adg&goods_id=605538997870032&sku_id=100129243692801&adg_ctx=a-7789f652&_p_rfs=1&_x_ads_channel=facebook&_x_ads_creative_id={{ad.id}}&_x_ads_id={{ads…",
      "ctaText": "Shop Now",
      "imageUrl": "https://scontent.ffcm1-1.fna.fbcdn.net/v/t39.35426-6/669534883_1478057263848515_7046615028420626039_n.jpg?_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=m-4CvwXZFuIQ7kNvwH4wmDz&_nc_oc=Adp0T5WwgPE1viVjLLG6qUk1jotjjGKyIj…",
      "videoUrl": null
    }
  ],
  "variantCount": 1,
  "collationId": null,
  "containsAiMedia": false,
  "byline": null,
  "spend": null,
  "currency": null,
  "impressionsText": null,
  "reachEstimate": null,
  "targetedOrReachedCountries": [],
  "query": "running shoes",
  "queryType": "keyword",
  "country": "US",
  "scrapedAt": "2026-12-12T05:49:57+00:00"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 | $0 | new (tests: 2 of 2 graded runs) |
| Most used alternative | $5.80 | $0 | 98.8% |
| 2nd most used alternative | $0.75 | $0.00005 | 99.8% |
| 3rd most used alternative | $0.50 | $0.005 | not shown |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Ad | $0.50 | Each ad saved |
| EU / UK reach | +$0.50 | Only for ads where the library shows EU / UK reach (`includeEuDetails` on) |

Free: the run start, failed searches, pages not found, searches with 0 ads, ads outside your start-date range, ads without EU data.

Example: 1,000 ads = $0.50. 1,000 ads shown in the EU, with reach = $1.00.

At your max charge the run stops exactly there: the EU / UK reach fee is only charged for ads that were really saved.

## What it can't do

- **Spend and impressions of normal ads.** Meta publishes them only for political and social-issue ads.
- **EU reach outside the EU and UK.** Ads shown only in other countries have no reach data (not charged).
- **Exact page names every time.** A name or page URL is matched through the Ad Library's own page search to the verified page that carries the name; a brand with several country pages may match one of them, and a brand whose page is called something else (WW is "WeightWatchers" on Facebook) is not found by the old name. Use the page ID or an Ad Library URL to be exact.
- **Newest first across everything.** Newest first sorts the ads collected for each search. When an advertiser has more ads than your max, the library decides which ones come first; raise the max to cover them all.
- **Very large runs from one IP.** In our test Meta started answering every search with 0 ads after about 1,400 quick requests from one IP, for at least 35 minutes. The actor stops with a clear error when that happens (never a silent 0); a proxy lets it switch IP.
- **Format changes.** Meta can rename its internal queries; searches would then fail with an error until we update.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/meta-ad-library-scraper](https://apify.com/benchmarked/meta-ad-library-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
