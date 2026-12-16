// One-off: add `home_meta_description` to index_<locale>.json in every
// locale. Replaces the homepage's use of `home_intro` (a UI instruction —
// "Tap on a category below…") as its meta/OG description.
//
// `{count}` is filled at render time with the number of site locales,
// formatted in the page's locale, so it never goes stale.
//
// Run: node scripts/home-meta-description.js
const fs = require("fs");
const path = require("path");

const I18N_DIR = path.resolve(__dirname, "..", "i18n");
const TODAY = "2026-12-16";
const KEY = "home_meta_description";

const T = {
	en: "A free, beginner-friendly guide to Bitcoin — why it's better money, how it's changing the world, and how to buy and store it safely. Available in {count} languages.",
	af: "'n Gratis, beginnervriendelike gids tot Bitcoin — waarom dit beter geld is, hoe dit die wêreld verander, en hoe om dit veilig te koop en te stoor. Beskikbaar in {count} tale.",
	am: "ነፃ፣ ለጀማሪዎች ቀላል የሆነ የቢትኮይን መመሪያ — ለምን የተሻለ ገንዘብ እንደሆነ፣ ዓለምን እንዴት እየቀየረ እንደሆነ፣ እና እንዴት በደህንነት መግዛትና ማስቀመጥ እንደሚቻል። በ{count} ቋንቋዎች ይገኛል።",
	ar: "دليل مجاني وسهل للمبتدئين عن البيتكوين — لماذا هو مال أفضل، وكيف يغيّر العالم، وكيف تشتريه وتحفظه بأمان. متوفر بـ {count} لغة.",
	az: "Bitcoin üzrə pulsuz, yeni başlayanlar üçün bələdçi — niyə daha yaxşı puldur, dünyanı necə dəyişir, onu necə təhlükəsiz almaq və saxlamaq olar. {count} dildə mövcuddur.",
	bg: "Безплатно ръководство за Биткойн за начинаещи — защо е по-добри пари, как променя света и как да го купите и съхранявате безопасно. Налично на {count} езика.",
	bn: "বিটকয়েনের একটি বিনামূল্যের, নতুনদের জন্য সহজ গাইড — কেন এটি উন্নত অর্থ, কীভাবে এটি বিশ্বকে বদলে দিচ্ছে, এবং কীভাবে নিরাপদে কিনবেন ও সংরক্ষণ করবেন। {count}টি ভাষায় উপলব্ধ।",
	ca: "Una guia gratuïta i senzilla per a principiants sobre Bitcoin — per què és millor diner, com està canviant el món i com comprar-lo i guardar-lo de forma segura. Disponible en {count} idiomes.",
	cs: "Bezplatný průvodce bitcoinem pro začátečníky — proč jsou to lepší peníze, jak mění svět a jak ho bezpečně koupit a uložit. K dispozici v {count} jazycích.",
	da: "En gratis, begyndervenlig guide til Bitcoin — hvorfor det er bedre penge, hvordan det ændrer verden, og hvordan du køber og opbevarer det sikkert. Tilgængelig på {count} sprog.",
	de: "Ein kostenloser, einsteigerfreundlicher Leitfaden zu Bitcoin — warum es besseres Geld ist, wie es die Welt verändert und wie du es sicher kaufst und aufbewahrst. Verfügbar in {count} Sprachen.",
	el: "Ένας δωρεάν οδηγός για το Bitcoin για αρχάριους — γιατί είναι καλύτερο χρήμα, πώς αλλάζει τον κόσμο και πώς να το αγοράσετε και να το φυλάξετε με ασφάλεια. Διαθέσιμο σε {count} γλώσσες.",
	es: "Una guía gratuita y sencilla para principiantes sobre Bitcoin: por qué es mejor dinero, cómo está cambiando el mundo y cómo comprarlo y guardarlo de forma segura. Disponible en {count} idiomas.",
	et: "Tasuta, algajasõbralik Bitcoini juhend — miks see on parem raha, kuidas see maailma muudab ning kuidas seda turvaliselt osta ja hoida. Saadaval {count} keeles.",
	eu: "Bitcoini buruzko gida doakoa eta hasiberrientzat erraza — zergatik den diru hobea, nola ari den mundua aldatzen, eta nola erosi eta modu seguruan gorde. {count} hizkuntzatan eskuragarri.",
	fa: "راهنمای رایگان و ساده بیت‌کوین برای تازه‌کارها — چرا پول بهتری است، چگونه جهان را تغییر می‌دهد و چگونه آن را با امنیت بخرید و نگه دارید. در دسترس به {count} زبان.",
	fi: "Ilmainen, aloittelijaystävällinen opas Bitcoiniin — miksi se on parempaa rahaa, miten se muuttaa maailmaa ja miten sitä ostetaan ja säilytetään turvallisesti. Saatavilla {count} kielellä.",
	fil: "Isang libre at madaling gabay sa Bitcoin para sa mga baguhan — kung bakit ito mas mabuting pera, paano nito binabago ang mundo, at paano ito ligtas na bilhin at itago. Available sa {count} wika.",
	fr: "Un guide gratuit et accessible aux débutants sur Bitcoin : pourquoi c'est une meilleure monnaie, comment il change le monde, et comment l'acheter et le conserver en toute sécurité. Disponible en {count} langues.",
	ga: "Treoir saor in aisce do thosaitheoirí ar Bitcoin — cén fáth gur airgead níos fearr é, conas atá sé ag athrú an domhain, agus conas é a cheannach agus a stóráil go sábháilte. Ar fáil i {count} teanga.",
	ha: "Jagora kyauta mai sauƙi ga masu farawa game da Bitcoin — dalilin da ya sa kuɗi ne mafi kyau, yadda yake canza duniya, da yadda ake saya da adana shi lafiya. Akwai shi a harsuna {count}.",
	he: "מדריך חינמי וידידותי למתחילים לביטקוין — למה הוא כסף טוב יותר, איך הוא משנה את העולם, ואיך לקנות ולשמור אותו בבטחה. זמין ב-{count} שפות.",
	hi: "बिटकॉइन के लिए एक मुफ़्त, शुरुआती-अनुकूल गाइड — यह बेहतर पैसा क्यों है, यह दुनिया को कैसे बदल रहा है, और इसे सुरक्षित रूप से कैसे खरीदें और रखें। {count} भाषाओं में उपलब्ध।",
	hr: "Besplatan vodič kroz Bitcoin za početnike — zašto je bolji novac, kako mijenja svijet te kako ga sigurno kupiti i pohraniti. Dostupno na {count} jezika.",
	hu: "Ingyenes, kezdőbarát útmutató a Bitcoinhoz — miért jobb pénz, hogyan változtatja meg a világot, és hogyan vásárolhatod meg és tárolhatod biztonságosan. Elérhető {count} nyelven.",
	id: "Panduan Bitcoin gratis yang ramah pemula — mengapa Bitcoin adalah uang yang lebih baik, bagaimana ia mengubah dunia, dan cara membeli serta menyimpannya dengan aman. Tersedia dalam {count} bahasa.",
	it: "Una guida gratuita e adatta ai principianti su Bitcoin: perché è denaro migliore, come sta cambiando il mondo e come acquistarlo e custodirlo in sicurezza. Disponibile in {count} lingue.",
	ja: "初心者向けの無料ビットコインガイド — なぜより優れたお金なのか、どのように世界を変えているのか、そして安全に購入・保管する方法。{count}言語で公開中。",
	ko: "초보자를 위한 무료 비트코인 가이드 — 왜 더 나은 돈인지, 어떻게 세상을 바꾸고 있는지, 그리고 안전하게 구매하고 보관하는 방법. {count}개 언어로 제공됩니다.",
	lt: "Nemokamas, pradedantiesiems pritaikytas Bitcoin vadovas — kodėl tai geresni pinigai, kaip jie keičia pasaulį ir kaip juos saugiai įsigyti bei laikyti. Prieinamas {count} kalbomis.",
	ms: "Panduan Bitcoin percuma yang mesra pemula — mengapa ia wang yang lebih baik, bagaimana ia mengubah dunia, dan cara membeli serta menyimpannya dengan selamat. Tersedia dalam {count} bahasa.",
	my: "ဘစ်ကွိုင်းအတွက် အခမဲ့ အစပြုသူများအတွက် လမ်းညွှန် — ဘာကြောင့် ပိုကောင်းသော ငွေဖြစ်သလဲ၊ ကမ္ဘာကို ဘယ်လိုပြောင်းလဲနေသလဲ၊ ဘယ်လို လုံခြုံစွာ ဝယ်ယူ သိမ်းဆည်းရမလဲ။ ဘာသာစကား {count} မျိုးဖြင့် ရရှိနိုင်သည်။",
	nb: "En gratis, nybegynnervennlig guide til Bitcoin — hvorfor det er bedre penger, hvordan det endrer verden, og hvordan du kjøper og oppbevarer det trygt. Tilgjengelig på {count} språk.",
	nl: "Een gratis, beginnersvriendelijke gids over Bitcoin — waarom het beter geld is, hoe het de wereld verandert en hoe je het veilig koopt en bewaart. Beschikbaar in {count} talen.",
	ny: "Chitsogozo chaulere komanso chosavuta kwa oyamba za Bitcoin — chifukwa chake ndi ndalama yabwino, momwe ikusinthira dziko, komanso momwe mungagulire ndi kusunga mosamala. Ikupezeka m'zilankhulo {count}.",
	pa: "ਬਿਟਕੋਇਨ ਲਈ ਇੱਕ ਮੁਫ਼ਤ, ਸ਼ੁਰੂਆਤੀਆਂ ਲਈ ਆਸਾਨ ਗਾਈਡ — ਇਹ ਬਿਹਤਰ ਪੈਸਾ ਕਿਉਂ ਹੈ, ਇਹ ਦੁਨੀਆ ਨੂੰ ਕਿਵੇਂ ਬਦਲ ਰਿਹਾ ਹੈ, ਅਤੇ ਇਸਨੂੰ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਕਿਵੇਂ ਖਰੀਦਣਾ ਅਤੇ ਰੱਖਣਾ ਹੈ। {count} ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਉਪਲਬਧ।",
	pl: "Darmowy przewodnik po Bitcoinie dla początkujących — dlaczego to lepszy pieniądz, jak zmienia świat i jak bezpiecznie go kupić i przechowywać. Dostępny w {count} językach.",
	pt: "Um guia gratuito e acessível para iniciantes sobre Bitcoin — por que é um dinheiro melhor, como está mudando o mundo e como comprá-lo e guardá-lo com segurança. Disponível em {count} idiomas.",
	ro: "Un ghid gratuit despre Bitcoin pentru începători — de ce sunt bani mai buni, cum schimbă lumea și cum să-l cumperi și să-l păstrezi în siguranță. Disponibil în {count} de limbi.",
	ru: "Бесплатное руководство по биткоину для начинающих — почему это лучшие деньги, как он меняет мир и как безопасно его купить и хранить. Доступно на {count} языках.",
	si: "බිට්කොයින් සඳහා නොමිලේ, ආරම්භකයින්ට පහසු මාර්ගෝපදේශයක් — එය වඩා හොඳ මුදල් වන්නේ ඇයි, එය ලෝකය වෙනස් කරන්නේ කෙසේද, සහ එය ආරක්ෂිතව මිලදී ගෙන ගබඩා කරන්නේ කෙසේද. භාෂා {count}කින් ලබා ගත හැක.",
	sk: "Bezplatný sprievodca bitcoinom pre začiatočníkov — prečo sú to lepšie peniaze, ako mení svet a ako ho bezpečne kúpiť a uložiť. Dostupné v {count} jazykoch.",
	sl: "Brezplačen vodnik po Bitcoinu za začetnike — zakaj je boljši denar, kako spreminja svet ter kako ga varno kupiti in hraniti. Na voljo v {count} jezikih.",
	sv: "En gratis, nybörjarvänlig guide till Bitcoin — varför det är bättre pengar, hur det förändrar världen och hur du köper och förvarar det säkert. Tillgänglig på {count} språk.",
	sw: "Mwongozo wa bure na rahisi kwa wanaoanza kuhusu Bitcoin — kwa nini ni pesa bora, jinsi inavyobadilisha dunia, na jinsi ya kuinunua na kuihifadhi kwa usalama. Inapatikana kwa lugha {count}.",
	ta: "பிட்காயினுக்கான இலவச, தொடக்கநிலையாளர்களுக்கு எளிய வழிகாட்டி — இது ஏன் சிறந்த பணம், இது உலகை எப்படி மாற்றுகிறது, மேலும் அதை எப்படி பாதுகாப்பாக வாங்கி சேமிப்பது. {count} மொழிகளில் கிடைக்கிறது.",
	th: "คู่มือบิตคอยน์ฟรีสำหรับมือใหม่ — ทำไมบิตคอยน์จึงเป็นเงินที่ดีกว่า บิตคอยน์กำลังเปลี่ยนโลกอย่างไร และวิธีซื้อและเก็บรักษาอย่างปลอดภัย มีให้บริการ {count} ภาษา",
	tl: "Isang libre at madaling gabay sa Bitcoin para sa mga baguhan — kung bakit ito mas mabuting pera, paano nito binabago ang mundo, at paano ito ligtas na bilhin at itago. Makukuha sa {count} wika.",
	tr: "Yeni başlayanlar için ücretsiz bir Bitcoin rehberi — neden daha iyi para olduğu, dünyayı nasıl değiştirdiği ve nasıl güvenle satın alınıp saklanacağı. {count} dilde mevcut.",
	ur: "بٹ کوائن کے لیے ایک مفت، نئے سیکھنے والوں کے لیے آسان گائیڈ — یہ بہتر پیسہ کیوں ہے، یہ دنیا کو کیسے بدل رہا ہے، اور اسے محفوظ طریقے سے کیسے خریدیں اور رکھیں۔ {count} زبانوں میں دستیاب۔",
	uz: "Bitcoin bo'yicha bepul, yangi boshlovchilar uchun qo'llanma — nega u yaxshiroq pul, dunyoni qanday o'zgartirmoqda va uni qanday xavfsiz sotib olish va saqlash mumkin. {count} tilda mavjud.",
	vi: "Hướng dẫn Bitcoin miễn phí, dễ hiểu cho người mới — vì sao đây là đồng tiền tốt hơn, nó đang thay đổi thế giới ra sao, và cách mua và lưu trữ an toàn. Có sẵn bằng {count} ngôn ngữ.",
	yo: "Ìtọ́sọ́nà ọ̀fẹ́ tí ó rọrùn fún àwọn olùbẹ̀rẹ̀ nípa Bitcoin — ìdí tí ó fi jẹ́ owó tó dára jù, bí ó ṣe ń yí ayé padà, àti bí a ṣe lè rà á àti tọ́jú rẹ̀ láìléwu. Ó wà ní èdè {count}.",
	zh: "免费、适合新手的比特币指南——为什么它是更好的货币、它如何改变世界，以及如何安全地购买和保管。提供 {count} 种语言版本。",
	zu: "Umhlahlandlela wamahhala, olula kwabaqalayo nge-Bitcoin — ukuthi kungani iyimali engcono, ukuthi ishintsha kanjani umhlaba, nokuthi ungayithenga futhi uyigcine kanjani ngokuphepha. Iyatholakala ngezilimi ezingu-{count}.",
};

const locales = fs
	.readdirSync(I18N_DIR, { withFileTypes: true })
	.filter((d) => d.isDirectory())
	.map((d) => d.name);

const missing = locales.filter((l) => !T[l]);
if (missing.length) throw new Error("Missing translations: " + missing.join(", "));

for (const locale of locales) {
	const file = path.join(I18N_DIR, locale, `index_${locale}.json`);
	const data = JSON.parse(fs.readFileSync(file, "utf8"));
	// Insert right after home_intro so related keys sit together.
	const out = {};
	for (const [k, v] of Object.entries(data)) {
		if (k === KEY) continue;
		out[k] = v;
		if (k === "home_intro") out[KEY] = T[locale];
	}
	if (!(KEY in out)) out[KEY] = T[locale];
	out["@metadata"]["last-updated"] = TODAY;
	fs.writeFileSync(file, JSON.stringify(out, null, "\t") + "\n", "utf8");
}
console.log(`Wrote ${KEY} to ${locales.length} locales`);
