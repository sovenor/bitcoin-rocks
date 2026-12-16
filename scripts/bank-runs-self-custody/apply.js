// One-off: reword /bank-runs so the "no bank runs" claim is scoped to
// self-custodied bitcoin (exchanges and ETFs can and do fail — e.g. FTX).
// Updates 7 keys in bank-runs_<locale>.json for every locale.
//
// Translations live in part-a.js (af–it) and part-b.js (ko–zu).
//
// Run: node scripts/bank-runs-self-custody/apply.js
const fs = require("fs");
const path = require("path");

const I18N_DIR = path.resolve(__dirname, "..", "..", "i18n");
const TODAY = "2026-12-16";

const KEYS = [
	"bank_runs_page_description",
	"bank_runs_card_btc_reserve_detail",
	"bank_runs_card_btc_fdic_detail",
	"bank_runs_bitcoin_heading",
	"bank_runs_bitcoin_p1",
	"bank_runs_bitcoin_p2",
	"bank_runs_bitcoin_p3",
];

const T = {
	en: [
		"Banks lend out your deposits under fractional reserve banking. If too many people withdraw at once, banks can fail. Bitcoin you hold in your own wallet can't be lent out — so it can't get caught in a bank run.",
		"Bitcoin in your own wallet is 100% yours — nothing is lent out.",
		"Hold your own keys and there's nothing to insure — no one else can lend out or lose your bitcoin.",
		"Self-custodied bitcoin can't have a bank run",
		"When you hold bitcoin in your own wallet, you're not depositing your money in a bank. You are your own bank. No one can lend out your bitcoin without your knowledge, because you're the only one who can access it.",
		"That protection only applies to self-custody. Bitcoin held on an exchange or in an ETF depends on someone else — and exchanges can fail just like banks. In 2022, the FTX exchange collapsed when customers rushed to withdraw and their funds weren't there.",
		"Hold your own keys and you're truly in control of your money.",
	],
	...require("./part-a"),
	...require("./part-b"),
};

const locales = fs
	.readdirSync(I18N_DIR, { withFileTypes: true })
	.filter((d) => d.isDirectory())
	.map((d) => d.name);

for (const locale of locales) {
	const values = T[locale];
	if (!values || values.length !== KEYS.length) {
		throw new Error(`Bad or missing translations for ${locale}`);
	}
}

for (const locale of locales) {
	const file = path.join(I18N_DIR, locale, `bank-runs_${locale}.json`);
	const data = JSON.parse(fs.readFileSync(file, "utf8"));
	KEYS.forEach((key, i) => {
		if (!(key in data)) console.warn(`NEW key ${key} in ${locale}`);
		data[key] = T[locale][i];
	});
	data["@metadata"]["last-updated"] = TODAY;
	fs.writeFileSync(file, JSON.stringify(data, null, "\t") + "\n", "utf8");
}
console.log(`Updated ${KEYS.length} keys in ${locales.length} locales`);
