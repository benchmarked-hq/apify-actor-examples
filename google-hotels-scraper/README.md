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
  "name": "Hôtel d'Orsay",
  "entityId": "ChgI2ajtweSK7ZPpARoLL2cvMXR2M21fZnAQAQ",
  "googleHotelId": "10647658413095380113",
  "featureId": "0x47e66e2b387f7fbb:0xe927b456483b5459",
  "latitude": 48.860389,
  "longitude": 2.323112,
  "hotelClass": 4,
  "hotelClassText": "4-star tourist hotel",
  "rating": 4.8,
  "reviewsCount": 890,
  "ratingDistribution": {
    "1": 17,
    "2": 5,
    "3": 14,
    "4": 100,
    "5": 754
  },
  "checkInTime": "2:00 PM",
  "checkOutTime": "12:00 PM",
  "description": "Sophisticated hotel in 2 buildings from the 18th-century, offering polished rooms with free Wi-Fi.",
  "thumbnail": "https://lh3.googleusercontent.com/grass-proxy/AJKnRAAbIYsjJo1leaF0zmvbNUCQjyhO0oDd3Ospva9obflQcIL4vIihvcKekdUYsrZ7bkN6KUyvtPF6aq6CEFY28ZonTylD8zYMLeo9EJBJkGOR2AMXEQy9nL-OA6VU2tX61Tyvc9EQ5WOqjZPF-pgR-koVhVaI-dKkFwNkUgU94ujN3W8XPRifyCUnaq4aQw…",
  "countryCode": "FR",
  "address": "93 Rue de Lille, 75007 Paris, France",
  "phone": "<hidden in this sample>",
  "website": "https://www.esprit-de-france.com/fr/hotels/hotel-d-orsay?utm_source=google&utm_medium=gmb&utm_campaign=fiche",
  "isVacationRental": false,
  "images": [
    "https://lh3.googleusercontent.com/grass-proxy/AJKnRAAbIYsjJo1leaF0zmvbNUCQjyhO0oDd3Ospva9obflQcIL4vIihvcKekdUYsrZ7bkN6KUyvtPF6aq6CEFY28ZonTylD8zYMLeo9EJBJkGOR2AMXEQy9nL-OA6VU2tX61Tyvc9EQ5WOqjZPF-pgR-koVhVaI-dKkFwNkUgU94ujN3W8XPRifyCUnaq4aQw…",
    "https://lh3.googleusercontent.com/grass-cs/AL4_8Whlgbp4PvbaTMuYsljs9dvYhit2NyGQg36Cp7k4fId9kexwR1lyyjVN1eE0UNb-OM7WKKaRY6xAbOz3a0wvu8PNRe_sWPFxXkg2fcjdo35Hx82P6jHPmvvmIlu0cZfMT_2a8nSZ6SBHGnvJ=s287-w287-h192-n-k-no-v1",
    "https://lh3.googleusercontent.com/grass-proxy/AJKnRACvBPDtJXFvZPwa1ZCTmQaVGU9xQpnGx-XDxbRLBebUXtx3t_VcN6u9PfIlwN1IVKS9SKLXyDHYsT5B9hFntc03aKfhjWctTivL3EtXbkstnlFxlUbnWQ3QHS1tv_Van5QuJuYr7762BRmvD-puUcuF_8WkLbybSV12L4FzoochfjuqYyOhTIl18aw-Ri…"
  ],
  "deal": null,
  "dealPercentBelowUsual": null,
  "isGreatDeal": null,
  "lowestPriceWithTaxesText": "$243",
  "lowestTotalPriceWithTaxes": 486.81,
  "taxesAndFees": 77.14,
  "reviewAspects": [
    {
      "aspect": "Service",
      "mentions": 185,
      "positive": 177,
      "negative": 5
    },
    {
      "aspect": "Location",
      "mentions": 159,
      "positive": 149,
      "negative": 4
    },
    {
      "aspect": "Property",
      "mentions": 175,
      "positive": 164,
      "negative": 8
    }
  ],
  "nearbyPlaces": [
    {
      "name": "Musée d'Orsay",
      "time": "2 min"
    },
    {
      "name": "Louvre Museum",
      "time": "8 min"
    },
    {
      "name": "Eiffel Tower",
      "time": "9 min"
    }
  ],
  "lowestPricePerNight": 204.84,
  "lowestPriceText": "$205",
  "currency": "USD",
  "placeId": "ChIJu39_OCtu5kcRWVQ7SFa0J-k",
  "prices": [
    {
      "provider": "Tripadvisor.com",
      "pricePerNight": 204.84,
      "totalPrice": 409.67,
      "pricePerNightText": "$205",
      "totalPriceText": "$410",
      "pricePerNightWithTaxes": 243.41,
      "totalPriceWithTaxes": 486.81,
      "isOfficialSite": false,
      "url": "https://www.tripadvisor.com/HotelHighlight?detail=235593&m=66081&staydates=2027_01_07_2027_01_09&uguests=1_2_&supdv=desktop&supbl=localuniversal&supkl=default&supuc=US&supul=en&supia=0&supip=0&supmb=BcFtu4vY2yE01N9sL5z8PM3lySFcmw6n1yB9Ao3Es…"
    },
    {
      "provider": "Vio.com",
      "pricePerNight": 208.67,
      "totalPrice": 417.34,
      "pricePerNightText": "$209",
      "totalPriceText": "$417",
      "pricePerNightWithTaxes": 247.09,
      "totalPriceWithTaxes": 494.19,
      "isOfficialSite": false,
      "url": "https://deals.vio.com/?sig=73aca13c7f952d2641c156f3e69125e1eb497c325f122828ee5aa8797168b9a12d32303331333438363233&turl=https%3A%2F%2Fwww.vio.com%2FHotel%2FSearch%3FcheckIn%3D2027-01-07%26checkOut%3D2027-01-09%26currency%3DUSD%26forceCurrenc…"
    },
    {
      "provider": "goseek.com",
      "pricePerNight": 208.67,
      "totalPrice": 417.34,
      "pricePerNightText": "$209",
      "totalPriceText": "$417",
      "pricePerNightWithTaxes": 247.09,
      "totalPriceWithTaxes": 494.19,
      "isOfficialSite": false,
      "url": "https://deals.goseek.com/?sig=34c47a49c3e8320dca5a5dda0da2a460c1bc23afde972e2894a4ff0b6052fb53383131303836353931&turl=https%3A%2F%2Fwww.goseek.com%2FHotel%2FSearch%3FcheckIn%3D2027-01-07%26checkOut%3D2027-01-09%26currency%3DUSD%26forceCurre…"
    }
  ],
  "providersCount": 21,
  "cheapestProvider": "Tripadvisor.com",
  "cheapestPrice": 204.84,
  "cheapestTotalPrice": 409.67,
  "amenities": [
    "If you'd prefer to slowly wake up in the privacy of your room, opt for our continental breakfast room service."
  ],
  "about": "Comprised of 2 stately 18th-century buildings, this refined, upscale hotel is 2 minutes' walk from Musée d'Orsay, 3 minutes' walk from the Assemblée National metro stop and 1.1 km from the Musée du Louvre. Sophisticated rooms feature satell…",
  "otherRatings": [
    {
      "source": "Tripadvisor",
      "rating": 4.7,
      "maxRating": 5,
      "reviewsCount": 1627
    },
    {
      "source": "Tripadvisor",
      "rating": 5,
      "maxRating": 5,
      "reviewsCount": 1
    }
  ],
  "checkIn": "2027-01-07",
  "checkOut": "2027-01-09",
  "nights": 2,
  "adults": 2,
  "searchLocation": "Paris",
  "googleUrl": "https://www.google.com/travel/hotels/entity/ChgI2ajtweSK7ZPpARoLL2cvMXR2M21fZnAQAQ/prices?hl=en-US&gl=us&ts=CAESCgoCCAMKAggDEAAaIAoCGgASGhIUCgcI6w8QARgHEgcI6w8QARgJGAIyAhAAKgkKBToDVVNEGgA",
  "scrapedAt": "2026-12-17T16:04:48Z"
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
