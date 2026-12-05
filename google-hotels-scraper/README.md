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
  "name": "HOTEL REGENCE PARIS",
  "entityId": "ChcI0-eS2t7c6PdJGgsvZy8xdGdkc2Z0bhAB",
  "googleHotelId": "10456393617800241417",
  "featureId": "0x47e66e45ebad671f:0x49efa2e5eb44b3d3",
  "latitude": 48.882131099999995,
  "longitude": 2.3257985,
  "hotelClass": null,
  "hotelClassText": null,
  "rating": 3.1,
  "reviewsCount": 169,
  "ratingDistribution": {
    "1": 45,
    "2": 21,
    "3": 27,
    "4": 21,
    "5": 55
  },
  "checkInTime": "3:30 PM",
  "checkOutTime": "12:00 PM",
  "description": "Traditional rooms with free WiFi & small balconies, in a 19th-century townhouse property.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AABkmLcl-RxvZp_00ZqqdokchVzrQfGTpnV9wLeJdLRx1C-WcRBoKR9yD8VXEFjiLu85_cE-cVVB0T4ctE3W6uIXthbfH6j8_7S2jZZgklpHl5uC6DBgxzp5bzETQ3HJpnusAQJ6KW_V=s150-w92-h150-n-k-no",
  "countryCode": "FR",
  "address": "33 Rue de Saint-Pétersbourg, 75008 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "http://www.leregencehotel.com/",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AABkmLcl-RxvZp_00ZqqdokchVzrQfGTpnV9wLeJdLRx1C-WcRBoKR9yD8VXEFjiLu85_cE-cVVB0T4ctE3W6uIXthbfH6j8_7S2jZZgklpHl5uC6DBgxzp5bzETQ3HJpnusAQJ6KW_V=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLfeMcsChpEofNaUDbaeJ8r4qztTx7zy8dpHm9vGEWeAXskzZ--rBEylNXrb6MvWfFNYtVUUgmhlV_Ws20ybbSOS4CTaBc6-4SKpAQE28vbi95chXHIfHIGMyMUguwxHiLneQ8jkq8HPbEA=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLeQMs8SVIf097buAo004c_uDXNwPD9O4nD4QSoui5IST9YfGQoUG7ngt44XrAdujGCSMg13GstO0xE2eshBlxR8gAjW6fNV8ulvlv2bPmTegJ9VW4QIAfa0HtGtRUMR91FHcrpBQQ=s287-w287-h192-n-k-no-v1"
  ],
  "deal": "29% less than usual",
  "dealPercentBelowUsual": 29,
  "isGreatDeal": true,
  "lowestPriceWithTaxesText": "$86",
  "lowestTotalPriceWithTaxes": 171.49,
  "taxesAndFees": 15.58,
  "reviewAspects": [
    {
      "aspect": "Room amenities",
      "mentions": 12,
      "positive": 3,
      "negative": 7
    },
    {
      "aspect": "Accessibility",
      "mentions": 5,
      "positive": 0,
      "negative": 5
    },
    {
      "aspect": "Property",
      "mentions": 20,
      "positive": 10,
      "negative": 9
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Basilique du Sacré-Cœur de Montmartre",
      "time": "10 min"
    },
    {
      "name": "Louvre Museum",
      "time": "15 min"
    },
    {
      "name": "Arc de Triomphe",
      "time": "10 min"
    }
  ],
  "lowestPricePerNight": 77.95,
  "lowestPriceText": "$78",
  "currency": "USD",
  "placeId": "ChIJH2et60Vu5kcR07NE6-Wi70k",
  "prices": [
    {
      "provider": "Agoda",
      "pricePerNight": 77.95,
      "totalPrice": 155.91,
      "pricePerNightText": "$78",
      "totalPriceText": "$156",
      "pricePerNightWithTaxes": 85.74,
      "totalPriceWithTaxes": 171.49,
      "isOfficialSite": false,
      "url": "https://www.agoda.com/partners/partnersearch.aspx?site_id=1917614&CkInDay=26&CkInMonth=12&CkInYear=2026&CkOutDay=28&campaignid=&CkOutMonth=12&CkOutYear=2026&SearchDateType=default&NumberOfAdults=2&LT=21&NumberOfChildren=0&childages=&NumberO…"
    },
    {
      "provider": "Vio.com",
      "pricePerNight": 79.99,
      "totalPrice": 159.98,
      "pricePerNightText": "$80",
      "totalPriceText": "$160",
      "pricePerNightWithTaxes": 87.68,
      "totalPriceWithTaxes": 175.37,
      "isOfficialSite": false,
      "url": "https://deals.vio.com/?sig=73aca13c7f952d2641c156f3e69125e1eb497c325f122828ee5aa8797168b9a12d32303331333438363233&turl=https%3A%2F%2Fwww.vio.com%2FHotel%2FSearch%3FcheckIn%3D2026-12-26%26checkOut%3D2026-12-28%26currency%3DUSD%26forceCurrenc…"
    },
    {
      "provider": "Etrip.net",
      "pricePerNight": 79.99,
      "totalPrice": 159.98,
      "pricePerNightText": "$80",
      "totalPriceText": "$160",
      "pricePerNightWithTaxes": 87.68,
      "totalPriceWithTaxes": 175.37,
      "isOfficialSite": false,
      "url": "https://deals.etrip.net/?sig=e9cc68956712e1e5d60f579a67e54afadd83f5d631dc9782cc50d47864de2f2c2d32303330363031313335&turl=https%3A%2F%2Fsearch.etrip.net%2FHotel%2FSearch%3FcheckIn%3D2026-12-26%26checkOut%3D2026-12-28%26currency%3DUSD%26force…"
    }
  ],
  "providersCount": 15,
  "cheapestProvider": "Agoda",
  "cheapestPrice": 77.95,
  "cheapestTotalPrice": 155.91,
  "amenities": null,
  "about": "In the 8th arr., in a 19th-century townhouse, this subdued hotel is a 3-minute walk from Place de Clichy metro station, 12 minutes from Gare Saint-Lazare (metro and main-line train station), and 1.4 km from Montmartre. Traditional, double-g…",
  "otherRatings": [
    {
      "source": "Priceline",
      "rating": 4.69,
      "maxRating": 10,
      "reviewsCount": 16
    },
    {
      "source": "Tripadvisor",
      "rating": 3.3,
      "maxRating": 5,
      "reviewsCount": 152
    },
    {
      "source": "Trip.com",
      "rating": 3.9,
      "maxRating": 5,
      "reviewsCount": 56
    }
  ],
  "checkIn": "2026-12-26",
  "checkOut": "2026-12-28",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChcI0-eS2t7c6PdJGgsvZy8xdGdkc2Z0bhAB/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6g8QDBgaEgcI6g8QDBgcGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-05T05:31:16Z"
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
