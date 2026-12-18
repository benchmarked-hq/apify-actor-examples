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
  "name": "Hotel Mercure Paris Saint-Ouen",
  "entityId": "ChkI1Zi7lM318-AEGg0vZy8xMWM2dzI2OXNiEAE",
  "googleHotelId": "7145814205116490493",
  "featureId": "0x47e66efc0efaab1f:0x4c1cfacd28ecc55",
  "latitude": 48.9025847,
  "longitude": 2.3309496999999997,
  "hotelClass": 4,
  "hotelClassText": "4-star tourist hotel",
  "rating": 4.1,
  "reviewsCount": 2436,
  "ratingDistribution": {
    "1": 169,
    "2": 79,
    "3": 266,
    "4": 652,
    "5": 1270
  },
  "checkInTime": "2:00 PM",
  "checkOutTime": "12:00 PM",
  "description": "Straightforward rooms in a relaxed hotel featuring a weekday restaurant, a bar & a gym.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AL4_8WghyCn8HHaGESRtLQwIqxoF6dsp3nJ0f9uyPW5eQgs8EY7koC8rNnCe4AMTwd7ETpGfSAFeJ1jHbUFrC2_z0U-rWTlzd7bKxm5Ay914zg7iHx0Huf4D6Hu03LJ67zxRknuAMOP-7A=s150-w92-h150-n-k-no",
  "countryCode": "FR",
  "address": "115 Av. Gabriel Péri, 93400 Saint-Ouen-sur-Seine, France",
  "phone": "<hidden in this sample>",
  "website": "https://all.accor.com/lien_externe.svlt?goto=fiche_hotel&code_hotel=A780&merchantid=seo-maps-FR-A780&sourceid=aw-cen&utm_medium=seo%20maps&utm_source=google%20Maps&utm_campaign=seo%20maps",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AL4_8WghyCn8HHaGESRtLQwIqxoF6dsp3nJ0f9uyPW5eQgs8EY7koC8rNnCe4AMTwd7ETpGfSAFeJ1jHbUFrC2_z0U-rWTlzd7bKxm5Ay914zg7iHx0Huf4D6Hu03LJ67zxRknuAMOP-7A=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AL4_8WjoQe9FBKWi_eU1iCx7yttIQ3qGreuVBvuZrsei_D7oc_D_LoeyLj_dZSMO1o5JGrR75Pj01p902yt0kcdqNs9WlaATwDiZt5rDl-VwcWgeQoWhsM7mRo0lYIO4ruVvOEIrueayukUGhX-M=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AL4_8WjijZJs20fEfQrtbbdV4yfdW0IaklGfDabBShBNIBLsyaSizgkEgvBPjNEvIUrgj0mOFWLVAzxJey55rmpP8HVZi5O4J_j8Ynoop03N2VHDojldxuuDkhrFYvXXy3mYCxyWovNopoN9hdU=s287-w287-h192-n-k-no-v1"
  ],
  "deal": "23% less than usual",
  "dealPercentBelowUsual": 23,
  "isGreatDeal": false,
  "lowestPriceWithTaxesText": "$80",
  "lowestTotalPriceWithTaxes": 159.26,
  "taxesAndFees": 34.72,
  "reviewAspects": [
    {
      "aspect": "Service",
      "mentions": 109,
      "positive": 80,
      "negative": 24
    },
    {
      "aspect": "Property",
      "mentions": 100,
      "positive": 66,
      "negative": 21
    },
    {
      "aspect": "Breakfast",
      "mentions": 50,
      "positive": 34,
      "negative": 8
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Basilique du Sacré-Cœur de Montmartre",
      "time": "13 min"
    },
    {
      "name": "Montmartre",
      "time": "17 min"
    },
    {
      "name": "Arc de Triomphe",
      "time": "13 min"
    }
  ],
  "lowestPricePerNight": 62.27,
  "lowestPriceText": "$62",
  "currency": "USD",
  "placeId": "ChIJH6v6Dvxu5kcRVcyO0qzPwQQ",
  "prices": [
    {
      "provider": "Vio.com",
      "pricePerNight": 62.27,
      "totalPrice": 124.54,
      "pricePerNightText": "$62",
      "totalPriceText": "$125",
      "pricePerNightWithTaxes": 79.63,
      "totalPriceWithTaxes": 159.26,
      "isOfficialSite": false,
      "url": "https://deals.vio.com/?sig=73aca13c7f952d2641c156f3e69125e1eb497c325f122828ee5aa8797168b9a12d32303331333438363233&turl=https%3A%2F%2Fwww.vio.com%2FHotel%2FSearch%3FcheckIn%3D2027-01-08%26checkOut%3D2027-01-10%26currency%3DUSD%26forceCurrenc…"
    },
    {
      "provider": "dealbase.com",
      "pricePerNight": 62.27,
      "totalPrice": 124.54,
      "pricePerNightText": "$62",
      "totalPriceText": "$125",
      "pricePerNightWithTaxes": 79.63,
      "totalPriceWithTaxes": 159.26,
      "isOfficialSite": false,
      "url": "https://deals.dealbase.com/?sig=d24b78db5ff27b2a7633c125e8c1eb65fcdd29bfbe8d2468da3702f8e475011131373338383435313339&turl=https%3A%2F%2Fwww.dealbase.com%2FHotel%2FSearch%3FcheckIn%3D2027-01-08%26checkOut%3D2027-01-10%26currency%3DUSD%26forc…"
    },
    {
      "provider": "Super.com",
      "pricePerNight": 73.37,
      "totalPrice": 146.74,
      "pricePerNightText": "$73",
      "totalPriceText": "$147",
      "pricePerNightWithTaxes": 79,
      "totalPriceWithTaxes": 157.99,
      "isOfficialSite": false,
      "url": "https://www.super.com/travel/transition/?data=price=105.42%26total_price=115.96%26retail_price=157.02%26retail_total_price=172.72%26surcharge=31.99%26request_id=13633031058720049152%26ps=22273116%26pb=0-slAkZlDjP06IhVxwa_7G23p3feIC79ImTdc3c…"
    }
  ],
  "providersCount": 25,
  "cheapestProvider": "Vio.com",
  "cheapestPrice": 62.27,
  "cheapestTotalPrice": 124.54,
  "amenities": [
    "Enjoy local produce at the buffet breakfast and a Boutique Gourmande for snacks.",
    "Pets allowed Additional charge"
  ],
  "about": "Set among shops and eateries on a tree-lined commercial street, this informal hotel is a 5-minute walk from a metro station and a 13-minute walk from Saint-Ouen flea market. The straightforward rooms come with free Wi-Fi, marble bathrooms a…",
  "otherRatings": [
    {
      "source": "all.accor.com",
      "rating": 4.1,
      "maxRating": 5,
      "reviewsCount": 1501
    },
    {
      "source": "Trip.com",
      "rating": 4.1,
      "maxRating": 5,
      "reviewsCount": 88
    }
  ],
  "checkIn": "2027-01-08",
  "checkOut": "2027-01-10",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChkI1Zi7lM318-AEGg0vZy8xMWM2dzI2OXNiEAE/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6w8QARgIEgcI6w8QARgKGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-18T16:03:45Z"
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
