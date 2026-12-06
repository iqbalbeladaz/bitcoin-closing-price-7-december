// bitcoin-closing-price-7-december: one exact Bitcoin price call and one
// sentence of reasoning for the Binance BTC/USDT daily close on 7 December
// 2026, for the make.fun bounty "Bitcoin Closing Price on 7 December"
// (u-shino-bitcoin-closing-price-on-7-december-ce99d0a2). Node 22, standard
// library only, no network, no randomness: the same bytes on every run.
//
// The call: $43,575.
//
// Why $43,575 — grounded in the market as of 5 Dec 2026 ~20:30 UTC
// (BTC ~$43,400–44,600, written 6 Dec 2026 ~03:30 WIB):
// - The crash: BTC fell from ~$59,700 on 2 Dec to a Dec 4 close of $45,500
//   (Binance daily: open $52,853, high $53,637, low $42,000) and a Dec 5
//   intraday low near $40,811–41,400, driven by quantum-encryption FUD
//   (US agencies urging faster post-quantum adoption), record November
//   spot-ETF outflows of ~$6B, and forced liquidations. The Dec 5 bounce
//   to ~$44,600 came only after OpenAI and Anthropic downplayed the
//   quantum threat — a narrative relief rally, not a flow reversal.
// - The levels: $41,500 is the next major downside support named by
//   analysts after the $49,000–50,000 zone broke; $45,500 is the Dec 4
//   close, the first resistance above. The Dec 7 close lands between
//   them: a 5% bounce off the $41,500 capitulation low is $43,575
//   ($41,500 x 1.05), a stall below the $45,500 prior close.
// - The flow/catalyst: ETF redemptions are still draining demand after
//   November's record outflow month (only a brief $190M inflow on 2 Dec),
//   and the Fed meets 8–9 December with futures pricing ~90% odds of a
//   25bp hike — buyers stay thin into the meeting, so the bounce fades
//   instead of reclaiming $45,500.
// - Wrong if BTC reclaims $45,500 into the close: that would mean dip
//   buyers absorbed the ETF supply and the $49,000 zone is back in play.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

const TEXT =
  "Bitcoin closes at $43,575 on 7 December, a 5% bounce off the $41,500 capitulation low that stalls beneath the $45,500 close of 4 December as record November ETF outflows and the Fed's 8–9 December meeting keep bids thin.";

// The gate requires 1–240 Unicode code points, not only whitespace:
// fail loudly here rather than shipping an entry the scorer refuses.
const length = [...TEXT].length;
if (length < 1 || length > 240 || TEXT.trim().length === 0) {
  throw new Error(`entry text is ${length} characters, outside 1–240`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TEXT, "utf8");

// Read back and fail loudly if the written entry differs from the
// forecast by even one byte: the scorer grades exactly these bytes.
if (readFileSync(OUT, "utf8") !== TEXT) {
  throw new Error("entry.txt does not match the forecast text");
}
