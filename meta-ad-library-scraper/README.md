# Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach

<p><a href="https://apify.com/benchmarked/meta-ad-library-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-meta-ad-library-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-meta-ad-library-scraper-light.png" alt="Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach on Apify: price against the most used alternative" width="920"></picture></a></p>

Facebook and Instagram ads of any advertiser or keyword from the public Meta Ad Library, with ad text, link, button, images, videos, dates and, on request, EU / UK reach by country, age and gender, for marketers and agencies watching competitors: $0.50 per 1,000 ads, against $5.80 for the most used alternative, with no start fee.

[![Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-meta-ad-library.png?signature=UDObb1nepMnZXQ7tw8PO&v=2)](https://github.com/benchmarked-hq/scrapeoff)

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
  "adArchiveId": "4544698312525432",
  "adLibraryUrl": "https://www.facebook.com/ads/library/?id=4544698312525432",
  "pageId": "9465008123",
  "pageName": "Amazon.com",
  "pageProfileUrl": "<hidden in this sample>",
  "pageProfilePictureUrl": "<hidden in this sample>",
  "pageLikeCount": 29667343,
  "pageCategories": [
    "Retail company"
  ],
  "isActive": true,
  "startDate": "2026-12-05",
  "endDate": "2026-12-10",
  "daysRunning": 6,
  "publisherPlatforms": [
    "facebook",
    "instagram",
    "threads"
  ],
  "displayFormat": "DPA",
  "body": "Shop women's shoes for everyday wear.",
  "title": "Brooks Women's Glycerin Running Shoe",
  "linkDescription": null,
  "caption": "amazon.com",
  "linkUrl": "https://www.amazon.com/?tag=igcmaplco-us-20&ascsubtag=pig-CMAPCONS-1-9-rzzb3gm4ntdadlpo&mcid=28db69b41e453c7dada173aef6d2eea4&cobena=true",
  "ctaText": "Shop now",
  "ctaType": "SHOP_NOW",
  "imageUrls": [
    "https://scontent-ssn1-1.xx.fbcdn.net/v/t39.35426-6/927398449_1129636733214614_6208313555487828912_n.jpg?_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=_y0vWxPos1gQ7kNvwFPIcR-&_nc_oc=AdqKBs8U5sx1Ozq4SYusz-lIlPmRwppBzV64…",
    "https://scontent-ssn1-1.xx.fbcdn.net/v/t39.35426-6/925407197_1504717771592216_7726073871320206613_n.jpg?_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=DZKdP_xWQswQ7kNvwGDtuyw&_nc_oc=AdokOzwCKsY_uJAadI_LdvkkWPsvqLST7DY4…",
    "https://scontent-ssn1-1.xx.fbcdn.net/v/t39.35426-6/925453719_2122583781795061_2704182621572883964_n.jpg?_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=YJHGuJ5uXvkQ7kNvwEJTJ9E&_nc_oc=AdoFyvbtF3bc_aLogR59pggIj-nLTSY5d3om…"
  ],
  "videoUrls": [],
  "videoPreviewImageUrls": [],
  "cards": [
    {
      "title": "Brooks Women's Glycerin Running Shoe",
      "body": "Shop women's shoes for everyday wear.",
      "linkUrl": "https://www.amazon.com/dp/B0F5NBD6JB?smal=en_US&ref_=pfb_spv01_30458241419f5bf06f84f3691a2f200c",
      "ctaText": "Shop Now",
      "imageUrl": "https://scontent-ssn1-1.xx.fbcdn.net/v/t39.35426-6/927398449_1129636733214614_6208313555487828912_n.jpg?_nc_cat=107&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=_y0vWxPos1gQ7kNvwFPIcR-&_nc_oc=AdqKBs8U5sx1Ozq4SYusz-lIlPmRwppBzV64…",
      "videoUrl": null
    },
    {
      "title": "VEPOSE Leather Ankle Booties",
      "body": "Shop women's shoes for everyday wear.",
      "linkUrl": "https://www.amazon.com/dp/B09KPCHM7R?smal=en_US&ref_=pfb_spv01_2a4ce77bb4ebc71675340d0c4f92ae5d",
      "ctaText": "Shop Now",
      "imageUrl": "https://scontent-ssn1-1.xx.fbcdn.net/v/t39.35426-6/925407197_1504717771592216_7726073871320206613_n.jpg?_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=DZKdP_xWQswQ7kNvwGDtuyw&_nc_oc=AdokOzwCKsY_uJAadI_LdvkkWPsvqLST7DY4…",
      "videoUrl": null
    },
    {
      "title": "Haifago Womens Platform Sandals",
      "body": "Shop women's shoes for everyday wear.",
      "linkUrl": "https://www.amazon.com/dp/B0D3GY1KW3?smal=en_US&ref_=pfb_spv01_41f5abfa86d785977c8a03a23d30b8a0&cobsel=true&psc=1",
      "ctaText": "Shop Now",
      "imageUrl": "https://scontent-ssn1-1.xx.fbcdn.net/v/t39.35426-6/925453719_2122583781795061_2704182621572883964_n.jpg?_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=c53f8f&_nc_ohc=YJHGuJ5uXvkQ7kNvwEJTJ9E&_nc_oc=AdoFyvbtF3bc_aLogR59pggIj-nLTSY5d3om…",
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
  "scrapedAt": "2026-12-11T05:49:26+00:00"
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
- **Exact page names every time.** A name or page URL is matched to the page whose ads appear under that name in the library; a brand with several country pages may match one of them. Use the page ID or an Ad Library URL to be exact.
- **Newest first across everything.** Newest first sorts the ads collected for each search. When an advertiser has more ads than your max, the library decides which ones come first; raise the max to cover them all.
- **Very large runs from one IP.** In our test Meta started answering every search with 0 ads after about 1,400 quick requests from one IP, for at least 35 minutes. The actor stops with a clear error when that happens (never a silent 0); a proxy lets it switch IP.
- **Format changes.** Meta can rename its internal queries; searches would then fail with an error until we update.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/meta-ad-library-scraper](https://apify.com/benchmarked/meta-ad-library-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
