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
  "name": "The Originals Boutique, Hôtel Maison Montmartre, Paris",
  "entityId": "ChoI_uTZsvz1i6-bARoNL2cvMTFmZHB6eDEwMxAB",
  "googleHotelId": "7716869139179449979",
  "featureId": "0x47e66ef9dd703afd:0x9b5e2fafc656727e",
  "latitude": 48.900537,
  "longitude": 2.3362689999999997,
  "hotelClass": 4,
  "hotelClassText": "4-star tourist hotel",
  "rating": 4,
  "reviewsCount": 2156,
  "ratingDistribution": {
    "1": 227,
    "2": 108,
    "3": 182,
    "4": 502,
    "5": 1137
  },
  "checkInTime": "3:00 PM",
  "checkOutTime": "12:00 PM",
  "description": "Hip hotel featuring a sophisticated restaurant & a cool rooftop eatery/bar with a terrace.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AABkmLd0ZDcYD22UcK0mq7drHn6mx7lZX3Zn_VGtipcyuO-pjEsE_WgA-n96KWtMNfXUlU2v0S8VETJZvksZNLEGucGRUUN2nKmUwNkdORgBSQLuvSvUazr3wx0-01Lc7LIcXxzy687T=s150-w92-h150-n-k-no",
  "countryCode": "FR",
  "address": "32 Av. de la Prte de Montmartre, 75018 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "https://www.hotelmaisonmontmartre.com/?utm_campaign=uberall&utm_medium=organic&utm_source=googlelisting",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AABkmLd0ZDcYD22UcK0mq7drHn6mx7lZX3Zn_VGtipcyuO-pjEsE_WgA-n96KWtMNfXUlU2v0S8VETJZvksZNLEGucGRUUN2nKmUwNkdORgBSQLuvSvUazr3wx0-01Lc7LIcXxzy687T=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLeSFnpcC32PDWz00hLKNLp8oT6DXjjjmdPHuiOZ1bQwrmecNPjWAtkdNLvD4Tkyt-ryEJ2tYy5uJ-nqqOPMTDwHGZ2bXsNifMX95cvYhT0ALA7Gv4a5VjDAdook6rlyamXvkY5OpA=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLeoq0Ew1X1bVZaOUNtPiyWJC27_uvCLKwjOkUhp4dKoVtCveXWHbMzV9DdVfnF4Akh6YyUXNO4BU6rHAO4Lm-78eqJY4X1mH2wFKoT6JmAPEXl_0ZvNhVoNX2Iu_gVmvwnJvek2=s287-w287-h192-n-k-no-v1"
  ],
  "deal": "18% less than usual",
  "dealPercentBelowUsual": 18,
  "isGreatDeal": false,
  "lowestPriceWithTaxesText": "$122",
  "lowestTotalPriceWithTaxes": 244.72,
  "taxesAndFees": 40.8,
  "reviewAspects": [
    {
      "aspect": "Safety",
      "mentions": 67,
      "positive": 13,
      "negative": 51
    },
    {
      "aspect": "Bar or lounge",
      "mentions": 60,
      "positive": 47,
      "negative": 6
    },
    {
      "aspect": "Room entertainment",
      "mentions": 17,
      "positive": 8,
      "negative": 9
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Basilique du Sacré-Cœur de Montmartre",
      "time": "11 min"
    },
    {
      "name": "Montmartre",
      "time": "14 min"
    },
    {
      "name": "Louvre Museum",
      "time": "29 min"
    }
  ],
  "lowestPricePerNight": 101.96,
  "lowestPriceText": "$102",
  "currency": "USD",
  "placeId": "ChIJ_Tpw3flu5kcRfnJWxq8vXps",
  "prices": [
    {
      "provider": "Vio.com",
      "pricePerNight": 101.96,
      "totalPrice": 203.91,
      "pricePerNightText": "$102",
      "totalPriceText": "$204",
      "pricePerNightWithTaxes": 122.36,
      "totalPriceWithTaxes": 244.72,
      "isOfficialSite": false,
      "url": "https://deals.vio.com/?sig=73aca13c7f952d2641c156f3e69125e1eb497c325f122828ee5aa8797168b9a12d32303331333438363233&turl=https%3A%2F%2Fwww.vio.com%2FHotel%2FSearch%3FcheckIn%3D2026-12-29%26checkOut%3D2026-12-31%26currency%3DUSD%26forceCurrenc…"
    },
    {
      "provider": "Etrip.net",
      "pricePerNight": 101.96,
      "totalPrice": 203.91,
      "pricePerNightText": "$102",
      "totalPriceText": "$204",
      "pricePerNightWithTaxes": 122.36,
      "totalPriceWithTaxes": 244.72,
      "isOfficialSite": false,
      "url": "https://deals.etrip.net/?sig=e9cc68956712e1e5d60f579a67e54afadd83f5d631dc9782cc50d47864de2f2c2d32303330363031313335&turl=https%3A%2F%2Fsearch.etrip.net%2FHotel%2FSearch%3FcheckIn%3D2026-12-29%26checkOut%3D2026-12-31%26currency%3DUSD%26force…"
    },
    {
      "provider": "Super.com",
      "pricePerNight": 117.91,
      "totalPrice": 235.82,
      "pricePerNightText": "$118",
      "totalPriceText": "$236",
      "pricePerNightWithTaxes": 127.84,
      "totalPriceWithTaxes": 255.68,
      "isOfficialSite": false,
      "url": "https://www.super.com/travel/transition/?data=price=152.92%26total_price=168.21%26retail_price=291.83%26retail_total_price=321.0%26surcharge=28.63%26request_id=9445225789511665664%26ps=296306%26pb=0-slAkZlDjP06IhVxwa_7O27pmHt9xUsQH8aPqLaK5K…"
    }
  ],
  "providersCount": 16,
  "cheapestProvider": "Vio.com",
  "cheapestPrice": 101.96,
  "cheapestTotalPrice": 203.91,
  "amenities": [
    "every morning, a full all-you-can-eat hot and cold buffet breakfast awaits you from 7am."
  ],
  "about": "Off a tree-lined thoroughfare, this trendy hotel is a 10-minute walk from Porte de Saint-Ouen metro station and 8 minutes away by foot from the Saint Ouen Flea Market. It's 3 km from the Sacré-Cœur church. Relaxed rooms with a modern vibe f…",
  "otherRatings": [
    {
      "source": "Tripadvisor",
      "rating": 3.6,
      "maxRating": 5,
      "reviewsCount": 534
    },
    {
      "source": "Priceline",
      "rating": 6.46,
      "maxRating": 10,
      "reviewsCount": 26
    }
  ],
  "checkIn": "2026-12-29",
  "checkOut": "2026-12-31",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChoI_uTZsvz1i6-bARoNL2cvMTFmZHB6eDEwMxAB/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6g8QDBgdEgcI6g8QDBgfGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-08T05:31:56Z"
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
