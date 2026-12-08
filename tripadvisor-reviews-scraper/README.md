# Tripadvisor Reviews Scraper & New Review Monitor

<p><a href="https://apify.com/benchmarked/tripadvisor-reviews-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-tripadvisor-reviews-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-tripadvisor-reviews-scraper-light.png" alt="Tripadvisor Reviews Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Tripadvisor reviews for hotels, restaurants and attractions, by place URL or by name + city, for 0.49 $ per 1,000 reviews on the Free plan: 90% under the most used alternative on the Store (5.00 $), with 44 fields per review, an optional 39-field place row and an only-new mode.

**Run it on Apify: [benchmarked/tripadvisor-reviews-scraper](https://apify.com/benchmarked/tripadvisor-reviews-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "startUrls": [
    {
      "url": "https://www.tripadvisor.com/Hotel_Review-g60763-d93450-Reviews-Hyatt_Grand_Central_New_York-New_York_City_New_York.html"
    }
  ],
  "maxReviewsPerPlace": 20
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~tripadvisor-reviews-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "type": "place",
  "placeId": 93450,
  "placeType": "hotel",
  "name": "Hyatt Grand Central New York",
  "url": "https://www.tripadvisor.com/Hotel_Review-g60763-d93450-Reviews-Hyatt_Grand_Central_New_York-New_York_City_New_York.html",
  "rating": 3.5,
  "reviewCount": 15093,
  "reviewsInLanguage": 12854,
  "ranking": "#418 of 530 hotels in New York City",
  "rankingPosition": 418,
  "rankingTotal": 530,
  "address": "109 East 42nd Street Grand Central Terminal, New York City, NY 10017-8500",
  "city": "New York City",
  "country": "US",
  "priceLevel": "$$",
  "phone": "<hidden in this sample>",
  "latitude": 40.752064,
  "longitude": -73.9763,
  "website": "https://www.hyatt.com/hyatt-hotels/en-US/nycgh-hyatt-grand-central-new-york",
  "street": "109 East 42nd Street Grand Central Terminal",
  "postalCode": "10017-8500",
  "region": "New York",
  "email": null,
  "ratingHistogram": {
    "1": 1683,
    "2": 1717,
    "3": 2961,
    "4": 4340,
    "5": 4392
  },
  "subRatings": {
    "activities_and_gym": 3.4,
    "cleanliness": 3.8,
    "dining": 3.4,
    "location": 4.6,
    "pool": 3.1,
    "room": 3.6,
    "service": 3.7,
    "sleep": 3.9,
    "value": 3.4
  },
  "photoCount": 4099,
  "description": "Located in the heart of midtown Manhattan, elevate your stay at Hyatt Grand Central New York, the only hotel connected to the majesty and advantages of Grand Central Terminal. Our 42nd Street location places you within walking distance to t…",
  "cuisines": null,
  "diets": null,
  "mealTypes": null,
  "features": null,
  "amenities": [
    "Valet parking",
    "Free High Speed Internet (WiFi)",
    "Fitness Center with Gym / Workout Room"
  ],
  "hotelClass": 3,
  "priceMin": 223,
  "priceMax": 789,
  "priceCurrency": "$",
  "neighborhoods": [
    "Manhattan",
    "Midtown East"
  ],
  "matchedPlaceName": "Hyatt Grand Central New York",
  "matchedPlaceUrl": "https://www.tripadvisor.com/Hotel_Review-g60763-d93450-Reviews-Hyatt_Grand_Central_New_York-New_York_City_New_York.html"
}
```

## Measured

| Date | Inputs | Success | Results | Run time | Time per 100 |
|---|---|---|---|---|---|
| 4 Dec 2026 | 1 hotel (Hyatt Grand Central), max 2,000 | 2,000 / 2,000 unique, newest first | 2,000 reviews | 352 s | 17.6 s |
| 4 Dec 2026 | 1 restaurant + 1 attraction, max 300 each | 600 / 600 unique | 600 reviews | 147 s | 24.5 s |
| 4 Dec 2026 | 3 places, reviews of the last 60 days | 0 rows older than the date | 112 reviews, 21 page loads | 10 s | - |
| 3 Dec 2026 | 9 URLs (5 wrong) + 40 name searches | 4 / 4 good URLs, 5 / 5 wrong URLs gave free error rows | 469 reviews + 43 place rows | 184 s | ~39 s (searches included) |
| 4 Dec 2026 | Default input `{}`, 5 runs in a row | 5 / 5 | 20 reviews + 1 place row each | 4-25 s | - |

Cost is what Apify billed us (compute, storage, proxy), 256 MB memory.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | 0.49 $ | none | new (tests: 52 of 60 runs; 7 failed loudly while Tripadvisor blocked our IPs, 1 ran out of memory, fixed) |
| Most used alternative | 5.00 $ | 0.00005 $ | 99.9% |
| 2nd most used alternative | 5.00 $ | 0.00005 $ | 99.7% |
| 3rd most used alternative | 0.50 $ | none | 99.8% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Free plan price |
|---|---|
| Review | 0.00049 $ (0.49 $ per 1,000) |
| Place row | 0.001 $ per place |

Bronze, Silver and Gold pay less: 0.45 / 0.40 / 0.35 $ per 1,000 reviews. Not charged: error rows, wrong or redirected URLs, searches with no match, reviews skipped by your filters, reviews seen before (only-new mode), duplicates. Example: 1,000 reviews of 10 hotels with place rows = 0.50 $.

## What it can't do

- **10 languages** (en, fr, de, it, es, pt, nl, ja, sv, da). Country sites mix in machine translations: 80% of the German and 60% of the French rows of a New York hotel were translated from English. `onlyOriginalLanguage` drops them (test: 30 / 30 written in German).
- **Name search is best-effort.** 38 / 40 test searches picked the intended place (was 29 / 40). Tripadvisor's search box did not list Katz's Delicatessen at all; "Bellagio Las Vegas" gave the Fountains of Bellagio. Check `matchedPlaceName`, or paste the URL.
- **Tripadvisor can block for a while.** After ~900 page loads in 5 minutes the datacenter IPs were blocked for 15+ minutes; the actor then uses a direct connection. If both are blocked, the run fails with a clear message, nothing charged.
- Newest first only. Reviewer home town is empty on 44% of reviews. No Q&A.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/tripadvisor-reviews-scraper](https://apify.com/benchmarked/tripadvisor-reviews-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
