// The 72-Hour Zero-Capital $500 Playbook — make.fun entry.
// A Node 22 program that writes one short, step-by-step playbook to
// /output/entry.txt. No network, no dependencies, no input files:
// the playbook is a fixed string below, and the program only checks
// it fits the gate (1-1000 characters) before writing it out.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLAYBOOK = `$0 TO $500 IN 72 HOURS - SOLO DEV + AI ASSISTANT
H0-4 UPWORK: Buyer: Shopify owner losing sales to a slow store. Job: one-page speed fix (lazy-load images, remove unused apps), $100, paid when PageSpeed confirms under 3s. Send: "Hi [Name], your store loads in 6.1s. I will cut it under 3s today for $100, paid only when PageSpeed confirms it. Reply YES and I start now."
H4-24 CONTRA: Same fix for 2 more store owners, $100 each = $200. Total $300. Find them in Contra search: Shopify + speed. Same script, swap the load time.
H24-48 FIVERR: Buyer: Etsy sellers with no FAQ page. Job: FAQ + shipping-policy page, $50 each. Send: "Your shop has no FAQ, so buyers message you instead of buying. I will write both pages in 2 hours for $50, paid on delivery." Sell 4 = $200. Total $500.
H48-72 COLLECT: Chase every late reply once, deliver, confirm all 7 payments landed in each platform's escrow. $0 spent: free accounts, free AI tier, no ads.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = PLAYBOOK.trim();

if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${text.length}`);
}
if (!text.trim()) {
  throw new Error("entry.txt must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
