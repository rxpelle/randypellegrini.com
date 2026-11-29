// Everything that gets a /go/<slug>/ and /review/<slug>/ redirect page:
// the numbered books plus box sets. Paginated by go.njk and review.njk.

const books = require("./books.js");
const boxSets = require("./boxSets.js");

module.exports = function () {
  return [...books(), ...boxSets()];
};
