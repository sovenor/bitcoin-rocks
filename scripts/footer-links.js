// One-off: add the footer's site-link row labels (common_footer_link_*) to
// common_<locale>.json in every locale. Rendered by components/Footer.tsx.
//
// Run: node scripts/footer-links.js
const fs = require("fs");
const path = require("path");

const I18N_DIR = path.resolve(__dirname, "..", "i18n");
const TODAY = "2026-12-16";

const KEYS = [
	"common_footer_link_inflation",
	"common_footer_link_bank_runs",
	"common_footer_link_wallets",
	"common_footer_link_buy",
	"common_footer_link_lightning",
	"common_footer_link_node",
	"common_footer_link_stickers",
	"common_footer_link_flyers",
	"common_footer_link_business",
];

// [Inflation, Bank runs, Wallet guide, How to buy, Lightning, Run a node,
//  Stickers, Flyers, Bitcoin for business]
const T = {
	en: ["Inflation", "Bank runs", "Wallet guide", "How to buy", "Lightning", "Run a node", "Stickers", "Flyers", "Bitcoin for business"],
	af: ["Inflasie", "Banklope", "Beursiegids", "Hoe om te koop", "Lightning", "Bestuur 'n node", "Plakkers", "Pamflette", "Bitcoin vir besighede"],
	am: ["የዋጋ ግሽበት", "የባንክ ሩጫዎች", "የዋሌት መመሪያ", "እንዴት እንደሚገዛ", "Lightning", "ኖድ ያሂዱ", "ተለጣፊዎች", "በራሪ ወረቀቶች", "ቢትኮይን ለንግድ"],
	ar: ["التضخم", "التهافت المصرفي", "دليل المحافظ", "كيف تشتري", "Lightning", "شغّل عقدة", "الملصقات", "المنشورات", "البيتكوين للأعمال"],
	az: ["İnflyasiya", "Bank axınları", "Cüzdan bələdçisi", "Necə almalı", "Lightning", "Node işlədin", "Stikerlər", "Flayerlər", "Biznes üçün bitkoin"],
	bg: ["Инфлация", "Банкови паники", "Ръководство за портфейли", "Как да купите", "Lightning", "Пуснете нод", "Стикери", "Флаери", "Биткойн за бизнеса"],
	bn: ["মুদ্রাস্ফীতি", "ব্যাংক রান", "ওয়ালেট গাইড", "কীভাবে কিনবেন", "Lightning", "নোড চালান", "স্টিকার", "লিফলেট", "ব্যবসার জন্য বিটকয়েন"],
	ca: ["Inflació", "Pànics bancaris", "Guia de carteres", "Com comprar", "Lightning", "Executa un node", "Adhesius", "Fulletons", "Bitcoin per a empreses"],
	cs: ["Inflace", "Runy na banky", "Průvodce peněženkami", "Jak koupit", "Lightning", "Provozujte uzel", "Samolepky", "Letáky", "Bitcoin pro firmy"],
	da: ["Inflation", "Bankruns", "Wallet-guide", "Sådan køber du", "Lightning", "Kør en node", "Klistermærker", "Flyers", "Bitcoin til virksomheder"],
	de: ["Inflation", "Bank Runs", "Wallet-Leitfaden", "So kaufst du", "Lightning", "Node betreiben", "Sticker", "Flyer", "Bitcoin für Unternehmen"],
	el: ["Πληθωρισμός", "Τραπεζικοί πανικοί", "Οδηγός πορτοφολιών", "Πώς να αγοράσετε", "Lightning", "Τρέξτε έναν κόμβο", "Αυτοκόλλητα", "Φυλλάδια", "Bitcoin για επιχειρήσεις"],
	es: ["Inflación", "Corridas bancarias", "Guía de billeteras", "Cómo comprar", "Lightning", "Ejecuta un nodo", "Pegatinas", "Folletos", "Bitcoin para negocios"],
	et: ["Inflatsioon", "Pangajooksud", "Rahakoti juhend", "Kuidas osta", "Lightning", "Käivita sõlm", "Kleebised", "Lendlehed", "Bitcoin ettevõtetele"],
	eu: ["Inflazioa", "Banku-izualdiak", "Zorro-gida", "Nola erosi", "Lightning", "Exekutatu nodo bat", "Pegatinak", "Eskuorriak", "Bitcoin enpresentzat"],
	fa: ["تورم", "هجوم بانکی", "راهنمای کیف پول", "نحوه خرید", "Lightning", "یک نود اجرا کنید", "برچسب‌ها", "بروشورها", "بیت‌کوین برای کسب‌وکار"],
	fi: ["Inflaatio", "Pankkipaot", "Lompako-opas", "Näin ostat", "Lightning", "Pyöritä solmua", "Tarrat", "Lentolehtiset", "Bitcoin yrityksille"],
	fil: ["Implasyon", "Bank run", "Gabay sa wallet", "Paano bumili", "Lightning", "Magpatakbo ng node", "Mga sticker", "Mga flyer", "Bitcoin para sa negosyo"],
	fr: ["Inflation", "Paniques bancaires", "Guide des portefeuilles", "Comment acheter", "Lightning", "Faire tourner un nœud", "Autocollants", "Flyers", "Bitcoin pour les entreprises"],
	ga: ["Boilsciú", "Rití ar bhainc", "Treoir sparán", "Conas a cheannach", "Lightning", "Rith nód", "Greamáin", "Bileoga", "Bitcoin do ghnólachtaí"],
	ha: ["Hauhawar farashi", "Guguwar banki", "Jagoran walat", "Yadda ake saya", "Lightning", "Gudanar da node", "Sitika", "Takardun talla", "Bitcoin don kasuwanci"],
	he: ["אינפלציה", "ריצות על הבנק", "מדריך ארנקים", "איך לקנות", "Lightning", "הפעילו צומת", "מדבקות", "פליירים", "ביטקוין לעסקים"],
	hi: ["महंगाई", "बैंक रन", "वॉलेट गाइड", "कैसे खरीदें", "Lightning", "नोड चलाएँ", "स्टिकर", "पर्चे", "व्यवसायों के लिए बिटकॉइन"],
	hr: ["Inflacija", "Navale na banke", "Vodič za novčanike", "Kako kupiti", "Lightning", "Pokrenite čvor", "Naljepnice", "Letci", "Bitcoin za tvrtke"],
	hu: ["Infláció", "Bankrohamok", "Tárca útmutató", "Hogyan vásárolj", "Lightning", "Futtass csomópontot", "Matricák", "Szórólapok", "Bitcoin vállalkozásoknak"],
	id: ["Inflasi", "Rush bank", "Panduan dompet", "Cara membeli", "Lightning", "Jalankan node", "Stiker", "Selebaran", "Bitcoin untuk bisnis"],
	it: ["Inflazione", "Corse agli sportelli", "Guida ai wallet", "Come acquistare", "Lightning", "Gestisci un nodo", "Adesivi", "Volantini", "Bitcoin per le aziende"],
	ja: ["インフレ", "取り付け騒ぎ", "ウォレットガイド", "購入方法", "Lightning", "ノードを運用", "ステッカー", "チラシ", "ビジネス向けビットコイン"],
	ko: ["인플레이션", "뱅크런", "지갑 가이드", "구매 방법", "Lightning", "노드 운영하기", "스티커", "전단지", "비즈니스를 위한 비트코인"],
	lt: ["Infliacija", "Bankų panikos", "Piniginių gidas", "Kaip įsigyti", "Lightning", "Paleiskite mazgą", "Lipdukai", "Skrajutės", "Bitcoin verslui"],
	ms: ["Inflasi", "Larian bank", "Panduan dompet", "Cara membeli", "Lightning", "Jalankan nod", "Pelekat", "Risalah", "Bitcoin untuk perniagaan"],
	my: ["ငွေကြေးဖောင်းပွမှု", "ဘဏ်ငွေထုတ်လုမှုများ", "ပိုက်ဆံအိတ် လမ်းညွှန်", "ဝယ်ယူနည်း", "Lightning", "နုတ် လည်ပတ်ပါ", "စတစ်ကာများ", "လက်ကမ်းစာစောင်များ", "လုပ်ငန်းများအတွက် ဘစ်ကွိုင်း"],
	nb: ["Inflasjon", "Bankrush", "Lommebokguide", "Slik kjøper du", "Lightning", "Kjør en node", "Klistremerker", "Flygeblader", "Bitcoin for bedrifter"],
	nl: ["Inflatie", "Bankruns", "Walletgids", "Zo koop je", "Lightning", "Draai een node", "Stickers", "Flyers", "Bitcoin voor bedrijven"],
	ny: ["Kukwera kwa mitengo", "Zipwirikiti za banki", "Chitsogozo cha chikwama", "Momwe mungagulire", "Lightning", "Yendetsani node", "Zomata", "Mapepala otsatsa", "Bitcoin ya mabizinesi"],
	pa: ["ਮਹਿੰਗਾਈ", "ਬੈਂਕ ਰਨ", "ਵਾਲਿਟ ਗਾਈਡ", "ਕਿਵੇਂ ਖਰੀਦੀਏ", "Lightning", "ਨੋਡ ਚਲਾਓ", "ਸਟਿੱਕਰ", "ਪਰਚੇ", "ਕਾਰੋਬਾਰਾਂ ਲਈ ਬਿਟਕੋਇਨ"],
	pl: ["Inflacja", "Runy na banki", "Przewodnik po portfelach", "Jak kupić", "Lightning", "Uruchom węzeł", "Naklejki", "Ulotki", "Bitcoin dla firm"],
	pt: ["Inflação", "Corridas bancárias", "Guia de carteiras", "Como comprar", "Lightning", "Rode um nó", "Adesivos", "Panfletos", "Bitcoin para empresas"],
	ro: ["Inflație", "Panici bancare", "Ghid de portofele", "Cum să cumperi", "Lightning", "Rulează un nod", "Autocolante", "Fluturași", "Bitcoin pentru afaceri"],
	ru: ["Инфляция", "Набеги на банки", "Гид по кошелькам", "Как купить", "Lightning", "Запустите узел", "Стикеры", "Листовки", "Биткоин для бизнеса"],
	si: ["උද්ධමනය", "බැංකු ධාවන", "පසුම්බි මාර්ගෝපදේශය", "මිලදී ගන්නේ කෙසේද", "Lightning", "නෝඩයක් ධාවනය කරන්න", "ස්ටිකර්", "අත් පත්‍රිකා", "ව්‍යාපාර සඳහා බිට්කොයින්"],
	sk: ["Inflácia", "Runy na banky", "Sprievodca peňaženkami", "Ako kúpiť", "Lightning", "Prevádzkujte uzol", "Nálepky", "Letáky", "Bitcoin pre firmy"],
	sl: ["Inflacija", "Naskoki na banke", "Vodnik po denarnicah", "Kako kupiti", "Lightning", "Poženite vozlišče", "Nalepke", "Letaki", "Bitcoin za podjetja"],
	sv: ["Inflation", "Bankrusningar", "Plånboksguide", "Så köper du", "Lightning", "Kör en nod", "Klistermärken", "Flygblad", "Bitcoin för företag"],
	sw: ["Mfumuko wa bei", "Mikimbizano ya benki", "Mwongozo wa pochi", "Jinsi ya kununua", "Lightning", "Endesha nodi", "Stika", "Vipeperushi", "Bitcoin kwa biashara"],
	ta: ["பணவீக்கம்", "வங்கி ஓட்டங்கள்", "வாலட் வழிகாட்டி", "எப்படி வாங்குவது", "Lightning", "நோடை இயக்குங்கள்", "ஸ்டிக்கர்கள்", "துண்டுப்பிரசுரங்கள்", "வணிகங்களுக்கான பிட்காயின்"],
	th: ["เงินเฟ้อ", "การแห่ถอนเงิน", "คู่มือกระเป๋าเงิน", "วิธีซื้อ", "Lightning", "รันโหนด", "สติกเกอร์", "ใบปลิว", "บิตคอยน์สำหรับธุรกิจ"],
	tl: ["Implasyon", "Bank run", "Gabay sa wallet", "Paano bumili", "Lightning", "Magpatakbo ng node", "Mga sticker", "Mga flyer", "Bitcoin para sa negosyo"],
	tr: ["Enflasyon", "Banka hücumları", "Cüzdan rehberi", "Nasıl satın alınır", "Lightning", "Düğüm çalıştırın", "Çıkartmalar", "El ilanları", "İşletmeler için Bitcoin"],
	ur: ["مہنگائی", "بینک رن", "والیٹ گائیڈ", "کیسے خریدیں", "Lightning", "نوڈ چلائیں", "اسٹیکرز", "پرچے", "کاروبار کے لیے بٹ کوائن"],
	uz: ["Inflyatsiya", "Bank vahimalari", "Hamyon qo'llanmasi", "Qanday sotib olish", "Lightning", "Tugun ishga tushiring", "Stikerlar", "Varaqalar", "Biznes uchun bitkoin"],
	vi: ["Lạm phát", "Rút tiền ồ ạt", "Hướng dẫn ví", "Cách mua", "Lightning", "Chạy một node", "Nhãn dán", "Tờ rơi", "Bitcoin cho doanh nghiệp"],
	yo: ["Ìwọ̀n-owó-òjijì", "Ìsáré ilé-ìfowópamọ́", "Ìtọ́sọ́nà àpò-owó", "Bí a ṣe ń rà", "Lightning", "Ṣiṣẹ́ node kan", "Àwọn sítíkà", "Àwọn ìwé-ìpolówó", "Bitcoin fún iṣẹ́ òwò"],
	zh: ["通货膨胀", "银行挤兑", "钱包指南", "如何购买", "Lightning", "运行节点", "贴纸", "传单", "面向企业的比特币"],
	zu: ["Ukwehla kwenani lemali", "Ukugijimela amabhange", "Umhlahlandlela wesikhwama", "Indlela yokuthenga", "Lightning", "Qhuba i-node", "Izitikha", "Amaphepha esaziso", "I-Bitcoin yamabhizinisi"],
};

const locales = fs
	.readdirSync(I18N_DIR, { withFileTypes: true })
	.filter((d) => d.isDirectory())
	.map((d) => d.name);

for (const locale of locales) {
	if (!T[locale] || T[locale].length !== KEYS.length) {
		throw new Error(`Bad or missing translations for ${locale}`);
	}
}

for (const locale of locales) {
	const file = path.join(I18N_DIR, locale, `common_${locale}.json`);
	const data = JSON.parse(fs.readFileSync(file, "utf8"));
	KEYS.forEach((key, i) => {
		data[key] = T[locale][i];
	});
	data["@metadata"]["last-updated"] = TODAY;
	fs.writeFileSync(file, JSON.stringify(data, null, "\t") + "\n", "utf8");
}
console.log(`Wrote ${KEYS.length} footer link keys to ${locales.length} locales`);
