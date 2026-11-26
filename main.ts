// The One-Liner Groan-Off — candidate draft pass (judge brief: one-line dad joke,
// punchline fast and clean, fresh, tight/rhythmic aloud, groan earned):
//
// 1. I told my ceiling fan to retire; it was tired of going around in circles.
// 2. I fired my calendar because its days were numbered and it kept weak-ending.
// 3. My plants started a band; they only play root music and really dig it.
// 4. I asked my suitcase to travel light; now it handles my emotional baggage.
// 5. My dentist and I stopped seeing each other; we could not bridge the gap.
// 6. The elevator pushes my buttons, but our love has its ups and downs.
// 7. I bought shoes from a drug dealer once; I don't know what he laced them with, but I've been tripping all day. (too long, borrowed feel — cut)
// 8. My phone quit its diet: too many cookies, not enough cache, always eating my data.
// 9. I told my bread it was toast, but it loafed around and rose anyway.
// 10. I broke up with my dentist; we could not bridge the gap and it tasted bad.
//
// Revision notes: #5/#10 are the same core pun — "bridge the gap" is a real dental
// bridge + a real relationship gap, so the pun is structural, not pasted on.
// #8 has three tech puns but needs explaining; #2 and #9 are close to classics.
// Strengthen #10: keep the breakup frame (dad-deliverable, instant setup), add a
// second linked dental pun at the end so the groan lands twice in one breath.
// Final revision: "broke up with my dentist" sets the scene in five words, then
// "bridge the gap" turns it, then "bad taste in my mouth" closes with a second
// dental pun that needs no explanation — fast, tight, sayable, double groan.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I broke up with my dentist: we couldn't bridge the gap, and every date left a bad taste in my mouth.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
