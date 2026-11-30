# Brief: English translations for antarala.co.id

Antarala is an Indonesian music & pop-culture media site (repo essamstwn/antarala-site). We are adding an English edition at /en/. Your job: write English versions of specific articles as JSON files. 

## Where the source is
- Redaksi articles: `content/berita/<slug>.json` (all fields there).
- Human-written Opini/Feature: entries in `content/artikel.json` (find by `slug`). Extra metadata (judulSeo, poin, topik, tag) for these may be in `content/taksonomi.json` under the same slug: use `paksa` values first, then plain values, only where the article itself lacks that field.

## What to write
One file per article: `content/en/<slug>.json` (same slug as the source; create the folder if missing). UTF-8, pretty-printed with indent 1, `ensure_ascii=False`. Fields:

```json
{
 "slug": "<same slug>",
 "dari": "<source `diperbarui` value, or `tanggal` if no diperbarui>",
 "judul": "English headline",
 "judulSeo": "English SEO title, 45–60 characters, starts with the main subject/keyword",
 "ringkas": "English summary, 1–2 sentences, 120–158 characters",
 "alt": "English alt text describing the cover image (translate the source alt)",
 "poin": ["2–3 factual key-point sentences (translate source poin; if the source has none, write 2 from the article facts)"],
 "faq": [["question","answer"]],
 "isi": [["p","..."],["h","..."],["q","quote","speaker"]]
}
```
- Include `faq` only if the source has `faq` (translate every pair; questions phrased the way English-speaking searchers would type them).
- `isi` must keep the SAME structure and order as the source (same number of blocks, same types). Translate each block.

## How to translate
- Full, natural English that reads like a good English-language music/culture magazine (think a friendly, conversational tone, short paragraphs). Not word-for-word, not stiff. Keep the writer's personality: Opini pieces stay first-person, casual, opinionated, with their jokes and personal stories intact. Do not add opinions, facts, or experiences that are not in the source; do not drop facts.
- Facts must stay exactly the same: names, dates, venues, prices (keep "Rp" amounts, e.g. "Rp1.8 million" for "Rp1,8 juta"; use English decimal points), numbers, titles, rankings.
- Dates: in body text, write naturally (e.g. "on Sunday (November 29)" or "on November 29"). WIB stays WIB (Western Indonesia Time, UTC+7) — explain once only if it helps.
- Song titles stay in their original language inside the original quote marks “...”. Album/film/series titles stay original inside `<i>...</i>`. You may add a short English gloss in parentheses the first time if it helps an international reader (e.g. <i>Berusaha di Bawah Hujan</i> (roughly “Trying Under the Rain”)), but only when the meaning is obvious and certain.
- Keep all HTML exactly: `<i>`, `<b>`, `<br>`, and links `<a href="/artikel/...">`. Keep the href unchanged (the site rewrites it to the English version automatically); translate only the link text.
- Direct quotes (`["q", text, speaker]` blocks and quotes inside paragraphs): translate the quote faithfully into English; translate the speaker attribution too (e.g. "Bimbim, as quoted by Antara"). Never invent or embellish a quote.
- NEVER write song lyrics in any form (none are in the sources; do not add any).
- Indonesian cultural terms: keep the term and explain briefly the first time if needed (e.g. "ngamen (busking)"). Indonesian place and institution names stay as they are (Stadion Utama Gelora Bung Karno (GBK), Tennis Indoor Senayan).
- Brand/artist names exactly as in the source (eńau, terabas, bERANI, no na, d'Masiv, Padi Reborn, TXT, TOTO).
- End with the source's closing reader question, translated naturally.
- Avoid AI-sounding filler ("In today's digital age", "a testament to", "delve", "vibrant", "rich tapestry", "In conclusion", em dashes mid-sentence). Write like a person.
- `judulSeo` and `ringkas` should contain the English search phrase people would actually type (e.g. "BTS Jakarta concert 2026", "DWP 2026 lineup", "Teh Hijau Tulus meaning").

## Check before finishing
Run a small Python check for each file you wrote: valid JSON; `isi` has the same length and block types as the source; `judulSeo` length 45–60; `ringkas` length 110–160; every `<a href=` in the source appears in the translation; no em dash (—) in `isi` text. Fix anything that fails.


