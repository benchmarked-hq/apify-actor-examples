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
  "name": "Corinthia London",
  "entityId": "ChcIybbozq6GjcvGARoKL20vMDRnMDB4dxAB",
  "googleHotelId": "13020252030738454084",
  "featureId": "0x487604cf2f3ad5d1:0xc6963432e9da1b49",
  "latitude": 51.506144000000006,
  "longitude": -0.12469569999999999,
  "hotelClass": 5,
  "hotelClassText": "5-star hotel",
  "rating": 4.7,
  "reviewsCount": 3824,
  "ratingDistribution": {
    "1": 96,
    "2": 57,
    "3": 113,
    "4": 444,
    "5": 3114
  },
  "checkInTime": "3:00 PM",
  "checkOutTime": "12:00 PM",
  "description": "Posh hotel with chic quarters, dining and an elegant bar, plus a spa, an indoor pool and a gym.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AABkmLe0NwhhikeS_QhgYkun1VJbSTUVw51zqN-8aaAJGQoDG7PWitcnE7QfGw5xzlPyChqUAPSesNDeFhi8ZnKbY5YTi5278flbyK0G0a17e7_NmGVthlc0EGaBOE0nTmP8sOmENQ=s150-w92-h150-n-k-no",
  "countryCode": "GB",
  "address": "Corinthia Hotel, Whitehall Pl, London SW1A 2BD, United Kingdom",
  "phone": "<hidden in this sample>",
  "website": "https://www.corinthia.com/london/?utm_source=gmb&utm_medium=seo&utm_campaign=londonlisting",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AABkmLe0NwhhikeS_QhgYkun1VJbSTUVw51zqN-8aaAJGQoDG7PWitcnE7QfGw5xzlPyChqUAPSesNDeFhi8ZnKbY5YTi5278flbyK0G0a17e7_NmGVthlc0EGaBOE0nTmP8sOmENQ=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLfou3HqshqlmKEBylYBArnAaABz_s29s_IMUt6QZza-_3vAie5nxpgfvl_NWkjOiAj3-vQ14cRMmwhAgLKiJPn29EP-ehW84ueGoRnxJbNenbL1xo-xxHYb3u-iifiCzf5r8QxO1w=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLdbdmIt1HJQxT9XWNz15_JDy1qGq_UYzy200WYlyW8njyqiEXL81Ifm271LUrAHS0SUetgdgheHEcR1_uTKKNcMPv7kHGhciQsCSlsdwttpA1pOBmmmZT2E85gvrhmqzWZUgIFI5A=s287-w287-h192-n-k-no-v1"
  ],
  "deal": null,
  "dealPercentBelowUsual": null,
  "isGreatDeal": null,
  "lowestPriceWithTaxesText": "$862",
  "lowestTotalPriceWithTaxes": 1723.93,
  "taxesAndFees": 287.32,
  "reviewAspects": [
    {
      "aspect": "Wellness",
      "mentions": 179,
      "positive": 162,
      "negative": 10
    },
    {
      "aspect": "Spa",
      "mentions": 158,
      "positive": 141,
      "negative": 11
    },
    {
      "aspect": "Bar or lounge",
      "mentions": 360,
      "positive": 301,
      "negative": 24
    }
  ],
  "nearbyPlaces": [
    {
      "name": "The National Gallery",
      "time": "8 min"
    },
    {
      "name": "London Eye",
      "time": "12 min"
    },
    {
      "name": "Big Ben",
      "time": "9 min"
    }
  ],
  "placeId": "ChIJ0dU6L88EdkgRSRva6TI0lsY",
  "currency": "USD",
  "lowestPricePerNight": 718.3,
  "lowestPriceText": "$718",
  "prices": [
    {
      "provider": "Super.com",
      "pricePerNight": 718.3,
      "totalPrice": 1436.61,
      "pricePerNightText": "$718",
      "totalPriceText": "$1,437",
      "pricePerNightWithTaxes": 861.96,
      "totalPriceWithTaxes": 1723.93,
      "isOfficialSite": false,
      "url": "https://www.super.com/travel/transition/?data=price=1109.43%26total_price=1331.31%26retail_price=1357.62%26retail_total_price=1629.14%26request_id=11457032121382502400%26ps=296306%26pb=0-slAkZlDjP06IhVxwa_7CBGcARPoeIM2SmroQX-qO-elIFw50-006B…"
    },
    {
      "provider": "Vio.com",
      "pricePerNight": 755.88,
      "totalPrice": 1511.75,
      "pricePerNightText": "$756",
      "totalPriceText": "$1,512",
      "pricePerNightWithTaxes": 900.53,
      "totalPriceWithTaxes": 1801.06,
      "isOfficialSite": false,
      "url": "https://deals.vio.com/?sig=73aca13c7f952d2641c156f3e69125e1eb497c325f122828ee5aa8797168b9a12d32303331333438363233&turl=https%3A%2F%2Fwww.vio.com%2FHotel%2FSearch%3FcheckIn%3D2027-02-10%26checkOut%3D2027-02-12%26currency%3DUSD%26forceCurrenc…"
    },
    {
      "provider": "Etrip.net",
      "pricePerNight": 755.88,
      "totalPrice": 1511.75,
      "pricePerNightText": "$756",
      "totalPriceText": "$1,512",
      "pricePerNightWithTaxes": 900.53,
      "totalPriceWithTaxes": 1801.06,
      "isOfficialSite": false,
      "url": "https://deals.etrip.net/?sig=e9cc68956712e1e5d60f579a67e54afadd83f5d631dc9782cc50d47864de2f2c2d32303330363031313335&turl=https%3A%2F%2Fsearch.etrip.net%2FHotel%2FSearch%3FcheckIn%3D2027-02-10%26checkOut%3D2027-02-12%26currency%3DUSD%26force…"
    }
  ],
  "providersCount": 26,
  "cheapestProvider": "Super.com",
  "cheapestPrice": 718.3,
  "cheapestTotalPrice": 1436.61,
  "amenities": [
    "Breakfast is served in Mezzogiorno between 6:30 to 10:30am from Monday to Friday, and 7to 11am on Saturday and Sunday."
  ],
  "about": "Occupying an ornate building with a glass-domed lobby, this luxury spa hotel is a 2-minute walk from Embankment tube station and 6 minutes' walk from Trafalgar Square. The chic, upscale rooms come with free Wi-Fi, flat-screen TVs and Nespre…",
  "otherRatings": [
    {
      "source": "Tripadvisor",
      "rating": 4.8,
      "maxRating": 5,
      "reviewsCount": 4332
    },
    {
      "source": "Trip.com",
      "rating": 4.7,
      "maxRating": 5,
      "reviewsCount": 126
    }
  ],
  "inputHotel": "Corinthia London",
  "checkIn": "2027-02-10",
  "checkOut": "2027-02-12",
  "nights": 2,
  "adults": 2,
  "searchLocation": null,
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChcIybbozq6GjcvGARoKL20vMDRnMDB4dxAB/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6w8QAhgKEgcI6w8QAhgMGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-10T16:52:42Z"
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
