# Apify actor examples by Benchmarked

<p><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/examples-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/examples-light.png" alt="Apify actor examples: 5 actors in 3 categories, curl, Python and JavaScript" width="920"></picture></p>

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

5 actors in 3 categories. Open a category, then the actor's folder: `input.json`, `sample-output.json`, `run.sh` / `run.py` / `run.mjs`, an `n8n-workflow.json` to import, and a README with the measured numbers, the price, the limits and the Make / Zapier steps.

<details>
<summary><b>Jobs</b> · 2 actors</summary>

| Actor | What you get | Price per 1,000 | vs most used alternative |
|---|---|---|---|
| [Indeed Jobs Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/indeed-jobs-scraper) | Title, company, rating, salary min/max, job type, remote, posted date, full description. 58 countries. | $0.08 | −20% |
| [Naukri Jobs Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/naukri-jobs-scraper) | Salary, experience, skills, company rating, work mode, apply link. | $0.30 | −25% |

</details>

<details>
<summary><b>Reviews & ads</b> · 2 actors</summary>

| Actor | What you get | Price per 1,000 | vs most used alternative |
|---|---|---|---|
| [Google Ads Transparency Center Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-ads-transparency-scraper) | Ads by advertiser name, domain or ID. Text, image, video, dates, regions. No browser, no proxy. | $0.80 | −60% |
| [Trustpilot Reviews Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/trustpilot-reviews-scraper) | Rating, text, author, country, company reply, TrustScore, contacts. Past the 200-review limit. | $0.40 | −30% |

</details>

<details>
<summary><b>Travel & real estate</b> · 1 actor</summary>

| Actor | What you get | Price per 1,000 | vs most used alternative |
|---|---|---|---|
| [Google Hotels Scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-hotels-scraper) | Prices from every booking site (Booking.com, Expedia, Agoda, official site), rating, stars, address. | $2.50 | −50% |

</details>

More actors are added here as they go public. How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq).

## License

The examples are MIT licensed: copy them into your own project.
