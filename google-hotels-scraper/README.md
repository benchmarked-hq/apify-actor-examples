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
  "name": "Glint Paris",
  "entityId": "ChcIhPDt-4LWsolAGgsvZy8xdjZsNnQ2bRAB",
  "googleHotelId": "13142714882844172186",
  "featureId": "0x47e66e67ab78db57:0x4012cab02f7b7804",
  "latitude": 48.888618699999995,
  "longitude": 2.3498362,
  "hotelClass": null,
  "hotelClassText": null,
  "rating": 4.5,
  "reviewsCount": 3404,
  "ratingDistribution": {
    "1": 102,
    "2": 79,
    "3": 190,
    "4": 631,
    "5": 2402
  },
  "checkInTime": "3:00 PM",
  "checkOutTime": "11:00 AM",
  "description": "Modern rooms & suites, some with garden views, in a hip property offering a wine bar & a brasserie.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AABkmLfN4Ii9AqxrcnxEmEEg1DOTg6ir4tYfrpDoH4qSpiAa7KyQxfq-iq5d-QYEp6UIORwLi7NizWgvMywldIYS4YUqSIP2c3qv1IFWQbaBpLy9g3RtryRyoA3T5vwbQLV7R-D-516LI94JeLWI=s150-w92-h150-n-k-no",
  "countryCode": "FR",
  "address": "66 Bd Barbès, 75018 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "https://www.glint-stay.com/",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AABkmLfN4Ii9AqxrcnxEmEEg1DOTg6ir4tYfrpDoH4qSpiAa7KyQxfq-iq5d-QYEp6UIORwLi7NizWgvMywldIYS4YUqSIP2c3qv1IFWQbaBpLy9g3RtryRyoA3T5vwbQLV7R-D-516LI94JeLWI=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLcvIWHBK0O8xiclycrHHZFDoLIhqYZcaaUtgxH1-_QPd41sOApfsLSo099pvBmU7QHR0FozddyxR-kqpTPuLspEd3Z6ijmCAfejRbeXnizZtfhL5vW0Ll0cN3xHTX9gd9FS1e-JfQxQO54-=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLeRrrUX5GYaQeHdIwHjs4OtKVhG02i_SxYZRf3wihttPPhc97iNPOvDD8FPn7P7SHylCi2GMjW2x0_cW1PtZZsyix0wpYHfX9C94onDhkFD5xrc4fBjVQ5GAmyEv5le1MovcCVCCBMCdXY=s287-w287-h192-n-k-no-v1"
  ],
  "deal": "45% less than usual",
  "dealPercentBelowUsual": 45,
  "isGreatDeal": true,
  "lowestPriceWithTaxesText": "$66",
  "lowestTotalPriceWithTaxes": 132.41,
  "taxesAndFees": 11.23,
  "reviewAspects": [
    {
      "aspect": "Bar or lounge",
      "mentions": 63,
      "positive": 57,
      "negative": 3
    },
    {
      "aspect": "Safety",
      "mentions": 45,
      "positive": 19,
      "negative": 23
    },
    {
      "aspect": "Service",
      "mentions": 252,
      "positive": 232,
      "negative": 17
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Basilique du Sacré-Cœur de Montmartre",
      "time": "11 min"
    },
    {
      "name": "Montmartre",
      "time": "11 min"
    },
    {
      "name": "Louvre Museum",
      "time": "28 min"
    }
  ],
  "lowestPricePerNight": 60.59,
  "lowestPriceText": "$61",
  "currency": "USD",
  "placeId": "ChIJV9t4q2du5kcRBHh7L7DKEkA",
  "prices": [
    {
      "provider": "Hostelworld",
      "pricePerNight": 60.59,
      "totalPrice": 121.18,
      "pricePerNightText": "$61",
      "totalPriceText": "$121",
      "pricePerNightWithTaxes": 66.21,
      "totalPriceWithTaxes": 132.41,
      "isOfficialSite": false,
      "url": "https://www.hostelworld.com/pwa/hosteldetails.php/338413?from=2026-12-27&to=2026-12-29&HostelNumber=338413&guests=2&Type=0&aff2=US_x_desktop&utm_medium=metasearch&utm_source=googlehotelfinder&utm_content=hpa_27_12_2026_2_localuniversal_3384…"
    },
    {
      "provider": "Booking.com",
      "pricePerNight": 61.43,
      "totalPrice": 122.86,
      "pricePerNightText": "$61",
      "totalPriceText": "$123",
      "pricePerNightWithTaxes": 73.2,
      "totalPriceWithTaxes": 146.4,
      "isOfficialSite": false,
      "url": "https://www.booking.com/searchresults.en.html?dest_id=237896&highlighted_hotels=237896&dest_type=hotel&checkin=2026-12-27&checkout=2026-12-29&group_adults=2&req_adults=2&show_room=23789610_379851065_2_2_0&lang=en&selected_currency=USD&exrt=…"
    },
    {
      "provider": "Super.com",
      "pricePerNight": 89.21,
      "totalPrice": 178.42,
      "pricePerNightText": "$89",
      "totalPriceText": "$178",
      "pricePerNightWithTaxes": 97.56,
      "totalPriceWithTaxes": 195.13,
      "isOfficialSite": false,
      "url": "https://www.super.com/travel/transition/?data=price=154.37%26total_price=169.8%26surcharge=10.39%26request_id=10433491148677361664%26ps=125358856027%26pb=0-slAkZlDjP06IhVxwa_7HB6CKibZNQHa3Pr9IB6EmBISRJGDMNIlZSEqN2qNmAn1nDK7kqE8FM4GU36XX08OV…"
    }
  ],
  "providersCount": 19,
  "cheapestProvider": "Hostelworld",
  "cheapestPrice": 60.59,
  "cheapestTotalPrice": 121.18,
  "amenities": null,
  "about": "On a tree-lined street with shops in the artsy Montmartre district, this trendy hotel is 4 minutes’ walk from Château Rouge metro station and 14 minutes’ walk from the iconic 1912 Sacré–Coeur church. The modern rooms have Wi-Fi access and f…",
  "otherRatings": null,
  "checkIn": "2026-12-27",
  "checkOut": "2026-12-29",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChcIhPDt-4LWsolAGgsvZy8xdjZsNnQ2bRAB/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6g8QDBgbEgcI6g8QDBgdGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-06T12:19:49Z"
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
