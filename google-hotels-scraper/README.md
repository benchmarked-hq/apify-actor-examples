# Google Hotels Scraper & Hotel Price Tracker

<p><a href="https://apify.com/benchmarked/google-hotels-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-hotels-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-hotels-scraper-light.png" alt="Google Hotels Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Hotel prices from Google Hotels for any city and dates, with the price from every booking site (Booking.com, Expedia, Agoda, the official site and more) in one row per hotel, for travel agencies, hotels and revenue managers: $2.50 per 1,000 hotels, against $4.99 for the most used alternative, with no start fee and all booking-site prices included.

[![Google Hotels Scraper & Hotel Price Tracker: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-google-hotels.png?signature=8vokCOeoNUxr84hQ9ZuW&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/google-hotels-scraper](https://apify.com/benchmarked/google-hotels-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-hotels-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "name": "Hôtel B55 Paris by Collection Vesper (Butte aux Cailles - Parc Montsouris - Cité U)",
  "entityId": "ChoI2Yi9jbbdgoCZARoNL2cvMTFnMnh6aDBrYxAB",
  "googleHotelId": "17886109781990217425",
  "featureId": "0x47e6715ed7dbd98f:0x99000aeb61af4459",
  "latitude": 48.825921699999995,
  "longitude": 2.3421295,
  "hotelClass": 4,
  "hotelClassText": "4-star tourist hotel",
  "rating": 4.5,
  "reviewsCount": 553,
  "ratingDistribution": {
    "1": 26,
    "2": 12,
    "3": 25,
    "4": 102,
    "5": 388
  },
  "checkInTime": "3:00 PM",
  "checkOutTime": "12:00 PM",
  "description": "Polished hotel offering an indoor pool, a sauna & city views, plus a lounge with a wine dispenser.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AABkmLfkmy6NxR77kqaA_D-r2ce1TvwvTR8AwqWfQsVXABt3ZazNKRn7LJcoHqDQwRpf0gwk4AU-Z6XV9_50ic-au9QM8X4DJSub7Z-g_RjUZ8QKEe4Ze-6K3ppSfb1ciCX0DFEq79jK=s150-w92-h150-n-k-no",
  "countryCode": "FR",
  "address": "55 Rue Boussingault, 75013 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "https://www.hotelb55.com/",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AABkmLfkmy6NxR77kqaA_D-r2ce1TvwvTR8AwqWfQsVXABt3ZazNKRn7LJcoHqDQwRpf0gwk4AU-Z6XV9_50ic-au9QM8X4DJSub7Z-g_RjUZ8QKEe4Ze-6K3ppSfb1ciCX0DFEq79jK=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLcF-X1H-yopikCFbbwURB3sq6GHpw2kXYK6x5XJO1BwWhYM-j_OTrS9w-zy72eMmz6I-_Q5AeL428s6jzE5f9PQilY8e69UxmYNUAvMztCvU-OPKCg3A4KcA2CMGUd7t-KJ3YiG=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLdBvBnuegY9VgSy4oUlHIMHgM-_jCiqsp8vWvjBGE9_13h7OexprOz3SiNmkSXo5ehe9Hwl8qoA7zC83a6Z9hfnOtp0RSaOwlkAmEHTNBc8YiuTBHwKdFfzRXtUfA7bKAqWMZTIY5N8o6k=s287-w287-h192-n-k-no-v1"
  ],
  "deal": "29% less than usual",
  "dealPercentBelowUsual": 29,
  "isGreatDeal": true,
  "lowestPriceWithTaxesText": "$110",
  "lowestTotalPriceWithTaxes": 219.15,
  "taxesAndFees": 52.4,
  "reviewAspects": [
    {
      "aspect": "Fitness",
      "mentions": 13,
      "positive": 11,
      "negative": 1
    },
    {
      "aspect": "Pool",
      "mentions": 9,
      "positive": 8,
      "negative": 1
    },
    {
      "aspect": "Wellness",
      "mentions": 9,
      "positive": 8,
      "negative": 1
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Notre-Dame Cathedral of Paris",
      "time": "18 min"
    },
    {
      "name": "Louvre Museum",
      "time": "21 min"
    },
    {
      "name": "Jardin du Luxembourg",
      "time": "12 min"
    }
  ],
  "lowestPricePerNight": 83.38,
  "lowestPriceText": "$83",
  "currency": "USD",
  "placeId": "ChIJj9nb115x5kcRWUSvYesKAJk",
  "prices": [
    {
      "provider": "Vio.com",
      "pricePerNight": 83.38,
      "totalPrice": 166.75,
      "pricePerNightText": "$83",
      "totalPriceText": "$167",
      "pricePerNightWithTaxes": 109.57,
      "totalPriceWithTaxes": 219.15,
      "isOfficialSite": false,
      "url": "https://deals.vio.com/?sig=73aca13c7f952d2641c156f3e69125e1eb497c325f122828ee5aa8797168b9a12d32303331333438363233&turl=https%3A%2F%2Fwww.vio.com%2FHotel%2FSearch%3FcheckIn%3D2027-01-01%26checkOut%3D2027-01-03%26currency%3DUSD%26forceCurrenc…"
    },
    {
      "provider": "goseek.com",
      "pricePerNight": 83.43,
      "totalPrice": 166.86,
      "pricePerNightText": "$83",
      "totalPriceText": "$167",
      "pricePerNightWithTaxes": 109.63,
      "totalPriceWithTaxes": 219.26,
      "isOfficialSite": false,
      "url": "https://deals.goseek.com/?sig=34c47a49c3e8320dca5a5dda0da2a460c1bc23afde972e2894a4ff0b6052fb53383131303836353931&turl=https%3A%2F%2Fwww.goseek.com%2FHotel%2FSearch%3FcheckIn%3D2027-01-01%26checkOut%3D2027-01-03%26currency%3DUSD%26forceCurre…"
    },
    {
      "provider": "Booking.com",
      "pricePerNight": 89.23,
      "totalPrice": 178.45,
      "pricePerNightText": "$89",
      "totalPriceText": "$178",
      "pricePerNightWithTaxes": 117.13,
      "totalPriceWithTaxes": 234.26,
      "isOfficialSite": false,
      "url": "https://www.booking.com/searchresults.en.html?dest_id=3938193&highlighted_hotels=3938193&dest_type=hotel&checkin=2027-01-01&checkout=2027-01-03&group_adults=2&req_adults=2&show_room=393819302_122716780_0_2_0&lang=en&selected_currency=USD&ex…"
    }
  ],
  "providersCount": 18,
  "cheapestProvider": "Vio.com",
  "cheapestPrice": 83.38,
  "cheapestTotalPrice": 166.75,
  "amenities": [
    "Gourmet and copious breakfast buffet;",
    "Spa and relaxation area, with indoor swimming pool and sauna;"
  ],
  "about": "In the 13th arr., this contemporary hotel is 6 minutes' walk from Parc Montsouris, which has a lake and walking trails, 9 minutes' walk from a metro station and 5 km from the Louvre Museum. Polished rooms provide complimentary Wi-Fi, flat-s…",
  "otherRatings": [
    {
      "source": "Tripadvisor",
      "rating": 4.6,
      "maxRating": 5,
      "reviewsCount": 470
    },
    {
      "source": "Trip.com",
      "rating": 4.5,
      "maxRating": 5,
      "reviewsCount": 117
    }
  ],
  "checkIn": "2027-01-01",
  "checkOut": "2027-01-03",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChoI2Yi9jbbdgoCZARoNL2cvMTFnMnh6aDBrYxAB/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6w8QARgBEgcI6w8QARgDGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-11T05:32:36Z"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $2.50 | $0 | new (tests: 17 of 17 runs) |
| Most used alternative | $4.99 | $0 | 58.5% |
| 2nd most used alternative | $4.00 | $0 | 99.5% |
| 3rd most used alternative | n/a (charges per page) | $0.02005 | 99.9% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price (Free plan) | When |
|---|---|---|
| Hotel with prices | $0.0025 ($2.50 per 1,000) | one hotel returned with data |

Bronze $2.30 per 1,000, Silver $2.10, Gold $1.90. Free: hotel names not found, and rows where Google blocked the prices page (they carry an `error` field). Turning booking-site prices off does not change the price.

Worked example: 100 hotels in Paris = $0.25 on the Free plan.

## What it can't do

- Google shows about 20 hotels per search and its "next page" cannot be replayed without a browser. The scraper combines related searches, then "hotels near <place>" for sights and stations around the hotels found. Measured: Lisbon 861 different hotels in 748 s with booking-site prices off (still finding new ones when we stopped the test), Paris 500 of 500 in 54 searches.
- Small places return fewer hotels than `maxHotels`; the status message says how many and why.
- Speed: about 45–50 s per 100 hotels with all prices (1,000 hotels in about 8 minutes), measured on Apify on 10 Dec 2026 at 256 MB. Set a run timeout of 10 minutes or more for 1,000 hotels.
- No child guests, per-room rates, price calendar or review texts. `amenities` is filled for 35% of hotels. No neighbourhood field: Google gives only the city.
- Booking sites per hotel depend on Google: Paris in December about 20, New York with 3 adults in February about 3. Some hotels have 0 (sold out).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-hotels-scraper](https://apify.com/benchmarked/google-hotels-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
