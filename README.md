# Apify actor examples by Benchmarked

<p><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/examples-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/examples-light.png" alt="Apify actor examples: 42 actors in 7 categories, curl, Python and JavaScript" width="920"></picture></p>

Copy-paste examples for the [Benchmarked actors on the Apify Store](https://apify.com/benchmarked): a working input, a sample of the output and the call in curl, Python and JavaScript.

## Run one in 30 seconds

You need a free [Apify](https://apify.com) account and its API token (Console > Settings > API & Integrations).

```bash
git clone https://github.com/benchmarked-hq/apify-actor-examples.git
cd apify-actor-examples/indeed-jobs-scraper
export APIFY_TOKEN=<YOUR_API_TOKEN>
./run.sh
```

Edit `input.json` to change what it collects. Same call in Python: `pip install apify-client && python run.py`; in JavaScript: `npm install apify-client && node run.mjs`.
You pay per result, on your own Apify account; the price is in each folder and on the actor's Apify page.

## Find an actor

42 actors in 7 categories. Open a category, then the actor's folder: `input.json`, `sample-output.json`, `run.sh` / `run.py` / `run.mjs`, an `n8n-workflow.json` to import, and a README with the measured numbers, the price, the limits and the Make / Zapier steps.

<details>
<summary><b>Jobs</b> · 9 actors</summary>

| Actor | What you get | Price per 1,000 | vs most used alternative |
|---|---|---|---|
| [APEC & HelloWork Jobs Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/apec-hellowork-jobs-scraper) | Title, company, salary min/max, contract (CDI/CDD), remote, posted date, full description. | $0.60 | −25% |
| [Arbeitsagentur Jobs Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/arbeitsagentur-jobs-scraper) | German jobs with salary, full description, employer, address + GPS, working time, contract. | $0.50 | −37% |
| [Career Site Jobs Scraper (Greenhouse, Lever, Ashby, Workday)](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/career-site-jobs-scraper) | Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Workday in one schema, salary + description. | $0.50 | −96% |
| [Indeed Jobs Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/indeed-jobs-scraper) | Title, company, rating, salary min/max, job type, remote, posted date, full description. 58 countries. | $0.08 | −20% |
| [Naukri Jobs Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/naukri-jobs-scraper) | Salary, experience, skills, company rating, work mode, apply link. | $0.30 | −25% |
| [Reed Jobs Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/reed-jobs-scraper) | Title, company, salary min/max/period, location, contract type, remote, posted and expiry dates. UK. | $0.18 | −64% |
| [Remote Jobs Aggregator](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/remote-jobs-aggregator) | Remote jobs from 5 boards (Himalayas, Jobicy, RemoteOK, We Work Remotely, Working Nomads), de-duplicated, salary as numbers, time zones. | $0.50 | −75% |
| [SEEK Jobs Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/seek-jobs-scraper) | Salary, advertiser, location, classification, work type, full description. | $0.40 | −80% |
| [StepStone Jobs Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/stepstone-jobs-scraper) | Title, company, location, date, home office, full description. | $0.30 | −25% |

</details>

<details>
<summary><b>E-commerce</b> · 9 actors</summary>

| Actor | What you get | Price per 1,000 | vs most used alternative |
|---|---|---|---|
| [AliExpress Product Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/aliexpress-product-scraper) | Price, original price, discount, rating, sold count, images. Add-on: variants, shipping, store. | $0.50 | −80% |
| [Amazon Best Sellers Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/amazon-bestsellers-scraper) | Best Sellers, New Releases, Movers & Shakers, Most Wished For: rank, ASIN, price, rating, top 100, subcategories. | $0.80 | −86% |
| [Amazon Product Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/amazon-product-scraper) | Price, list price, rating, seller, bullets, images, variants, Best Sellers Rank by ASIN, URL or keyword. | $1.50 | −70% |
| [AutoScout24 Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/autoscout24-car-listings-scraper) | Car listings with price, mileage, year, fuel, power, body, colour, equipment, seller, photos, posted date. 9 sites. | $0.39 | −20% |
| [Coles, Woolworths & ALDI Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/coles-woolworths-aldi-scraper) | Price, unit price, was-price, specials, size, stock, brand, image. | $0.50 | −66% |
| [Google Shopping Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-shopping-scraper) | Price, old price, seller, rating, reviews, delivery, image; all-sellers add-on. | $1.50 | −57% |
| [OLX Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/olx-listings-scraper) | Price, currency, seller type, member since, photos, params, description. | $0.50 | −58% |
| [Shopify Store Products Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/shopify-products-scraper) | Prices, compare-at, variants, SKU, stock, images, store currency. Any Shopify store or collection. | $0.30 | −70% |
| [Vinted Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/vinted-listings-scraper) | Listings from 23 country sites with price, total with buyer protection, brand, size, condition, photos, seller. | $0.80 | −47% |

</details>

<details>
<summary><b>Travel & real estate</b> · 6 actors</summary>

| Actor | What you get | Price per 1,000 | vs most used alternative |
|---|---|---|---|
| [Airbnb Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/airbnb-scraper) | Listings with price per night and total for your dates, rating, reviews, beds, superhost, coordinates. | $1.00 | −75% |
| [Booking.com Reviews Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/booking-reviews-scraper) | Score, liked/disliked text, guest country, traveler type, room, nights, hotel reply. | $1.00 | −50% |
| [Google Flights Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-flights-scraper) | Prices, airlines, flight numbers, times, stops, layovers, CO2 and booking links for any route and date. | $0.50 | −50% |
| [Google Hotels Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-hotels-scraper) | Prices from every booking site (Booking.com, Expedia, Agoda, official site), rating, stars, address. | $2.50 | −50% |
| [Tripadvisor Reviews Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/tripadvisor-reviews-scraper) | Rating, text, trip type, author, owner response, photos. By URL or name. | $0.49 | −90% |
| [Zillow Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/zillow-listings-scraper) | For sale, rent and sold homes by city, ZIP or search URL. zpid, price, Zestimate, beds, baths, area, broker. | $1.00 | −72% |

</details>

<details>
<summary><b>Reviews & ads</b> · 5 actors</summary>

| Actor | What you get | Price per 1,000 | vs most used alternative |
|---|---|---|---|
| [App Store Reviews Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/app-store-reviews-scraper) | Apple reviews past the 500 RSS limit, stars, app version, developer replies, app details, any country. | $0.08 | −20% |
| [Google Ads Transparency Center Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-ads-transparency-scraper) | Ads by advertiser name, domain or ID. Text, image, video, dates, regions. No browser, no proxy. | $0.80 | −60% |
| [Google Play Reviews Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-play-reviews-scraper) | Stars, text, date, thumbs up, app version, developer reply, plus app details. | $0.09 | −10% |
| [Meta Ad Library Scraper (Facebook & Instagram Ads) + EU Reach](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/meta-ad-library-scraper) | Text, images, videos, dates, platforms, optional EU reach by age and gender. | $0.50 | −91% |
| [Trustpilot Reviews Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/trustpilot-reviews-scraper) | Rating, text, author, country, company reply, TrustScore, contacts. Past the 200-review limit. | $0.40 | −30% |

</details>

<details>
<summary><b>Social, video & news</b> · 5 actors</summary>

| Actor | What you get | Price per 1,000 | vs most used alternative |
|---|---|---|---|
| [Discord Server Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/discord-server-scraper) | Invite link, members, online, tags, category, language, created date from Discord Discover and disboard. | $0.35 | −91% |
| [Google News Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-news-scraper) | Articles by keyword, topic or publisher with the real article URL (not Google redirect links), date, publisher. | $1.50 | −62% |
| [Spotify Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/spotify-scraper) | Playlists, artists, albums, podcasts, search. Play counts, monthly listeners, ISRC, popularity. | $0.80 | −80% |
| [Telegram Channel Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/telegram-channel-scraper) | Public posts with text, views, reactions, media URLs, forwards, exact subscribers. No login. | $0.50 | −43% |
| [Video to Text: YouTube, TikTok, Instagram, Facebook Transcripts](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/video-to-text-transcripts) | Video to text transcripts from YouTube, TikTok, Instagram Reels and Facebook. Failures free. | $2.00 | −27% |

</details>

<details>
<summary><b>Leads & business</b> · 4 actors</summary>

| Actor | What you get | Price per 1,000 | vs most used alternative |
|---|---|---|---|
| [Apple Maps Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/apple-maps-scraper) | Name, category, address, phone, website, Yelp/Apple ratings, opening hours, photos, lat/lng. Any city. | $0.99 | −75% |
| [Capterra Reviews Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/capterra-reviews-scraper) | Rating, pros, cons, full text, date, reviewer role, industry, company size, incentivized flag, sub-ratings. | $0.70 | −65% |
| [Website Contact Details Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/website-contact-details-scraper) | Emails, phones, social profiles and address from any list of websites. One row per site, contact pages first. | $1.50 | – |
| [Yahoo Finance Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/yahoo-finance-scraper) | Stock, ETF, crypto, FX, index quotes, OHLC price history, profiles and key statistics. | $0.40 | −60% |

</details>

<details>
<summary><b>SEO & developer tools</b> · 4 actors</summary>

| Actor | What you get | Price per 1,000 | vs most used alternative |
|---|---|---|---|
| [Chrome Web Store Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/chrome-web-store-scraper) | Extensions by keyword, category or URL. Users, rating, version, developer email, permissions, reviews. | $0.80 | −33% |
| [Google Autocomplete Keyword Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-autocomplete-keywords) | A-z and question ideas from Google, YouTube, Amazon and Bing suggestions. | $0.10 | −89% |
| [Google Images Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-images-scraper) | Full-size image URL, width, height, source page, site, title, filters for size, color, type, time, license. | $0.40 | −89% |
| [Wayback Machine Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/wayback-machine-scraper) | Every archived snapshot of a URL or domain with date, status, type, size, digest, archive link; optional page text. | $0.50 | −86% |

</details>

More actors are added here as they go public. How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq).

## License

The examples are MIT licensed: copy them into your own project.
