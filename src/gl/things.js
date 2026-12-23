// The things that turn over: eight in Projects, and the card in Contact. The key matches data-thing
// in index.html. size: width and height in millimeters. In Projects it is always 3 to 2, like the
// pictures, so that all of them have the same size on the page. round: the radius of the corners.
// thick: how thick it is, where that shows. stuff: what it is made of (see fx/flip.js).
export const STUFF = ['paper', 'photo', 'film', 'tablet', 'card', 'news', 'booklet'];

export default {
  sentra: { front: 'sentra', size: [252, 168], round: 9, thick: 6.4, stuff: 'tablet' },
  chest: { front: 'chest', size: [432, 288], round: 9, stuff: 'film' },
  hand: { front: 'hand', size: [240, 160], round: 6, stuff: 'film' },
  pole: { front: 'pole', size: [150, 100], round: 0.8, stuff: 'photo' },
  booklet: { front: 'booklet', size: [420, 280], round: 1.2, thick: 2.6, stuff: 'booklet' },
  news: { front: 'news', size: [420, 280], round: 0.6, stuff: 'news' },
  monastery: { front: 'photo', size: [180, 120], round: 0.8, stuff: 'photo' },
  table: { front: 'table', size: [300, 200], round: 0.8, stuff: 'paper' },
  card: { front: 'card', height: 'card-height', size: [88.9, 50.8], round: 0.7, thick: 0.9, stuff: 'card' },
};
