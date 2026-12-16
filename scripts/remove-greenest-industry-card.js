// One-off: remove the "Bitcoin is the greenest industry on Earth"
// (BitcoinIs.Green) card from the homepage's environment section. The JSX
// card was deleted from app/[locale]/page.tsx; this strips its now-orphaned
// keys from index_<locale>.json in every locale (English included).
//
// Run: node scripts/remove-greenest-industry-card.js
const fs = require("fs");
const path = require("path");

const I18N_DIR = path.resolve(__dirname, "..", "i18n");
const TODAY = "2026-12-16";

const REMOVE_KEYS = [
	"home_card_label_environment_3",
	"home_link_title_environment_3",
	"home_link_author_bitcoin_is_green",
];

const locales = fs
	.readdirSync(I18N_DIR, { withFileTypes: true })
	.filter((d) => d.isDirectory())
	.map((d) => d.name);

let touched = 0;
for (const locale of locales) {
	const file = path.join(I18N_DIR, locale, `index_${locale}.json`);
	if (!fs.existsSync(file)) {
		console.warn("SKIP (no file):", file);
		continue;
	}
	const data = JSON.parse(fs.readFileSync(file, "utf8"));
	let changed = false;
	for (const key of REMOVE_KEYS) {
		if (key in data) {
			delete data[key];
			changed = true;
		}
	}
	if (!changed) continue;
	if (data["@metadata"]) data["@metadata"]["last-updated"] = TODAY;
	fs.writeFileSync(file, JSON.stringify(data, null, "\t") + "\n", "utf8");
	touched++;
}
console.log(`Updated ${touched} files`);
