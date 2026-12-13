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
  "name": "Hôtel Notre-Dame Saint Michel",
  "entityId": "ChcIpprF9JrS0KEnGgsvZy8xdGZ6d3RjNRAB",
  "googleHotelId": "5652264230842450838",
  "featureId": "0x47e671e0fb56eb23:0x27434291ae914d26",
  "latitude": 48.8530575,
  "longitude": 2.3465363,
  "hotelClass": 3,
  "hotelClassText": "3-star tourist hotel",
  "rating": 4.2,
  "reviewsCount": 1422,
  "ratingDistribution": {
    "1": 71,
    "2": 56,
    "3": 158,
    "4": 358,
    "5": 779
  },
  "checkInTime": "2:00 PM",
  "checkOutTime": "12:00 PM",
  "description": "Dramatic rooms with murals in an ornate boutique hotel offering river views & complimentary Wi-Fi.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AABkmLeIxl_p0T8nO4uXts266FN2RJznD8QQvvQ_wuVS2DAELH0XYPpGx_0WHhx91z7og1TYS5gAXgXU6IaDsDGztdsLk0byiAsXlwEUH-yr24TsCJ5TGGEAZTeZAp6X4jumN-Ez0ryWig=s150-w92-h150-n-k-no",
  "countryCode": "FR",
  "address": "1 Quai Saint-Michel, 75005 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "http://www.hotelnotredameparis.com/",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AABkmLeIxl_p0T8nO4uXts266FN2RJznD8QQvvQ_wuVS2DAELH0XYPpGx_0WHhx91z7og1TYS5gAXgXU6IaDsDGztdsLk0byiAsXlwEUH-yr24TsCJ5TGGEAZTeZAp6X4jumN-Ez0ryWig=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLfnkRvM0v72rOutKM2Kl6gcn42ljM-WH5hBrlqJyeKhR-rKGhQ7AP62-jARKfnt221oH2xuj9brMUpyuxx8x1ZKsKgB5PfU7om8nmY6IB8MRepFlr7qHYcM9UUCkX8k9iQUB3JHbxereruX=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLfh63opMYuOEEXCiBneXbveXImKuxByg62a13Gi9w3JU7z3GmW_OUZeVU7vP6xx956t6OmYhnUM0AbfG-YQ_BU5JHCST5Cn6dgJqrXlpL3rdlbHX7zQhLqm9_gBtG75YH5N4EbO=s287-w287-h192-n-k-no-v1"
  ],
  "deal": null,
  "dealPercentBelowUsual": null,
  "isGreatDeal": null,
  "lowestPriceWithTaxesText": "$165",
  "lowestTotalPriceWithTaxes": 330.53,
  "taxesAndFees": 50.64,
  "reviewAspects": [
    {
      "aspect": "Accessibility",
      "mentions": 22,
      "positive": 4,
      "negative": 15
    },
    {
      "aspect": "Room amenities",
      "mentions": 68,
      "positive": 41,
      "negative": 16
    },
    {
      "aspect": "Nature and outdoor activities",
      "mentions": 6,
      "positive": 5,
      "negative": 0
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Notre-Dame Cathedral of Paris",
      "time": "4 min"
    },
    {
      "name": "Louvre Museum",
      "time": "11 min"
    },
    {
      "name": "Musée d'Orsay",
      "time": "7 min"
    }
  ],
  "lowestPricePerNight": 139.95,
  "lowestPriceText": "$140",
  "currency": "USD",
  "placeId": "ChIJI-tW--Bx5kcRJk2RrpFCQyc",
  "prices": [
    {
      "provider": "Vio.com",
      "pricePerNight": 139.95,
      "totalPrice": 279.89,
      "pricePerNightText": "$140",
      "totalPriceText": "$280",
      "pricePerNightWithTaxes": 165.27,
      "totalPriceWithTaxes": 330.53,
      "isOfficialSite": false,
      "url": "https://deals.vio.com/?sig=73aca13c7f952d2641c156f3e69125e1eb497c325f122828ee5aa8797168b9a12d32303331333438363233&turl=https%3A%2F%2Fwww.vio.com%2FHotel%2FSearch%3FcheckIn%3D2027-01-03%26checkOut%3D2027-01-05%26currency%3DUSD%26forceCurrenc…"
    },
    {
      "provider": "Etrip.net",
      "pricePerNight": 139.95,
      "totalPrice": 279.89,
      "pricePerNightText": "$140",
      "totalPriceText": "$280",
      "pricePerNightWithTaxes": 165.27,
      "totalPriceWithTaxes": 330.53,
      "isOfficialSite": false,
      "url": "https://deals.etrip.net/?sig=e9cc68956712e1e5d60f579a67e54afadd83f5d631dc9782cc50d47864de2f2c2d32303330363031313335&turl=https%3A%2F%2Fsearch.etrip.net%2FHotel%2FSearch%3FcheckIn%3D2027-01-03%26checkOut%3D2027-01-05%26currency%3DUSD%26force…"
    },
    {
      "provider": "Super.com",
      "pricePerNight": 148.18,
      "totalPrice": 296.37,
      "pricePerNightText": "$148",
      "totalPriceText": "$296",
      "pricePerNightWithTaxes": 161.8,
      "totalPriceWithTaxes": 323.6,
      "isOfficialSite": false,
      "url": "https://www.super.com/travel/transition/?data=price=252.58%26total_price=277.83%26surcharge=22.21%26request_id=10563081600619974656%26ps=2302092143%26pb=0-slAkZlDjP06IhVxwa_7G6RaOpP2YYATAfo7Bga1swa5_8EvvL5nZo3sScHKkb1Y8IE7T8zQK1Eo-pYNcpxNnH…"
    }
  ],
  "providersCount": 16,
  "cheapestProvider": "Vio.com",
  "cheapestPrice": 139.95,
  "cheapestTotalPrice": 279.89,
  "amenities": [
    "You can also enjoy breakfast in the privacy of your own room at no extra charge."
  ],
  "about": "Set in a classic building across the street from the river Seine, this striking, art-filled boutique hotel in the 5th arr. is a 3-minute walk from Cathédrale Notre Dame de Paris, 2 minutes' walk from Saint-Michel–Notre-Dame train and metro…",
  "otherRatings": [
    {
      "source": "Tripadvisor",
      "rating": 4.3,
      "maxRating": 5,
      "reviewsCount": 1271
    },
    {
      "source": "Trip.com",
      "rating": 4.3,
      "maxRating": 5,
      "reviewsCount": 111
    }
  ],
  "checkIn": "2027-01-03",
  "checkOut": "2027-01-05",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChcIpprF9JrS0KEnGgsvZy8xdGZ6d3RjNRAB/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6w8QARgDEgcI6w8QARgFGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-13T16:02:32Z"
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
