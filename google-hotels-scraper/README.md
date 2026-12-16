# Google Hotels Scraper & Hotel Price Tracker

<p><a href="https://apify.com/benchmarked/google-hotels-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-hotels-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-hotels-scraper-light.png" alt="Google Hotels Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Hotel prices from Google Hotels for any city and dates, with the price from every booking site (Booking.com, Expedia, Agoda, the official site and more) in one row per hotel, for travel agencies, hotels and revenue managers: $2.50 per 1,000 hotels, against $4.99 for the most used alternative, with no start fee and all booking-site prices included.

[![Google Hotels Scraper & Hotel Price Tracker: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-google-hotels.png?signature=8vokCOeoNUxr84hQ9ZuW&v=5)](https://github.com/benchmarked-hq/scrapeoff)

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
  "name": "Courtyard by Marriott Paris Gare de Lyon",
  "entityId": "ChkIh_ig59yqmq16Gg0vZy8xMWY2Y3IybmpqEAE",
  "googleHotelId": "11395465993892876298",
  "featureId": "0x47e6721ca8d17de9:0x7a5a6955cce83c07",
  "latitude": 48.8450789,
  "longitude": 2.3712402,
  "hotelClass": 4,
  "hotelClassText": "4-star tourist hotel",
  "rating": 4.4,
  "reviewsCount": 1776,
  "ratingDistribution": {
    "1": 97,
    "2": 36,
    "3": 104,
    "4": 378,
    "5": 1161
  },
  "checkInTime": "3:00 PM",
  "checkOutTime": "12:00 PM",
  "description": "Modern hotel featuring streamlined quarters, some with city views, plus dining & a fitness center.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AL4_8Wgmo24CU0_UxKavr56-lgBKQAQCiHJGY4PxL0uqUhEDYk2mZ6h3W2HlHH1Il3-2OoklorK6GCh7Hcqg0igyb7NnoeypVUS4Yh4PdjiLssFjP8LrxM4MkSLdWi3dhOGiFtHKNUIHyRNiSAVU=s150-w92-h150-n-k-no",
  "countryCode": "FR",
  "address": "209-211 Rue de Bercy, 75012 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "https://www.marriott.com/en-us/hotels/pargl-courtyard-paris-gare-de-lyon/overview/?scid=f2ae0541-1279-4f24-b197-a979c79310b0",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AL4_8Wgmo24CU0_UxKavr56-lgBKQAQCiHJGY4PxL0uqUhEDYk2mZ6h3W2HlHH1Il3-2OoklorK6GCh7Hcqg0igyb7NnoeypVUS4Yh4PdjiLssFjP8LrxM4MkSLdWi3dhOGiFtHKNUIHyRNiSAVU=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AL4_8Wj4CStgpypyj6vuzmYlqwG1R4DJHzsyA3KwF3MAaLCVFWmxyX9T0JtVwdF8BmVcivwUmqPG4t1RDDXz6tcEZvZMhjNcznr83KXsnUCT7MLqbljtwhTXe0DwsZ3MHTmn4HRsBTMw799h7mP3=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AL4_8Wj_7A4td5VMPBoLxQukF4-os9ZFS-wNAMDkSNNVchklqnXiB0R5SpE25oz3ycnobjgJexQh-ub6utKKNkaRnfUNGW_WLDTK9Aba4LGfZbheJ3HqtduPfX29fdFaGENdTEtiFYvTpyv7aKoz=s287-w287-h192-n-k-no-v1"
  ],
  "deal": "19% less than usual",
  "dealPercentBelowUsual": 19,
  "isGreatDeal": false,
  "lowestPriceWithTaxesText": "$177",
  "lowestTotalPriceWithTaxes": 354.44,
  "taxesAndFees": 65.45,
  "reviewAspects": [
    {
      "aspect": "Public transit",
      "mentions": 164,
      "positive": 132,
      "negative": 8
    },
    {
      "aspect": "Service",
      "mentions": 341,
      "positive": 274,
      "negative": 52
    },
    {
      "aspect": "Location",
      "mentions": 303,
      "positive": 257,
      "negative": 15
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Notre-Dame Cathedral of Paris",
      "time": "11 min"
    },
    {
      "name": "Louvre Museum",
      "time": "14 min"
    },
    {
      "name": "The Centre Pompidou",
      "time": "14 min"
    }
  ],
  "lowestPricePerNight": 162.78,
  "lowestPriceText": "$163",
  "currency": "USD",
  "placeId": "ChIJ6X3RqBxy5kcRBzzozFVpWno",
  "prices": [
    {
      "provider": "Super.com",
      "pricePerNight": 162.78,
      "totalPrice": 325.55,
      "pricePerNightText": "$163",
      "totalPriceText": "$326",
      "pricePerNightWithTaxes": 177.22,
      "totalPriceWithTaxes": 354.44,
      "isOfficialSite": false,
      "url": "https://www.super.com/travel/transition/?data=price=270.09%26total_price=297.09%26surcharge=34.16%26request_id=12452739644523802624%26ps=2049755164%26pb=0-slAkZlDjP06IhVxwa_7ABgVTjciDSP683iZ19tbq5zCEbCJunOpvnBG8-315KABmMCoH-7WSjJZpy3BqHOnML…"
    },
    {
      "provider": "Clicktrip.com",
      "pricePerNight": 167.5,
      "totalPrice": 335,
      "pricePerNightText": "$167",
      "totalPriceText": "$335",
      "pricePerNightWithTaxes": 184.25,
      "totalPriceWithTaxes": 368.5,
      "isOfficialSite": false,
      "url": "https://clicktrip.com/hotels/details/WjpaNx3I0rF3SR7gI3rT0N7VMEPfBCefCROzN_OKhfZpDft3faXT7mNCIYkNYLfqtHciNwYdVthqw2NIjr_AWdzvsXrHa1y6_wG6FeKm0x6wqr10ioWY7h8D07PIhiJR0?locale=en&currency=USD&pos=US&date_type=default&taf=DKmDeOvj1QiacsP7kFC4n…"
    },
    {
      "provider": "Tripening Hotels",
      "pricePerNight": 170.19,
      "totalPrice": 340.38,
      "pricePerNightText": "$170",
      "totalPriceText": "$340",
      "pricePerNightWithTaxes": 205.27,
      "totalPriceWithTaxes": 410.55,
      "isOfficialSite": false,
      "url": "https://deals.tripening.com/en-us/searches/?region=835021&checkin=2027-01-06&checkout=2027-01-08&isHotel=true&rooms=%5B%7B%22adults%22:2,%22children%22:%5B%5D,%22kidsAge%22:%5B%5D%7D%5D&ppc=true&quoted_price=410.55&quoted_currency=USD&utm_s…"
    }
  ],
  "providersCount": 29,
  "cheapestProvider": "Super.com",
  "cheapestPrice": 162.78,
  "cheapestTotalPrice": 325.55,
  "amenities": [
    "Take your time and enjoy a full breakfast buffet.",
    "On-site parking for up to 3 nights"
  ],
  "about": "On a bustling commercial road in the city center, this modern hotel is 5 km from the Louvre Museum and a 3-minute walk from Gare de Lyon train station. Chic rooms feature flat-screen TVs, and tea and coffeemaking facilities; some add city v…",
  "otherRatings": [
    {
      "source": "Tripadvisor",
      "rating": 4.4,
      "maxRating": 5,
      "reviewsCount": 855
    },
    {
      "source": "Trip.com",
      "rating": 4.5,
      "maxRating": 5,
      "reviewsCount": 133
    },
    {
      "source": "Courtyard by Marriott Paris Gare de Lyon",
      "rating": 4.32,
      "maxRating": 5,
      "reviewsCount": 387
    }
  ],
  "checkIn": "2027-01-06",
  "checkOut": "2027-01-08",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChkIh_ig59yqmq16Gg0vZy8xMWY2Y3IybmpqEAE/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6w8QARgGEgcI6w8QARgIGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-16T16:02:38Z"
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

Bronze $2.30 per 1,000, Silver $2.10, Gold $1.90. Error rows (names not found, prices page blocked; they carry an `error` field) are free when the run also returns data. A run that finds nothing at all because of the input returns one summary row with the reason, charged as one hotel ($0.0025). A run blocked on our side costs $0. There is no start fee. Turning booking-site prices off does not change the price.

Worked example: 100 hotels in Paris = $0.25 on the Free plan.

## What it can't do

- Google shows about 20 hotels per search; the scraper combines several related searches to reach more. Measured: Lisbon 861 different hotels in 748 s with booking-site prices off (still finding new ones when we stopped the test), Paris 500 of 500 in 54 searches.
- Small places return fewer hotels than `maxHotels`; the status message says how many and why.
- Speed: about 45–50 s per 100 hotels with all prices (1,000 hotels in about 8 minutes), measured on Apify on 10 Dec 2026 at 256 MB. Set a run timeout of 10 minutes or more for 1,000 hotels.
- No child guests, per-room rates, price calendar or review texts. `amenities` is filled for 35% of hotels. No neighbourhood field: Google gives only the city.
- Booking sites per hotel depend on Google: Paris in December about 20, New York with 3 adults in February about 3. Some hotels have 0 (sold out).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-hotels-scraper](https://apify.com/benchmarked/google-hotels-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
