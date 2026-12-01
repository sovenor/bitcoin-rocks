#!/usr/bin/env node
/**
 * Adds the parachutesBTC "Free courses" card strings to every locale's
 * index_<lang>.json (homepage "you" / get-started section).
 *
 *   home_card_label_get_started_4   → inserted after home_card_label_get_started_3
 *   home_link_title_get_started_4   → inserted after home_link_title_get_started_3
 *   home_link_author_parachutes_btc → inserted after home_link_author_bitcoin_explorama
 *
 * Also bumps @metadata.last-updated. Idempotent.
 *
 * Usage: node scripts/parachutes-link/apply.js
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const I18N_ROOT = path.resolve(__dirname, "..", "..", "i18n");
const TODAY = new Date().toLocaleDateString("en-CA"); // local YYYY-MM-DD
const AUTHOR = "parachutesBTC"; // brand name — identical in every locale

const translations = {
	...require("./translations-a.js"),
	...require("./translations-b.js"),
};

function insertAfter(obj, anchorKey, newKey, value) {
	const out = {};
	let inserted = false;
	for (const [k, v] of Object.entries(obj)) {
		if (k === newKey) continue; // drop existing copy; re-inserted below
		out[k] = v;
		if (k === anchorKey) {
			out[newKey] = value;
			inserted = true;
		}
	}
	if (!inserted) throw new Error(`anchor key ${anchorKey} not found`);
	return out;
}

const locales = fs.readdirSync(I18N_ROOT).filter((d) => fs.statSync(path.join(I18N_ROOT, d)).isDirectory());
const missing = locales.filter((l) => !translations[l]);
if (missing.length) throw new Error(`No translation for: ${missing.join(", ")}`);

for (const lang of locales) {
	const file = path.join(I18N_ROOT, lang, `index_${lang}.json`);
	let json = JSON.parse(fs.readFileSync(file, "utf8"));
	const [label, title] = translations[lang];

	json = insertAfter(json, "home_card_label_get_started_3", "home_card_label_get_started_4", label);
	json = insertAfter(json, "home_link_title_get_started_3", "home_link_title_get_started_4", title);
	json = insertAfter(json, "home_link_author_bitcoin_explorama", "home_link_author_parachutes_btc", AUTHOR);
	json["@metadata"]["last-updated"] = TODAY;

	fs.writeFileSync(file, JSON.stringify(json, null, "\t") + "\n", "utf8");
	console.log(`✓ ${lang}`);
}
console.log(`Updated ${locales.length} locales.`);
