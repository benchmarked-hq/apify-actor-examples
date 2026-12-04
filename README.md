# Apify actor examples by Benchmarked

<p><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/banner-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/banner-light.png" alt="Benchmarked. Under the line: our price per 1,000 results against the most used alternative" width="920"></picture></p>

Copy-paste examples for the [Benchmarked actors on the Apify Store](https://apify.com/benchmarked): a working input, a sample of the output, the call in curl, Python and JavaScript, and the numbers we measured.

Click a card to open its example folder.

<p><a href="https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-ads-transparency-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-ads-transparency-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-ads-transparency-scraper-light.png" alt="Google Ads Transparency Center Scraper: open the example folder" width="920"></picture></a></p>

<p><a href="https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-hotels-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-hotels-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-hotels-scraper-light.png" alt="Google Hotels Scraper: open the example folder" width="920"></picture></a></p>

<p><a href="https://github.com/benchmarked-hq/apify-actor-examples/tree/main/indeed-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-indeed-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-indeed-jobs-scraper-light.png" alt="Indeed Jobs Scraper: open the example folder" width="920"></picture></a></p>

<p><a href="https://github.com/benchmarked-hq/apify-actor-examples/tree/main/naukri-jobs-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-naukri-jobs-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-naukri-jobs-scraper-light.png" alt="Naukri Jobs Scraper: open the example folder" width="920"></picture></a></p>

<p><a href="https://github.com/benchmarked-hq/apify-actor-examples/tree/main/trustpilot-reviews-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-trustpilot-reviews-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-trustpilot-reviews-scraper-light.png" alt="Trustpilot Reviews Scraper: open the example folder" width="920"></picture></a></p>

<details>
<summary>All actors as a table (with links to Apify)</summary>

| Actor | What you get | Price per 1,000 (Free plan) | Example |
|---|---|---|---|
| [Google Ads Transparency Center Scraper](https://apify.com/benchmarked/google-ads-transparency-scraper) | Google Ads Transparency Center scraper: ads by advertiser name, domain or ID. Text, image, video, dates, regions. No browser, no proxy. | $0.80 | [google-ads-transparency-scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-ads-transparency-scraper) |
| [Google Hotels Scraper](https://apify.com/benchmarked/google-hotels-scraper) | Google Hotels scraper: prices from every booking site (Booking.com, Expedia, Agoda, official site), rating, stars, address. | $2.50 | [google-hotels-scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/google-hotels-scraper) |
| [Indeed Jobs Scraper](https://apify.com/benchmarked/indeed-jobs-scraper) | Indeed jobs scraper: title, company, rating, salary min/max, job type, remote, posted date, full description. 58 countries. | $0.08 | [indeed-jobs-scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/indeed-jobs-scraper) |
| [Naukri Jobs Scraper](https://apify.com/benchmarked/naukri-jobs-scraper) | Naukri.com jobs scraper for India: salary, experience, skills, company rating, work mode, apply link. | $0.30 | [naukri-jobs-scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/naukri-jobs-scraper) |
| [Trustpilot Reviews Scraper](https://apify.com/benchmarked/trustpilot-reviews-scraper) | Trustpilot reviews scraper: rating, text, author, country, company reply, TrustScore, contacts. Past the 200-review limit. | $0.40 | [trustpilot-reviews-scraper](https://github.com/benchmarked-hq/apify-actor-examples/tree/main/trustpilot-reviews-scraper) |

</details>

More actors are added here as they go public.

## Run any example

1. Create a free [Apify](https://apify.com) account and copy your API token from Console > Settings > API & Integrations.
2. Clone this repository and open the folder of the actor you need.
3. Run it:

```bash
export APIFY_TOKEN=<YOUR_API_TOKEN>
./run.sh                                   # curl
pip install apify-client && python run.py  # Python
npm install apify-client && node run.mjs   # JavaScript
```

Each folder has `input.json` (edit it), `sample-output.json` (what comes back) and a README with the test results and the price.
You pay per result, on your own Apify account; the price of each actor is in its folder and on its Apify page.

## How we measure

<p><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/measure-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/measure-light.png" alt="How we measure: real runs, same yardstick, losses included, limits listed" width="920"></picture></p>

- Every number comes from a real run on Apify. The date and the sample size are next to it.
- "Alternatives" are the most used actors in the same niche on the Apify Store, compared on their public prices and public run statistics.
- When an alternative is cheaper or better at something, the table says so.
- Limits are listed in "What it can't do", not left for you to find out.

## License

The examples are MIT licensed: copy them into your own project.
