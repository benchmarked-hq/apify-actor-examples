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
  "name": "Le Grand Quartier",
  "entityId": "ChoInqekxery_b3NARoNL2cvMTFoMTBydHZnaBAB",
  "googleHotelId": "11065083817447023241",
  "featureId": "0x47e66fcd3ec11807:0xcd7bf796a8a9139e",
  "latitude": 48.8722917,
  "longitude": 2.3585917999999997,
  "hotelClass": 4,
  "hotelClassText": "4-star tourist hotel",
  "rating": 4.5,
  "reviewsCount": 658,
  "ratingDistribution": {
    "1": 34,
    "2": 28,
    "3": 25,
    "4": 51,
    "5": 520
  },
  "checkInTime": "3:00 PM",
  "checkOutTime": "12:00 PM",
  "description": "Modern quarters in a laid-back hotel with a cool cafe & a bar, plus a garden & a rooftop terrace.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AABkmLcRGwJFr1xWKejUut-5rmMbJj7ocGL34zQ8h9iHMX6i9lMGg-aTiMtTG9zuXy9Sq5KSmkvPiiJB9EWgjR5O3Hut_MW7bAaF1MBHVEow_AlGco5quISZtmldkda_G7mb4ZkUhNLbuiYuR17u=s150-w92-h150-n-k-no",
  "countryCode": "FR",
  "address": "15 Rue de Nancy, 75010 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "https://www.legrandquartier.com/",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AABkmLcRGwJFr1xWKejUut-5rmMbJj7ocGL34zQ8h9iHMX6i9lMGg-aTiMtTG9zuXy9Sq5KSmkvPiiJB9EWgjR5O3Hut_MW7bAaF1MBHVEow_AlGco5quISZtmldkda_G7mb4ZkUhNLbuiYuR17u=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLeOGpgYKKGwsmir6Z-x8EBve-o-W0SZobr7MZxHhBFkUkEUOHB-rNhXUmWy8Mn6l5m7DDdWGYHGX4cW_SDxH6cBnO8JNHJrxjUL6RqVlC0LrJakpteq4suSUnONa0KNykaZJSam=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLeawPdxe0Hh_T5gUwtEj0yQaSnWoRmCF4_YnsBex5mueJnhnZMcpO7Jh8HdGWdTHgiuvsH1SeyD4dhUioDCVX-Acs1PUiMDZ101iIfZu-r9ruQpfXUUN9tT64UZFSw1UN5w_mDj=s287-w287-h192-n-k-no-v1"
  ],
  "deal": "26% less than usual",
  "dealPercentBelowUsual": 26,
  "isGreatDeal": true,
  "lowestPriceWithTaxesText": "$233",
  "lowestTotalPriceWithTaxes": 465.5,
  "taxesAndFees": 42.33,
  "reviewAspects": [
    {
      "aspect": "Safety",
      "mentions": 8,
      "positive": 5,
      "negative": 2
    },
    {
      "aspect": "Property",
      "mentions": 54,
      "positive": 48,
      "negative": 3
    },
    {
      "aspect": "Atmosphere",
      "mentions": 24,
      "positive": 23,
      "negative": 1
    }
  ],
  "nearbyPlaces": [
    {
      "name": "The Centre Pompidou",
      "time": "9 min"
    },
    {
      "name": "Strasbourg - Saint-Denis",
      "time": "8 min"
    },
    {
      "name": "Aéroport de Paris-Charles de Gaulle",
      "time": "37 min"
    }
  ],
  "lowestPricePerNight": 211.6,
  "lowestPriceText": "$212",
  "currency": "USD",
  "placeId": "ChIJBxjBPs1v5kcRnhOpqJb3e80",
  "prices": [
    {
      "provider": "Agoda",
      "pricePerNight": 211.6,
      "totalPrice": 423.2,
      "pricePerNightText": "$212",
      "totalPriceText": "$423",
      "pricePerNightWithTaxes": 232.75,
      "totalPriceWithTaxes": 465.5,
      "isOfficialSite": false,
      "url": "https://www.agoda.com/partners/partnersearch.aspx?site_id=1917614&CkInDay=30&CkInMonth=12&CkInYear=2026&CkOutDay=01&campaignid=&CkOutMonth=01&CkOutYear=2027&SearchDateType=default&NumberOfAdults=2&LT=21&NumberOfChildren=0&childages=&NumberO…"
    },
    {
      "provider": "trivago DEALS",
      "pricePerNight": 213.3,
      "totalPrice": 426.61,
      "pricePerNightText": "$213",
      "totalPriceText": "$427",
      "pricePerNightWithTaxes": 253,
      "totalPriceWithTaxes": 506,
      "isOfficialSite": false,
      "url": "https://www.trivago.deals/hotels/france_75_paris/4292263_le-grand-quartier?checkIn=2026-12-30&checkOut=2027-01-01&placeId=H4292263&campaignName=TrivagoDeals_Google_US&currencyCode=USD&dealKey=CAIQjQYiCwjksOPYBhDkpIxDKksNAAB9QxUAAPVDJdejKkIt…"
    },
    {
      "provider": "Priceline",
      "pricePerNight": 228.74,
      "totalPrice": 457.49,
      "pricePerNightText": "$229",
      "totalPriceText": "$457",
      "pricePerNightWithTaxes": 250.47,
      "totalPriceWithTaxes": 500.94,
      "isOfficialSite": false,
      "url": "https://www.priceline.com/r/?channel=meta&product=hotel&theme=Google-L&refid=PLGOOGLEMSS&refclickid=US_HP%7C96507403_localuniversal_2%7C20261230%7Cdesktop%7Cdefaultdate|17317038|||21%7C2%7C0|0|EN&hotelid=96507403&checkin=20261230&checkout=2…"
    }
  ],
  "providersCount": 18,
  "cheapestProvider": "Agoda",
  "cheapestPrice": 211.6,
  "cheapestTotalPrice": 423.2,
  "amenities": [
    "This offer includes a full buffet breakfast in the restaurant with a Stokke baby high chair.",
    "Pets are welcome at the Hotel provided they are kept on a lead or in a carrier in the Hotel's common areas."
  ],
  "about": "Set in the 10th arr., this warm hotel with an artsy vibe is 4 minutes on foot from the Château d'Eau metro station, and 3 km from both the Tuileries Garden and the iconic Louvre Museum. Modern rooms offer Wi-Fi and smart TVs, plus safes, an…",
  "otherRatings": [
    {
      "source": "Tripadvisor",
      "rating": 4.6,
      "maxRating": 5,
      "reviewsCount": 125
    },
    {
      "source": "Trip.com",
      "rating": 4.5,
      "maxRating": 5,
      "reviewsCount": 86
    }
  ],
  "checkIn": "2026-12-30",
  "checkOut": "2027-01-01",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChoInqekxery_b3NARoNL2cvMTFoMTBydHZnaBAB/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6g8QDBgeEgcI6w8QARgBGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-09T05:32:27Z"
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
