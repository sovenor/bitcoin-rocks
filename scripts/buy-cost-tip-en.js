// One-off: add the "compare the total cost" tip shown under the Step 3
// platform cards on /buy, plus its Sources entry, to the English `buy`
// namespace. Other locales fall back to English per-key until translated.
//
// Run: node scripts/buy-cost-tip-en.js
const fs = require("fs");
const path = require("path");

const FILE = path.resolve(__dirname, "..", "i18n", "en", "buy_en.json");

const data = JSON.parse(fs.readFileSync(FILE, "utf8"));

data.buy_cost_tip_label = "Tip";
data.buy_cost_tip =
	"When comparing offers, look at the total cost — the price plus any separate fees — and how much Bitcoin you actually get, not just the headline price.";
data.buy_cost_tip_link = "See a worked example";
data.sources_fiat2bitcoin_quote_comparison =
	"Fiat2Bitcoin — How to compare Bitcoin purchase quotes";

data["@metadata"]["last-updated"] = "2026-11-30";

fs.writeFileSync(FILE, JSON.stringify(data, null, "\t") + "\n", "utf8");
console.log("Updated", FILE);
