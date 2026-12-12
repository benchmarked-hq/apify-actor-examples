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
  "name": "Nouvel Hotel Eiffel - Paris",
  "entityId": "ChcIoNnl5o3I--xnGgsvZy8xdGN4ajIzcBAB",
  "googleHotelId": "9777707536576292766",
  "featureId": "0x47e6703bb5abfe17:0x67d9ee40dcd96ca0",
  "latitude": 48.8433655,
  "longitude": 2.3067457,
  "hotelClass": 3,
  "hotelClassText": "3-star tourist hotel",
  "rating": 4.1,
  "reviewsCount": 756,
  "ratingDistribution": {
    "1": 60,
    "2": 29,
    "3": 68,
    "4": 198,
    "5": 401
  },
  "checkInTime": "2:30 PM",
  "checkOutTime": "11:00 AM",
  "description": "Straightforward hotel offering unassuming rooms with free Wi-Fi, plus a guest lounge.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-cs/AABkmLcEGES9sOAcf1EbUeuHWLi_8oVNV_v_Vyf2YdmBxI-fkfrHBC3cLxHZh4eCH2nT8vms0c2Sjr3W2ag-915prg1CAooTyhUy4Kh5-0Nre4TBGwmLK5DDX0-eYn23ygUQLx-SEBuXtLg7pUFT=s150-w92-h150-n-k-no",
  "countryCode": "FR",
  "address": "5 Rue des Volontaires, 75015 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "https://www.nouvelhoteleiffelparis.com/",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-cs/AABkmLcEGES9sOAcf1EbUeuHWLi_8oVNV_v_Vyf2YdmBxI-fkfrHBC3cLxHZh4eCH2nT8vms0c2Sjr3W2ag-915prg1CAooTyhUy4Kh5-0Nre4TBGwmLK5DDX0-eYn23ygUQLx-SEBuXtLg7pUFT=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLep67rpNiWCpELBeIVUp85t_WrXDUwvn-WAQnQzDpzzvAFi-JJnm6XjVRrM-yKiEsXBp0bMLMstXDfOA98Ppxif9JohMqe1W69ZOcW5qJaBZagZIJ-YcSEvijO6x2-ldbu5DR_Y1QjrbFBh=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-cs/AABkmLchY5YnNRtLwTO76wcTIzdgu6MXXE53XbHdeSUMFE2fp8qonYSNPFlU96UScJkxCFg3azhHgt7ZiX3ZklxdiF1zGDUWU-pS6RTQDY97mT6S6FXhWSSqVENiPU3VtlbWaXjMmpz4Wgy2pxLG=s287-w287-h192-n-k-no-v1"
  ],
  "deal": "38% less than usual",
  "dealPercentBelowUsual": 38,
  "isGreatDeal": true,
  "lowestPriceWithTaxesText": "$83",
  "lowestTotalPriceWithTaxes": 166.8,
  "taxesAndFees": 37.76,
  "reviewAspects": [
    {
      "aspect": "Property",
      "mentions": 80,
      "positive": 46,
      "negative": 23
    },
    {
      "aspect": "Service",
      "mentions": 70,
      "positive": 53,
      "negative": 15
    },
    {
      "aspect": "Location",
      "mentions": 58,
      "positive": 46,
      "negative": 6
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Eiffel Tower",
      "time": "11 min"
    },
    {
      "name": "Musée d'Orsay",
      "time": "14 min"
    },
    {
      "name": "Louvre Museum",
      "time": "16 min"
    }
  ],
  "lowestPricePerNight": 76.95,
  "lowestPriceText": "$77",
  "currency": "USD",
  "placeId": "ChIJF_6rtTtw5kcRoGzZ3EDu2Wc",
  "prices": [
    {
      "provider": "Super.com",
      "pricePerNight": 76.95,
      "totalPrice": 153.9,
      "pricePerNightText": "$77",
      "totalPriceText": "$154",
      "pricePerNightWithTaxes": 83.4,
      "totalPriceWithTaxes": 166.8,
      "isOfficialSite": false,
      "url": "https://www.super.com/travel/transition/?data=price=119.65%26total_price=131.61%26retail_price=208.29%26retail_total_price=229.12%26surcharge=23.05%26request_id=9277451064515653632%26ps=2302092143%26pb=0-slAkZlDjP06IhVxwa_7JndjBX9y7i8s_j1q8…"
    },
    {
      "provider": "Agoda",
      "pricePerNight": 81.02,
      "totalPrice": 162.04,
      "pricePerNightText": "$81",
      "totalPriceText": "$162",
      "pricePerNightWithTaxes": 101.06,
      "totalPriceWithTaxes": 202.12,
      "isOfficialSite": false,
      "url": "https://www.agoda.com/partners/partnersearch.aspx?site_id=1917614&CkInDay=02&CkInMonth=01&CkInYear=2027&CkOutDay=04&campaignid=&CkOutMonth=01&CkOutYear=2027&SearchDateType=default&NumberOfAdults=2&LT=21&NumberOfChildren=0&childages=&NumberO…"
    },
    {
      "provider": "Vio.com",
      "pricePerNight": 84.58,
      "totalPrice": 169.16,
      "pricePerNightText": "$85",
      "totalPriceText": "$169",
      "pricePerNightWithTaxes": 104.43,
      "totalPriceWithTaxes": 208.87,
      "isOfficialSite": false,
      "url": "https://deals.vio.com/?sig=73aca13c7f952d2641c156f3e69125e1eb497c325f122828ee5aa8797168b9a12d32303331333438363233&turl=https%3A%2F%2Fwww.vio.com%2FHotel%2FSearch%3FcheckIn%3D2027-01-02%26checkOut%3D2027-01-04%26currency%3DUSD%26forceCurrenc…"
    }
  ],
  "providersCount": 21,
  "cheapestProvider": "Super.com",
  "cheapestPrice": 76.95,
  "cheapestTotalPrice": 153.9,
  "amenities": [
    "Every morning, a buffet breakfast is served on site, and our multilingual team is there to help you plan your days."
  ],
  "about": "A 3-minute walk from Volontaires metro station, this casual hotel in the 15th arr. is 2 km from the museums and monuments at Hôtel des Invalides, and 2.3 km from the Jardin du Luxembourg. The straightforward rooms come with complimentary Wi…",
  "otherRatings": [
    {
      "source": "Tripadvisor",
      "rating": 4.1,
      "maxRating": 5,
      "reviewsCount": 286
    },
    {
      "source": "Trip.com",
      "rating": 4.4,
      "maxRating": 5,
      "reviewsCount": 129
    }
  ],
  "checkIn": "2027-01-02",
  "checkOut": "2027-01-04",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChcIoNnl5o3I--xnGgsvZy8xdGN4ajIzcBAB/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6w8QARgCEgcI6w8QARgEGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-12T05:32:46Z"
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
