// Box sets / collections. Kept OUT of books.js on purpose: templates index books.js
// by series position (books[N-1], nextBook = books[seriesPosition]), so a box set
// appended there would show up as "Book 8". These feed /go/<slug>/ and /review/<slug>/
// via linkTargets.js, and the box-set callout include (_includes/boxset-callout.njk).
//
// seriesPosition 0 = not a numbered book (GA amazon_click events report 0 for box sets).
// Copy follows the KDP description (plague_novel/box_set_books_1_2/DRAFTS.md §3):
// no other authors' names, and "Covid" stays out of public copy.

module.exports = function () {
  const sets = [
    {
      slug: "plague-inheritance",
      title: "The Plague Inheritance",
      subtitle: "A Two-Book Collection: The Aethelred Cipher and The Genesis Protocol",
      seriesPosition: 0,
      includes: [1, 2],
      amazonUrl: "https://www.amazon.com/dp/B0H3SZ3MPY",
      cover: "/assets/boxset-1-2-cover.webp",
      ogCover: "/assets/boxset-1-2-cover.jpg",
      coverW: 600,
      coverH: 960,
      datePublished: "2026-11-28",
      tagline: "Two plagues. 672 years apart. The same question.",
      blurb:
        "Books 1 and 2 of The Architecture of Survival in one ebook: <em>The Aethelred Cipher</em> (1347, the Black Death reaches Mainz) and <em>The Genesis Protocol</em> (2019, a geneticist escapes with proof a pandemic was engineered), plus a new author's note.",
    },
  ];

  return sets.map((b) => {
    const asin = (b.amazonUrl.match(/\/dp\/([A-Z0-9]{10})/) || [])[1] || null;
    return {
      ...b,
      asin,
      linkUrl: b.amazonUrl,
      reviewUrl: asin ? `https://www.amazon.com/review/create-review?asin=${asin}` : b.amazonUrl,
    };
  });
};
