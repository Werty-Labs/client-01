// Island outline: Natural Earth 1:50m admin-0 countries (public domain).
// Generated once from the GeoJSON; x/y are projected into the same viewBox.
export const mapWidth = 400;
export const mapHeight = 681;
export const islandPath =
  "M66.5 53.8L56.3 55.6L48.3 44.7L46.4 40.1L48.5 36.8L50.7 35.2L53.3 35.7L57.1 45.9L66.5 53.8ZM51.1 148.8L55.8 161.2L42.4 152.7L33.6 145.7L30.5 140.0L48.7 146.4L51.1 148.8ZM68.5 24.0L84.1 24.9L100.8 24.4L112.4 26.7L132.4 51.9L186.8 97.1L216.4 143.1L219.1 153.1L223.2 161.8L230.3 164.2L236.3 168.2L265.9 212.5L269.3 221.3L268.8 231.0L270.5 238.1L278.3 241.7L287.9 243.6L294.2 250.3L302.2 285.7L302.2 296.7L304.4 301.5L341.7 356.6L343.8 363.3L343.4 368.3L344.5 372.7L351.7 382.4L363.0 408.6L368.7 414.6L375.5 437.6L376.0 481.4L373.5 501.0L366.5 524.7L358.3 548.0L349.3 564.8L337.1 579.0L295.4 609.1L283.4 615.2L229.0 634.1L188.9 652.0L151.9 656.9L114.8 647.0L86.9 623.5L72.6 588.9L62.8 552.9L48.6 512.8L37.7 388.9L32.5 354.3L24.0 310.2L24.8 291.1L30.8 272.8L30.8 313.0L36.3 317.9L40.4 312.8L44.1 271.2L47.2 253.5L62.0 207.7L62.3 199.5L59.7 182.3L59.9 173.6L81.9 141.5L87.6 122.7L90.6 103.6L89.4 82.9L85.4 62.5L103.2 69.0L113.0 76.1L123.0 80.9L131.1 78.4L140.9 78.3L133.9 67.2L113.2 57.0L78.8 50.7L68.1 42.6L64.0 35.5L66.1 27.3L68.5 24.0Z";

export type MapPlace = {
  slug: string;
  name: string;
  x: number;
  y: number;
  /** Position on the suggested route, or null if not on it. */
  stop: number | null;
  dx: number;
  dy: number;
  anchor: "start" | "end";
};

export const mapPlaces: MapPlace[] = [
  { slug: "colombo", name: "Colombo", x: 48.9, y: 496.7, stop: 1, dx: 10, dy: 4, anchor: "start" },
  { slug: "sigiriya", name: "Sigiriya", x: 194.7, y: 328.0, stop: 2, dx: -10, dy: 4, anchor: "end" },
  { slug: "kandy", name: "Kandy", x: 174.3, y: 437.1, stop: 3, dx: -10, dy: 0, anchor: "end" },
  { slug: "ella", name: "Ella", x: 241.3, y: 506.6, stop: 4, dx: 8, dy: -8, anchor: "start" },
  { slug: "yala", name: "Yala", x: 298.9, y: 587.7, stop: 5, dx: 8, dy: 12, anchor: "start" },
  { slug: "mirissa", name: "Mirissa", x: 145.6, y: 657.1, stop: 6, dx: 6, dy: 18, anchor: "start" },
  { slug: "galle", name: "Galle", x: 106.6, y: 639.8, stop: null, dx: -10, dy: 8, anchor: "end" },
  { slug: "nuwara-eliya", name: "Nuwara Eliya", x: 198.5, y: 489.7, stop: null, dx: -10, dy: 12, anchor: "end" },
  { slug: "anuradhapura", name: "Anuradhapura", x: 137.0, y: 270.0, stop: null, dx: -10, dy: 0, anchor: "end" },
  { slug: "polonnaruwa", name: "Polonnaruwa", x: 233.7, y: 330.8, stop: null, dx: 10, dy: 4, anchor: "start" },
  { slug: "trincomalee", name: "Trincomalee", x: 268.6, y: 224.8, stop: null, dx: -10, dy: -4, anchor: "end" },
  { slug: "arugam-bay", name: "Arugam Bay", x: 369.4, y: 511.0, stop: null, dx: -8, dy: -10, anchor: "end" },
];
