# Google Hotels Scraper & Hotel Price Tracker

<p><a href="https://apify.com/benchmarked/google-hotels-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-hotels-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-hotels-scraper-light.png" alt="Google Hotels Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Hotel prices from Google Hotels for any city and dates, with the price from every booking site (Booking.com, Expedia, Agoda, the official site and more) in one row per hotel, for $2.50 per 1,000 hotels: half the $4.99 of the most used Google Hotels scraper, no start fee, all booking-site prices included.

**Run it on Apify: [benchmarked/google-hotels-scraper](https://apify.com/benchmarked/google-hotels-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "location": "Paris",
  "maxHotels": 3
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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-hotels-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "name": "Piapia Hotel",
  "entityId": "ChoI1vHKnsTr5Mj3ARoNL2cvMTFxMzdjZ3Q1dxAB",
  "googleHotelId": "3739034905977485222",
  "featureId": "0x47e673ac8ce89315:0xf791935c43d2b8d6",
  "latitude": 48.8485684,
  "longitude": 2.4079859,
  "hotelClass": 3,
  "hotelClassText": "3-star tourist hotel",
  "rating": 4.6,
  "reviewsCount": 659,
  "ratingDistribution": {
    "1": 26,
    "2": 22,
    "3": 16,
    "4": 93,
    "5": 502
  },
  "checkInTime": "3:00 PM",
  "checkOutTime": "12:00 PM",
  "description": "Stylish hotel featuring coworking space, 2 terraces & a TV lounge, plus breakfast.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AABkmLfvdTy4rwUH8SSDn79TnbUmqet6e3RrNH465SYilUCL2foZ1eYXTZDVlW1Oi1Mm4d-N1nUpv7sf_fJH2U1LCuqi78v6Dq9C62qLY6nZbggufg0CUlULx2hRlXxSKv2KoCV6Zng=s150-w92-h150-n-k-no",
  "countryCode": "FR",
  "address": "14 Rue des Maraîchers, 75020 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "https://www.piapiahotel.com/?utm_source=gmb&utm_medium=organic&utm_campaign=fiche_gmb",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AABkmLfvdTy4rwUH8SSDn79TnbUmqet6e3RrNH465SYilUCL2foZ1eYXTZDVlW1Oi1Mm4d-N1nUpv7sf_fJH2U1LCuqi78v6Dq9C62qLY6nZbggufg0CUlULx2hRlXxSKv2KoCV6Zng=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLcIlpBi0ERZF5i5grmEVEw9JHmoHfLW55v13t7b1t5GcGfCQoqmfVOZqIhRBHaMoZqUvlnX4LVod9z8bWwwciZXlBGmv7OBEtLsdcYNf_1olRPNalpJ5vjtK3y8vEHZVLM2l8Ku60rPGaw=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLfzXyML6q9MnDmitxc9YszA7P7ehB0HEC43Q70PFGdTQhe6w2KaiYl4e69Hqg3AumWdOAUCjbkSWUs_rjnni7mC_jCzR-wE8YX8B2RTeSTyvarxebo5YDc7r29AUS4Bl_pCjuVc=s287-w287-h192-n-k-no-v1"
  ],
  "deal": "29% less than usual",
  "dealPercentBelowUsual": 29,
  "isGreatDeal": true,
  "lowestPriceWithTaxesText": "$97",
  "lowestTotalPriceWithTaxes": 193.23,
  "taxesAndFees": 39.31,
  "reviewAspects": [
    {
      "aspect": "Property",
      "mentions": 69,
      "positive": 53,
      "negative": 11
    },
    {
      "aspect": "Breakfast",
      "mentions": 28,
      "positive": 21,
      "negative": 5
    },
    {
      "aspect": "Bar or lounge",
      "mentions": 14,
      "positive": 14,
      "negative": 0
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Notre-Dame Cathedral of Paris",
      "time": "21 min"
    },
    {
      "name": "Louvre Museum",
      "time": "20 min"
    },
    {
      "name": "The Centre Pompidou",
      "time": "20 min"
    }
  ],
  "lowestPricePerNight": 76.96,
  "lowestPriceText": "$77",
  "currency": "USD",
  "placeId": "ChIJFZPojKxz5kcR1rjSQ1yTkfc",
  "prices": [
    {
      "provider": "Piapia Hotel",
      "pricePerNight": 76.96,
      "totalPrice": 153.92,
      "pricePerNightText": "$77",
      "totalPriceText": "$154",
      "pricePerNightWithTaxes": 96.62,
      "totalPriceWithTaxes": 193.23,
      "isOfficialSite": true,
      "url": "https://reservation.mirai.com/Forwarder/googleFrontDispatcher.htm?idtokenprovider=521138064&checkin=25/12/2026&nights=2&lang=en&hsri=08041&adults=2&children=0&ages=&babies=0&googlecrawler=false&utm_source=hotelfinder&utm_medium=organic&utm_…"
    },
    {
      "provider": "Vio.com",
      "pricePerNight": 78.73,
      "totalPrice": 157.47,
      "pricePerNightText": "$79",
      "totalPriceText": "$157",
      "pricePerNightWithTaxes": 98.56,
      "totalPriceWithTaxes": 197.12,
      "isOfficialSite": false,
      "url": "https://deals.vio.com/?sig=73aca13c7f952d2641c156f3e69125e1eb497c325f122828ee5aa8797168b9a12d32303331333438363233&turl=https%3A%2F%2Fwww.vio.com%2FHotel%2FSearch%3FcheckIn%3D2026-12-25%26checkOut%3D2026-12-27%26currency%3DUSD%26forceCurrenc…"
    },
    {
      "provider": "Etrip.net",
      "pricePerNight": 78.73,
      "totalPrice": 157.47,
      "pricePerNightText": "$79",
      "totalPriceText": "$157",
      "pricePerNightWithTaxes": 98.56,
      "totalPriceWithTaxes": 197.12,
      "isOfficialSite": false,
      "url": "https://deals.etrip.net/?sig=e9cc68956712e1e5d60f579a67e54afadd83f5d631dc9782cc50d47864de2f2c2d32303330363031313335&turl=https%3A%2F%2Fsearch.etrip.net%2FHotel%2FSearch%3FcheckIn%3D2026-12-25%26checkOut%3D2026-12-27%26currency%3DUSD%26force…"
    }
  ],
  "providersCount": 12,
  "cheapestProvider": "Piapia Hotel",
  "cheapestPrice": 76.96,
  "cheapestTotalPrice": 153.92,
  "amenities": null,
  "about": "A 2-minute walk from the nearest tram stop, this hip hotel is a 13-minute walk from Nation Square, and 7 km from both the Luxembourg Gardens and art exhibits at the renowned Louvre Museum. The chic rooms with colorful decor and artwork prov…",
  "otherRatings": null,
  "checkIn": "2026-12-25",
  "checkOut": "2026-12-27",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChoI1vHKnsTr5Mj3ARoNL2cvMTFxMzdjZ3Q1dxAB/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6g8QDBgZEgcI6g8QDBgbGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-04T05:31:04Z"
}
```

## Measured

Runs on Apify, 3–4 Dec 2026, 256 MB memory, Apify datacenter proxy.

| Input | Hotels with booking-site prices | Run time | Time per 100 hotels | Cost to you per 1,000 |
|---|---|---|---|---|
| Paris, 100 hotels, 2 adults, EUR | 100 of 100 (100%), avg 20.2 sites each | 179 s | 179 s | $2.50 |
| Lisbon, 300 hotels, EUR, January | 292 of 300 different hotels (97%) | 572 s | 191 s | $2.50 |
| Paris, 60 hotels, GBP | 60 of 60 (100%), all prices in £ | 119 s | 198 s | $2.50 |
| 5 cities × 20 hotels, 5 currencies | 100 of 100, 5 of 5 runs succeeded | 38–64 s each | too small to measure | $2.50 |

Without booking-site prices (`includeProviderPrices: false`): Paris 500 of 500 different hotels in 133 s, Lisbon 500 of 500 in 284 s. The 8 Lisbon misses were pages Google kept blocking; they were returned free, with an error note.

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $2.50 | $0 | new (tests: 17 of 17 runs) |
| Most used alternative | $4.99 | $0 | 58.5% |
| 2nd most used alternative | $4.00 | $0 | 99.5% |
| 3rd most used alternative | n/a (charges per page) | $0.02005 | 99.9% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Hotel with prices | $0.0025 ($2.50 per 1,000) | one hotel returned with data |

Bronze $2.30 per 1,000, Silver $2.10, Gold $1.90. Free: hotel names not found, and rows where Google blocked the prices page (they carry an `error` field). Turning booking-site prices off does not change the price.

Worked example: 100 hotels in Paris = $0.25 on the Free plan.

## What it can't do

- Google shows about 20 hotels per search and its "next page" cannot be replayed without a browser. The scraper combines related searches, then "hotels near <place>" for sights and stations around the hotels found. Measured: Lisbon 861 different hotels in 748 s with booking-site prices off (still finding new ones when we stopped the test), Paris 500 of 500 in 54 searches.
- Small places return fewer hotels than `maxHotels`; the status message says how many and why.
- Speed is set by Google's patience: about 180–200 s per 100 hotels with all prices. 10 parallel requests instead of 5 made Google block 52% of requests and the run slower, so 5 stays the default.
- No child guests, per-room rates, price calendar or review texts. `amenities` is filled for 35% of hotels. No neighbourhood field: Google gives only the city.
- Booking sites per hotel depend on Google: Paris in December about 20, New York with 3 adults in February about 3. Some hotels have 0 (sold out).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-hotels-scraper](https://apify.com/benchmarked/google-hotels-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
