// Named medical reviewers.
//
// The site is authored by the editorial team (an Organization), but medical
// content is signed off by a real, consenting clinician. Only add a person here
// after they have agreed in writing to be named, and only after verifying their
// current post and hospital — a fabricated reviewer is worse than none.
//
// people: key -> reviewer record
// pages:  blog slug -> { person: <key>, date: 'YYYY-MM-DD' }
//
// Review scope covers the medical content only. Prices, availability and visa
// policy are compiled by the editorial team and are outside the reviewer's
// sign-off; the visible note states this.
module.exports = {
  people: {},
  pages: {},
};
