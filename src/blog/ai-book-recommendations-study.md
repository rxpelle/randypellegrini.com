---
date: 2026-12-15
heading: "I Asked Four AI Engines for Book Recommendations 1,200 Times. Here Is What They Recommended."
title: "I Asked 4 AI Engines for Book Recommendations 1,200 Times"
description: "100 reader questions, 4 AI engines, 3 runs each. Fewer than 1 in 100 recommended books were self-published, and the same question got a different list each time."
ogTitle: "What AI Recommends When Readers Ask for a Book: 1,200 Answers"
ogDescription: "100 reader questions put to ChatGPT, Gemini, Perplexity and Claude, three times each. Which books they name, which sites they cite, and how often self-published books appear."
number: 64
bookTag: "Writing & Tools"
permalink: /blog/ai-book-recommendations-study/
excerpt: "I put 100 reader questions to ChatGPT, Gemini, Perplexity and Claude, three times each, and counted every book they named and every site they cited. Fewer than 1 in 100 of the books were self-published."
prevPost: "/blog/best-ancient-egypt-novels/"
prevTitle: "The 10 Best Novels Set in Ancient Egypt"
nextPost: "/blog/underrated-historical-conspiracy-thrillers/"
nextTitle: "10 Underrated Historical Conspiracy Thrillers"
ctaTitle: "The Books Behind the Question"
ctaText: 'I ran this study because I write the kind of books these questions ask about. <em>The Architecture of Survival</em> is an 8-book historical thriller series spanning 3,200 years, six books out. It starts with <em>The Aethelred Cipher</em>.'
ctaButtonUrl: "/books/"
ctaButtonText: "See the books"
---

More and more readers ask an AI what to read next. I wanted to know what it tells them, and whether a self-published author has any chance of being in the answer.

So I ran a test. I took 100 questions a reader might ask, such as "books like The Name of the Rose" or "best fantasy series for adults". I put each one to four AI engines, three times each. That gave me 1,200 answers. Then I counted every book they named and every website they cited.

<div class="quick-answer">
  <p><strong>Short answer:</strong> the four engines named 2,858 different books. Only 21 of them (0.7%) could be identified as self-published, and two of those are mine. Ask the same engine the same question twice and you get a noticeably different list. The sites they cite most are Goodreads, Wikipedia and Reddit.</p>
</div>

*Disclosure: I am a self-published novelist, and my own site and books show up in this data. I have kept those numbers in their own section and explained why they are skewed. The scripts that ran the study were written with Claude, which is also one of the four engines tested. The method, the full data and the limits are at the end.*

## What I did

- **100 questions.** 60 are in the genres I write in (historical mysteries, Crusades and Templar fiction, plague novels, conspiracy thrillers). 40 are a control group in other genres: thrillers, fantasy, romance, literary fiction, science fiction, mysteries and history.
- **4 engines.** ChatGPT, Gemini, Perplexity and Claude, each with web search switched on.
- **3 runs each.** Every question went to every engine three times, to see how much the answers change.
- **One afternoon.** All 1,200 answers were collected on December 15, 2026.

I then looked up each recommended book in Open Library to see who published it: one of the five big publishers, another traditional publisher, or a self-publishing platform.

## Finding 1: Self-published books are almost absent

![Publisher type of recommended books, by engine](/assets/ai-study/publisher_type_by_engine.svg)

Of the 2,858 different books the engines named:

| Publisher type | Books | Share |
|---|---|---|
| Big five publishers | 1,697 | 59.4% |
| Other traditional publishers | 415 | 14.5% |
| Self-published | 21 | 0.7% |
| Could not be identified | 725 | 25.4% |

Self-published books were 0.7% of the books named. They were an even smaller share of the recommendations given, 0.4%, because each one was named only a handful of times, while the well-known books were named again and again.

The four engines were close to each other on this. Perplexity named the fewest self-published books (2 of 652) and ChatGPT the most (10 of 1,393).

One caution matters here. A quarter of the books could not be matched to a publisher. Some of those will be self-published, because small and self-published books are the ones most likely to be missing from a library catalog. So 0.7% is the floor, not the true figure. Even so, three out of four recommended books came from a traditional publisher.

AI recommends traditionally published books. If you self-publish, the default answer to "what should I read next" does not include you.

## Finding 2: The same question gets a different answer each time

![Run-to-run consistency by engine](/assets/ai-study/consistency.svg)

I asked every question three times. For each pair of runs I compared the two lists of books. On average, of all the books named across two runs of the same question on the same engine, only about half appeared in both runs.

All four engines scored about the same on this, between 50% and 53%.

So there is no single "what the AI recommends" for a question. There is a core of books that come up almost every time, and a rotating cast around them.

A book outside the famous core can appear in one run and vanish in the next. Checking once whether an AI "recommends your book" tells you very little. You have to ask several times.

## Finding 3: The engines agree with each other even less

I also compared the engines against each other. Across all 100 questions, the engines made 4,749 different question-and-book pairings.

- 64% were named by only one engine.
- 36% were named by two or more.
- 10% were named by all four.

A book that one engine recommends is usually not recommended by the others for the same question.

Each engine has its own list. Being visible in ChatGPT says little about Gemini, Perplexity or Claude.

## Finding 4: A few famous books take most of the space

![Most recommended books across all engines](/assets/ai-study/top_books.svg)

*The Name of the Rose* by Umberto Eco appeared in 247 of the 1,200 answers, across 30 different questions. *Foucault's Pendulum*, also by Eco, appeared in 172. Every engine had *The Name of the Rose* at the top of its list.

This ranking reflects the questions I chose. Sixty of the hundred were about historical mysteries and thrillers, so the most-named books are from those genres. The pattern is the useful part: a small set of long-established books is named over and over.

A new book is not competing with other new books here. It is competing with decades-old classics for the few spots they leave open.

**Counts by topic.** The full tables for four topics are on their own pages: [Black Death novels](/ai-recommended/black-death-novels/), [Crusades novels](/ai-recommended/crusades-novels/), [Knights Templar novels](/ai-recommended/knights-templar-novels/) and [books like Dan Brown](/ai-recommended/books-like-dan-brown/).

## Finding 5: Where the engines get their answers

![Most cited websites across all engines](/assets/ai-study/top_domains.svg)

When an engine searches the web, it lists the pages it used. The most cited sites were:

| Site | Citations | Answers citing it (of 1,200) |
|---|---|---|
| goodreads.com | 822 | 369 |
| wikipedia.org | 709 | 370 |
| reddit.com | 549 | 261 |
| bibliocommons.com (public library catalogs) | 328 | 201 |
| penguinrandomhouse.com | 326 | 236 |
| randypellegrini.com (my site; see below) | 293 | 262 |
| youtube.com | 288 | 147 |

The engines behave differently:

| Engine | Answers that used web search | Sites cited per answer | Answers citing an author's own site |
|---|---|---|---|
| ChatGPT | 96% | 3.0 | 19% |
| Gemini | 92% | 15.8 | 52% |
| Perplexity | 98% | 14.7 | 44% |
| Claude | 59% | 3.3 | 15% |

Claude answered four questions in ten from memory without searching. Gemini and Perplexity cited about five times as many pages per answer as the other two.

The engines lean on a handful of sites: Goodreads, Wikipedia, Reddit, library catalogs and publisher pages. A book that is absent from those places is absent from what the engines read.

## My own site and books in the data

My site was cited in 262 of the 1,200 answers. That number looks impressive and it is misleading, so here is how it breaks down.

I picked 45 of the 60 genre questions from my own search reports. They are searches my site already appears for on Google or Bing. An engine that searches the web for those questions will naturally find my pages. The fair test is the questions I wrote myself:

| Questions | Answers citing my site |
|---|---|
| 45 genre questions taken from my search reports | 208 of 540 (39%) |
| 15 genre questions I wrote myself | 46 of 180 (26%) |
| 4 control questions taken from my search reports | 9 of 48 (19%) |
| 36 control questions I wrote myself | 0 of 432 (0%) |

Outside the genres I write lists about, my site never appeared.

The number that matters more: my site was cited in 262 answers, but one of my books was actually recommended in only 10, on three questions. Being used as a source is not the same as being recommended. The engines read my reading lists and then recommended the famous books on them.

Two things stand out to me. Being cited is not being recommended. And my reach stops at my genres: reading lists earn citations only on the topics they cover.

## What I take from this

An author's site can become a source the engines use. I did not expect that, and it is within reach of any author willing to write honest, useful lists about their genre.

But being a source did not get my own books recommended. The engines read my lists and passed along the famous titles.


## Method and limits

- **Engines and models.** I used each company's API with its web search tool turned on: OpenAI's current ChatGPT model, Google's Gemini with Google Search grounding, Perplexity's Sonar, and Anthropic's Claude Sonnet. The apps people use on their phones may answer differently from the APIs.
- **Copilot was not tested.**
- **One day.** All answers are from December 15, 2026. Answers change as models and search results change.
- **Questions.** 31 came from my Google Search Console report, 18 from Bing Webmaster Tools, and I wrote 51. The 60 genre questions lean toward historical fiction, so the top-books list does too.
- **Counting books.** A second AI model read each answer and listed the books in it. It can miss a book or misread a title.
- **Publisher type.** Based on the publishers listed in Open Library. Any big-five imprint counts as big five. A book counts as self-published only if most of its listed publishers are self-publishing platforms. Five old or classic titles that were misfiled as self-published were corrected by hand. 25% of books could not be matched at all.
- **Citations.** These are the pages each API reports. Perplexity sometimes returns every page it searched, not only the ones it used, which raises its count.
- **Cost.** $42 in API fees.

**Download the data:** [every book recommended](/assets/ai-study/books.csv), [every citation](/assets/ai-study/citations.csv), and [the 100 questions](/assets/ai-study/queries.csv).
