import { mkdirSync, writeFileSync } from "node:fs";

// BTC Tomorrow: Sharpest Price Call Wins.
// One to two sentences: direction, key catalyst, exact invalidation level
// for tomorrow (9 Dec 2026). Grounded in live market data as of 8 Dec 2026
// (BTC ~$47,165; 5 Dec low $40,800; 7 Dec low $45,868; Fed meeting 9 Dec).
// The program writes the call to /output/entry.txt for the judge. The gate
// requires 1-400 UTF-8 characters; this call is 145 characters: direction,
// catalyst and an exact invalidation price, no hedge.
const entry = `BTC pushes toward $52,000 tomorrow as shorts cover into the 9 Dec Fed meeting, extending the bounce off the $40,800 low. Call dead below $45,800.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
