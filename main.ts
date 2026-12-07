import { mkdirSync, writeFileSync } from "node:fs";

// Liquidation confession, 110 chars: the trade, the loss, then the dishes.
// Gate is 1-120 chars, so the line fits with room to spare.
const text =
  "Opened 100x on DOGE at 2:47 AM to win back $340. Lost $1,912.33 by 2:53. Then I did the dishes very carefully.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
