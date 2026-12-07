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
  "name": "Hôtel Villa d'Estrées - Saint-Germain-des-Prés",
  "entityId": "ChgIwtuFnP394JKoARoLL2cvMXRkNjk1aGMQAQ",
  "googleHotelId": "7893940481405111304",
  "featureId": "0x47e671de4bc085a9:0xa82583efd3816dc2",
  "latitude": 48.853508899999994,
  "longitude": 2.3425787,
  "hotelClass": 4,
  "hotelClassText": "4-star tourist hotel",
  "rating": 4.5,
  "reviewsCount": 135,
  "ratingDistribution": {
    "1": 4,
    "2": 4,
    "3": 6,
    "4": 21,
    "5": 100
  },
  "checkInTime": "2:00 PM",
  "checkOutTime": "11:00 AM",
  "description": "Refined rooms & suites with free Wi-Fi in a 17th-century building, plus an elegant bistro.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AABkmLcH_HjCRGoslr13yiM5nuYzHtaasjJw6eZ9ehxcldI0rx-FYp-1SVuC5ss_4dCmRlTJhYVP68Tl5NBbNVe5Smle2t0Ce44ag66B5X6D6Hpcx_FZBp_BeEJdbjkVdltsxIqZFTHc=s150-w92-h150-n-k-no",
  "countryCode": "FR",
  "address": "17 Rue Gît-le-Cœur, 75006 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "http://www.villadestrees.com/",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AABkmLcH_HjCRGoslr13yiM5nuYzHtaasjJw6eZ9ehxcldI0rx-FYp-1SVuC5ss_4dCmRlTJhYVP68Tl5NBbNVe5Smle2t0Ce44ag66B5X6D6Hpcx_FZBp_BeEJdbjkVdltsxIqZFTHc=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLfPP7zLVjLw6E5t3yelkljZykzY5Thjvw8m94cLD3m4hazKdttTGXkWU5gNWCA08BPuxTT4rci4ZcjVclTEoJVnDxKFfIjKVhzr65FGTN-NawflzT37SRyRMCx7PXHpMTyX5wdP=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLePtZN9rPiaD-BwnWkQvWzageNR-0WtpzCytqOXlcj-QvjRyIgdf0YWbm3VjMDNQy2nMqeXeCwDUM-_IKjmxYgSbS7pGm758jO7dWWCspOR1Z3woUby8ijkdrgbOUWpIWRKHBuu=s287-w287-h192-n-k-no-v1"
  ],
  "deal": "23% less than usual",
  "dealPercentBelowUsual": 23,
  "isGreatDeal": false,
  "lowestPriceWithTaxesText": "$286",
  "lowestTotalPriceWithTaxes": 571.29,
  "taxesAndFees": 51.94,
  "reviewAspects": [
    {
      "aspect": "Nightlife",
      "mentions": 5,
      "positive": 3,
      "negative": 1
    },
    {
      "aspect": "Location",
      "mentions": 43,
      "positive": 40,
      "negative": 1
    },
    {
      "aspect": "Service",
      "mentions": 45,
      "positive": 43,
      "negative": 1
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Notre-Dame Cathedral of Paris",
      "time": "6 min"
    },
    {
      "name": "Louvre Museum",
      "time": "10 min"
    },
    {
      "name": "Musée d'Orsay",
      "time": "6 min"
    }
  ],
  "lowestPricePerNight": 259.68,
  "lowestPriceText": "$260",
  "currency": "USD",
  "placeId": "ChIJqYXAS95x5kcRwm2B0--DJag",
  "prices": [
    {
      "provider": "Agoda",
      "pricePerNight": 259.68,
      "totalPrice": 519.35,
      "pricePerNightText": "$260",
      "totalPriceText": "$519",
      "pricePerNightWithTaxes": 285.64,
      "totalPriceWithTaxes": 571.29,
      "isOfficialSite": false,
      "url": "https://www.agoda.com/partners/partnersearch.aspx?site_id=1917614&CkInDay=28&CkInMonth=12&CkInYear=2026&CkOutDay=30&campaignid=&CkOutMonth=12&CkOutYear=2026&SearchDateType=default&NumberOfAdults=2&LT=21&NumberOfChildren=0&childages=&NumberO…"
    },
    {
      "provider": "Super.com",
      "pricePerNight": 277.59,
      "totalPrice": 555.18,
      "pricePerNightText": "$278",
      "totalPriceText": "$555",
      "pricePerNightWithTaxes": 303.51,
      "totalPriceWithTaxes": 607.03,
      "isOfficialSite": false,
      "url": "https://www.super.com/travel/transition/?data=price=478.5%26total_price=526.35%26surcharge=34.12%26request_id=13659360702917003264%26ps=1666741866%26pb=0-slAkZlDjP06IhVxwa_7EkYjNnRv86jHQWMIK0ykaJ6AqSwL6VvStUk_Fh0rPxHP-IaJjGArhDy4512-4jbxS6E…"
    },
    {
      "provider": "goseek.com",
      "pricePerNight": 280.25,
      "totalPrice": 560.5,
      "pricePerNightText": "$280",
      "totalPriceText": "$561",
      "pricePerNightWithTaxes": 324.45,
      "totalPriceWithTaxes": 648.91,
      "isOfficialSite": false,
      "url": "https://deals.goseek.com/?sig=34c47a49c3e8320dca5a5dda0da2a460c1bc23afde972e2894a4ff0b6052fb53383131303836353931&turl=https%3A%2F%2Fwww.goseek.com%2FHotel%2FSearch%3FcheckIn%3D2026-12-28%26checkOut%3D2026-12-30%26currency%3DUSD%26forceCurre…"
    }
  ],
  "providersCount": 14,
  "cheapestProvider": "Agoda",
  "cheapestPrice": 259.68,
  "cheapestTotalPrice": 519.35,
  "amenities": [
    "Breakfast is served as a buffet from 7.30am to 10.30am (room service on request)."
  ],
  "about": "A block from Saint-Michel metro station, this upscale hotel in a 17th-century building is an 8-minute walk from the Cathédrale Notre-Dame de Paris and 1.5 km from the Musée du Louvre. The refined rooms feature sitting areas with pull-out so…",
  "otherRatings": [
    {
      "source": "Tripadvisor",
      "rating": 4.6,
      "maxRating": 5,
      "reviewsCount": 673
    }
  ],
  "checkIn": "2026-12-28",
  "checkOut": "2026-12-30",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChgIwtuFnP394JKoARoLL2cvMXRkNjk1aGMQAQ/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6g8QDBgcEgcI6g8QDBgeGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-07T07:57:36Z"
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
