# Video to Text: YouTube, TikTok, Instagram, Facebook Transcripts

<p><a href="https://apify.com/benchmarked/video-to-text-transcripts"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-video-to-text-transcripts-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-video-to-text-transcripts-light.png" alt="Video to Text: YouTube, TikTok, Instagram, Facebook Transcripts on Apify: price against the most used alternative" width="920"></picture></a></p>

Paste video, channel or playlist links and get the spoken text back with timestamps and SRT/VTT, for content teams, AI builders and analysts: YouTube captions at $2.00 per 1,000 videos (the most used YouTube transcript scraper charges $2.75), and TikTok, Instagram Reels and Facebook transcribed by AI (Whisper) at $7.00 per 1,000. Videos that fail are free, and there is no start fee.

[![Video to Text: YouTube, TikTok, Instagram, Facebook Transcripts: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-video-text.png?signature=1meISEy8jqiVHdImYqKjH&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/video-to-text-transcripts](https://apify.com/benchmarked/video-to-text-transcripts)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~video-to-text-transcripts/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "url": "https://www.youtube.com/@gordonramsay",
  "platform": "youtube",
  "status": "error",
  "errorCode": "UNAVAILABLE",
  "error": "could not list this channel/playlist: UNAVAILABLE: channel not found"
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $2.00 (YouTube), $7.00 (AI) | none | new (test: 120 of 128 links) |
| Most used alternative | $2.75 | $0.00001 | 99.7% |
| 2nd most used alternative | $5.00 | none | 99.8% |
| 3rd most used alternative | $10.00 | none | 96.0% |

Source: Apify Store public data, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone. The alternatives above do YouTube only; their prices are compared with our YouTube price.

## Pricing

| Event | When | Price per 1,000 (Free plan) |
|---|---|---|
| `transcript` | a YouTube video with captions | $2.00 |
| `ai-transcript` | a TikTok, Instagram or Facebook video transcribed by AI, first minute of audio included | $7.00 |
| `ai-no-speech` | audio analyzed, no speech found (music only) | $1.00 |
| `ai-extra-minute` | each started audio minute after the first (AI only) | $5.00 per 1,000 minutes |

These prices are the same on Bronze, Silver and Gold plans.

One video costs exactly one of these: YouTube with captions $0.002 (any length, a 3-hour podcast too); AI transcription $0.007 for the first minute of audio plus $0.005 per started minute after it (a 4-minute TikTok = $0.022); audio with no speech $0.001; a failed video $0: error rows are written without any charge event. "Per 1,000" means per 1,000 videos returned with text, not per 1,000 links tried.

Free: failed, deleted, private, age-restricted or caption-less videos, videos over your length limit, time-outs, channel listings, videos skipped in only-new mode.

## What it can't do

- **Private, deleted or login-only posts** return `UNAVAILABLE` or `LOGIN_REQUIRED`, free (2 of 15 Instagram links on 4 Dec).
- **Music-only clips return no text** (`noSpeech: true`, $1 per 1,000). Lyrics are sometimes caught and flagged `musicOrUnclearAudio`.
- **YouTube videos without captions are not transcribed:** YouTube blocks audio downloads from cloud servers, so they return `NO_CAPTIONS`, free (5 of 40 on 4 Dec, 4 of them music or silent).
- **Age-restricted and members-only YouTube videos** need a signed-in account; they return `AGE_RESTRICTED` / `MEMBERS_ONLY`, free.
- **YouTube publish date** comes only for videos found through a channel or playlist link (15 of 15 there); single video links do not carry it.
- **Speed:** AI transcription runs on CPU: about 20 s per TikTok/Reel, so 100 take 16-33 minutes. YouTube captions: about 1.5 minutes per 100.
- **Accuracy:** Whisper `base` is good for clear speech in major languages; loud music or mixed languages lower quality. Set `language` to force one.
- **Length:** the AI path skips videos longer than `maxAudioMinutes` (default 20, max 180).
- YouTube channels and playlists are expanded; TikTok and Instagram profiles, hashtags and search pages are not.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/video-to-text-transcripts](https://apify.com/benchmarked/video-to-text-transcripts) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)
