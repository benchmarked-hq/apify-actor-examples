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
  "name": "Hôtel De La Porte Dorée",
  "entityId": "ChcIzJfLkaXO4_tBGgsvZy8xdGtfajBkZBAB",
  "googleHotelId": "18400278842967532931",
  "featureId": "0x47e67260becc475d:0x41f78e725232cbcc",
  "latitude": 48.8359125,
  "longitude": 2.4059255999999998,
  "hotelClass": 3,
  "hotelClassText": "3-star tourist hotel",
  "rating": 4.5,
  "reviewsCount": 1114,
  "ratingDistribution": {
    "1": 26,
    "2": 30,
    "3": 62,
    "4": 258,
    "5": 738
  },
  "checkInTime": "2:00 PM",
  "checkOutTime": "11:00 AM",
  "description": "Sophisticated rooms & suites with antique furnishings in an elegant hotel, plus free Wi-Fi.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-proxy/AJKnRAB2PzJCbtualHqF_mh85yOX8BKagEv1ea1fwxRhjPJnkmMmW3uwTUZmwAiA0r4pP1_VIwLw2f7erO_9N41w6XjZXFJ7ux_0vHkBtRHh7qNSBzbSA3tok6TNvU0yT8PlEheTjnpixIsPIGbVItrWJFZu_xVHRqKBH10GVodzqTt2RfiUyX6K5m4L=s150-…",
  "countryCode": "FR",
  "address": "273 Av. Daumesnil, 75012 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "http://hoteldelaportedoree.com/",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-proxy/AJKnRAB2PzJCbtualHqF_mh85yOX8BKagEv1ea1fwxRhjPJnkmMmW3uwTUZmwAiA0r4pP1_VIwLw2f7erO_9N41w6XjZXFJ7ux_0vHkBtRHh7qNSBzbSA3tok6TNvU0yT8PlEheTjnpixIsPIGbVItrWJFZu_xVHRqKBH10GVodzqTt2RfiUyX6K5m4L=s287-…",
    "https://lh3.googleusercontent.com/grass-cs/AL4_8WgEonOUAnwgCs_Y0R42sVilqWc2HVKsumsAhbBLgOWUQStW50v5ZXVwopOnI4wm54nwkcAW6YJEytuGWHjT75RKPDrJebBZBKQFr5qhUK2lE3fZ1pvNX6608K3x41zjghjqJqe9=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AL4_8Whkhfef5mxDnSEdQDMBAzp9rr_qyrLpXQDVC6VblCWmr21TqGMsP-woJ08HsR8k1apYLrKODFLpp2lfKb4YCZ1qEFg1b38Y3K3858QQjM1mCflPxmjgWpUl--chMYY4UhOckHpU=s287-w287-h192-n-k-no-v1"
  ],
  "deal": "30% less than usual",
  "dealPercentBelowUsual": 30,
  "isGreatDeal": true,
  "lowestPriceWithTaxesText": "$72",
  "lowestTotalPriceWithTaxes": 144.67,
  "taxesAndFees": 13.14,
  "reviewAspects": [
    {
      "aspect": "Breakfast",
      "mentions": 51,
      "positive": 43,
      "negative": 5
    },
    {
      "aspect": "Service",
      "mentions": 113,
      "positive": 105,
      "negative": 7
    },
    {
      "aspect": "Restaurant",
      "mentions": 35,
      "positive": 28,
      "negative": 4
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Notre-Dame Cathedral of Paris",
      "time": "18 min"
    },
    {
      "name": "Louvre Museum",
      "time": "25 min"
    },
    {
      "name": "The Centre Pompidou",
      "time": "24 min"
    }
  ],
  "lowestPricePerNight": 65.76,
  "lowestPriceText": "$66",
  "currency": "USD",
  "placeId": "ChIJXUfMvmBy5kcRzMsyUnKO90E",
  "prices": [
    {
      "provider": "Agoda",
      "pricePerNight": 65.76,
      "totalPrice": 131.52,
      "pricePerNightText": "$66",
      "totalPriceText": "$132",
      "pricePerNightWithTaxes": 72.33,
      "totalPriceWithTaxes": 144.67,
      "isOfficialSite": false,
      "url": "https://www.agoda.com/partners/partnersearch.aspx?site_id=1917614&CkInDay=05&CkInMonth=01&CkInYear=2027&CkOutDay=07&campaignid=&CkOutMonth=01&CkOutYear=2027&SearchDateType=default&NumberOfAdults=2&LT=21&NumberOfChildren=0&childages=&NumberO…"
    },
    {
      "provider": "HomeToGo",
      "pricePerNight": 67.22,
      "totalPrice": 134.44,
      "pricePerNightText": "$67",
      "totalPriceText": "$134",
      "pricePerNightWithTaxes": 73.95,
      "totalPriceWithTaxes": 147.9,
      "isOfficialSite": false,
      "url": "https://www.hometogo.com/search/59961f561add2?arrival=2027-01-05&duration=2&id=z02e6706ca503212f%40f%40s&adults=2&tpp=rsbgchfq.6b2087c3&adword=ghf/us/z02e6706ca503212f/ct=hs/n-a/n-a/59961f561add2&utm_source=ghf&hl=en_US&ghf_acc=htg_ghf&c=US…"
    },
    {
      "provider": "Vio.com",
      "pricePerNight": 70.95,
      "totalPrice": 141.9,
      "pricePerNightText": "$71",
      "totalPriceText": "$142",
      "pricePerNightWithTaxes": 77.69,
      "totalPriceWithTaxes": 155.38,
      "isOfficialSite": false,
      "url": "https://deals.vio.com/?sig=73aca13c7f952d2641c156f3e69125e1eb497c325f122828ee5aa8797168b9a12d32303331333438363233&turl=https%3A%2F%2Fwww.vio.com%2FHotel%2FSearch%3FcheckIn%3D2027-01-05%26checkOut%3D2027-01-07%26currency%3DUSD%26forceCurrenc…"
    }
  ],
  "providersCount": 20,
  "cheapestProvider": "Agoda",
  "cheapestPrice": 65.76,
  "cheapestTotalPrice": 131.52,
  "amenities": [
    "Le price of breakfast is 14 Euros per person."
  ],
  "about": "A 2-minute walk from Porte Dorée metro station, this sophisticated hotel is 2 km from the Parc Zoologique de Paris and 3 km from Château de Vincennes. Refined rooms feature antique furnishings and free Wi-Fi, as well as iPod docks, flat-scr…",
  "otherRatings": [
    {
      "source": "Tripadvisor",
      "rating": 4.4,
      "maxRating": 5,
      "reviewsCount": 1435
    },
    {
      "source": "Trip.com",
      "rating": 4.5,
      "maxRating": 5,
      "reviewsCount": 83
    }
  ],
  "checkIn": "2027-01-05",
  "checkOut": "2027-01-07",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChcIzJfLkaXO4_tBGgsvZy8xdGtfajBkZBAB/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6w8QARgFEgcI6w8QARgHGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-15T18:59:33Z"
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
