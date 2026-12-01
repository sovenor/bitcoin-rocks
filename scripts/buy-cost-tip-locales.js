// One-off: add the /buy Step 3 "compare the total cost" tip keys
// (added to English in scripts/buy-cost-tip-en.js) to every other locale.
//
// Keys: buy_cost_tip_label, buy_cost_tip, buy_cost_tip_link,
//       sources_fiat2bitcoin_quote_comparison
//
// Run: node scripts/buy-cost-tip-locales.js
const fs = require("fs");
const path = require("path");

const TODAY = "2026-11-30";
const I18N = path.resolve(__dirname, "..", "i18n");

// [label, tip, link, source]
const T = {
	af: [
		"Wenk",
		"Wanneer jy aanbiedinge vergelyk, kyk na die totale koste — die prys plus enige afsonderlike fooie — en hoeveel Bitcoin jy werklik kry, nie net die opskrifprys nie.",
		"Sien 'n uitgewerkte voorbeeld",
		"Fiat2Bitcoin — Hoe om Bitcoin-aankoopkwotasies te vergelyk",
	],
	am: [
		"ጠቃሚ ምክር",
		"ቅናሾችን ስታወዳድሩ፣ የተገለጸውን ዋጋ ብቻ ሳይሆን ጠቅላላ ወጪውን — ዋጋው እና ማንኛውም የተለየ ክፍያ — እና በእርግጥ ምን ያህል ቢትኮይን እንደምታገኙ ይመልከቱ።",
		"የተሠራ ምሳሌ ይመልከቱ",
		"Fiat2Bitcoin — የቢትኮይን ግዢ ዋጋ ጥቅሶችን እንዴት ማወዳደር እንደሚቻል",
	],
	ar: [
		"نصيحة",
		"عند مقارنة العروض، انظر إلى التكلفة الإجمالية — السعر بالإضافة إلى أي رسوم منفصلة — وكمية البيتكوين التي تحصل عليها فعلاً، وليس السعر المعلن فقط.",
		"شاهد مثالاً عملياً",
		"Fiat2Bitcoin — كيفية مقارنة عروض أسعار شراء البيتكوين",
	],
	az: [
		"Məsləhət",
		"Təklifləri müqayisə edərkən yalnız elan olunan qiymətə deyil, ümumi xərcə — qiymət üstəgəl istənilən ayrıca haqlar — və əslində nə qədər Bitcoin aldığınıza baxın.",
		"İşlənmiş nümunəyə baxın",
		"Fiat2Bitcoin — Bitcoin alış təkliflərini necə müqayisə etmək olar",
	],
	bg: [
		"Съвет",
		"Когато сравнявате оферти, гледайте общата цена — цената плюс всички отделни такси — и колко Bitcoin реално получавате, а не само обявената цена.",
		"Вижте разработен пример",
		"Fiat2Bitcoin — Как да сравнявате оферти за покупка на Bitcoin",
	],
	bn: [
		"টিপ",
		"অফার তুলনা করার সময় শুধু প্রদর্শিত দাম নয়, মোট খরচ — দাম এবং যেকোনো আলাদা ফি — আর আপনি আসলে কতটা Bitcoin পাচ্ছেন তা দেখুন।",
		"একটি কার্যকর উদাহরণ দেখুন",
		"Fiat2Bitcoin — Bitcoin কেনার দর কীভাবে তুলনা করবেন",
	],
	ca: [
		"Consell",
		"Quan comparis ofertes, fixa't en el cost total — el preu més qualsevol comissió separada — i en quant Bitcoin obtens realment, no només en el preu anunciat.",
		"Mira un exemple pràctic",
		"Fiat2Bitcoin — Com comparar pressupostos de compra de Bitcoin",
	],
	cs: [
		"Rada",
		"Při porovnávání nabídek sledujte celkové náklady — cenu plus případné samostatné poplatky — a kolik Bitcoinu skutečně dostanete, nejen inzerovanou cenu.",
		"Podívejte se na vzorový příklad",
		"Fiat2Bitcoin — Jak porovnávat nabídky na nákup Bitcoinu",
	],
	da: [
		"Råd",
		"Når du sammenligner tilbud, så se på den samlede pris — prisen plus eventuelle separate gebyrer — og hvor meget Bitcoin du faktisk får, ikke kun den annoncerede pris.",
		"Se et gennemregnet eksempel",
		"Fiat2Bitcoin — Sådan sammenligner du tilbud på køb af Bitcoin",
	],
	de: [
		"Tipp",
		"Achte beim Vergleichen von Angeboten auf die Gesamtkosten — den Preis plus alle separaten Gebühren — und darauf, wie viel Bitcoin du tatsächlich bekommst, nicht nur auf den beworbenen Preis.",
		"Sieh dir ein Rechenbeispiel an",
		"Fiat2Bitcoin — So vergleichst du Angebote für den Bitcoin-Kauf",
	],
	el: [
		"Συμβουλή",
		"Όταν συγκρίνετε προσφορές, κοιτάξτε το συνολικό κόστος — την τιμή συν τυχόν ξεχωριστές χρεώσεις — και πόσο Bitcoin παίρνετε πραγματικά, όχι μόνο τη διαφημιζόμενη τιμή.",
		"Δείτε ένα λυμένο παράδειγμα",
		"Fiat2Bitcoin — Πώς να συγκρίνετε προσφορές αγοράς Bitcoin",
	],
	es: [
		"Consejo",
		"Al comparar ofertas, fíjate en el costo total — el precio más cualquier comisión aparte — y en cuánto Bitcoin recibes realmente, no solo en el precio anunciado.",
		"Mira un ejemplo práctico",
		"Fiat2Bitcoin — Cómo comparar cotizaciones de compra de Bitcoin",
	],
	et: [
		"Nõuanne",
		"Pakkumisi võrreldes vaata kogukulu — hinda koos kõigi eraldi tasudega — ja seda, kui palju Bitcoini sa tegelikult saad, mitte ainult reklaamitud hinda.",
		"Vaata läbitöötatud näidet",
		"Fiat2Bitcoin — Kuidas võrrelda Bitcoini ostupakkumisi",
	],
	eu: [
		"Aholkua",
		"Eskaintzak alderatzean, begiratu kostu osoari — prezioa gehi aparteko kuotak — eta benetan zenbat Bitcoin jasotzen duzun, ez iragarritako prezioari soilik.",
		"Ikusi adibide landu bat",
		"Fiat2Bitcoin — Nola alderatu Bitcoin erosteko aurrekontuak",
	],
	fa: [
		"نکته",
		"هنگام مقایسه پیشنهادها، به هزینه کل — قیمت به‌علاوه هر کارمزد جداگانه — و مقدار بیت‌کوینی که واقعاً دریافت می‌کنید نگاه کنید، نه فقط قیمت اعلام‌شده.",
		"یک مثال حل‌شده را ببینید",
		"Fiat2Bitcoin — نحوه مقایسه قیمت‌های پیشنهادی خرید بیت‌کوین",
	],
	fi: [
		"Vinkki",
		"Kun vertailet tarjouksia, katso kokonaiskustannusta — hintaa ja mahdollisia erillisiä maksuja — ja sitä, kuinka paljon Bitcoinia todella saat, älä pelkkää mainostettua hintaa.",
		"Katso laskettu esimerkki",
		"Fiat2Bitcoin — Kuinka vertailla Bitcoinin ostotarjouksia",
	],
	fil: [
		"Payo",
		"Kapag naghahambing ng mga alok, tingnan ang kabuuang gastos — ang presyo kasama ang anumang hiwalay na bayarin — at kung gaano karaming Bitcoin ang talagang makukuha mo, hindi lang ang nakaanunsyong presyo.",
		"Tingnan ang isang halimbawang kinuwenta",
		"Fiat2Bitcoin — Paano paghambingin ang mga quote sa pagbili ng Bitcoin",
	],
	fr: [
		"Astuce",
		"Lorsque vous comparez des offres, regardez le coût total — le prix plus les éventuels frais séparés — et la quantité de Bitcoin que vous obtenez réellement, pas seulement le prix affiché.",
		"Voir un exemple chiffré",
		"Fiat2Bitcoin — Comment comparer des devis d'achat de Bitcoin",
	],
	ga: [
		"Leid",
		"Agus tairiscintí á gcur i gcomparáid agat, féach ar an gcostas iomlán — an praghas móide aon táillí ar leith — agus cé mhéad Bitcoin a fhaigheann tú i ndáiríre, ní hamháin an praghas fógartha.",
		"Féach ar shampla oibrithe",
		"Fiat2Bitcoin — Conas luachana ceannaigh Bitcoin a chur i gcomparáid",
	],
	ha: [
		"Shawara",
		"Lokacin da kake kwatanta tayi, duba jimillar kuɗi — farashin tare da kowane ƙarin kuɗi daban — da yawan Bitcoin da kake samu a zahiri, ba kawai farashin da aka tallata ba.",
		"Duba misalin da aka warware",
		"Fiat2Bitcoin — Yadda ake kwatanta farashin sayen Bitcoin",
	],
	he: [
		"טיפ",
		"כשאתם משווים הצעות, הסתכלו על העלות הכוללת — המחיר בתוספת עמלות נפרדות — ועל כמות הביטקוין שאתם מקבלים בפועל, ולא רק על המחיר המפורסם.",
		"ראו דוגמה מחושבת",
		"Fiat2Bitcoin — איך להשוות הצעות מחיר לקניית ביטקוין",
	],
	hi: [
		"सुझाव",
		"ऑफ़र की तुलना करते समय केवल दिखाई गई कीमत नहीं, बल्कि कुल लागत — कीमत और कोई भी अलग शुल्क — और आपको वास्तव में कितना Bitcoin मिलता है, यह देखें।",
		"एक हल किया हुआ उदाहरण देखें",
		"Fiat2Bitcoin — Bitcoin खरीद के कोटेशन की तुलना कैसे करें",
	],
	hr: [
		"Savjet",
		"Kada uspoređujete ponude, gledajte ukupni trošak — cijenu plus sve zasebne naknade — i koliko Bitcoina zapravo dobivate, a ne samo oglašenu cijenu.",
		"Pogledajte razrađeni primjer",
		"Fiat2Bitcoin — Kako usporediti ponude za kupnju Bitcoina",
	],
	hu: [
		"Tipp",
		"Ajánlatok összehasonlításakor a teljes költséget nézd — az árat és az esetleges külön díjakat —, valamint azt, hogy ténylegesen mennyi Bitcoint kapsz, ne csak a hirdetett árat.",
		"Nézz meg egy kidolgozott példát",
		"Fiat2Bitcoin — Hogyan hasonlítsd össze a Bitcoin-vásárlási ajánlatokat",
	],
	id: [
		"Tips",
		"Saat membandingkan penawaran, lihat total biayanya — harga ditambah biaya terpisah apa pun — dan berapa banyak Bitcoin yang benar-benar Anda dapatkan, bukan hanya harga yang diiklankan.",
		"Lihat contoh perhitungan",
		"Fiat2Bitcoin — Cara membandingkan penawaran harga pembelian Bitcoin",
	],
	it: [
		"Consiglio",
		"Quando confronti le offerte, guarda il costo totale — il prezzo più eventuali commissioni separate — e quanti Bitcoin ricevi davvero, non solo il prezzo pubblicizzato.",
		"Vedi un esempio pratico",
		"Fiat2Bitcoin — Come confrontare i preventivi di acquisto di Bitcoin",
	],
	ja: [
		"ヒント",
		"購入先を比較するときは、表示価格だけでなく、総コスト（価格と別途かかる手数料の合計）と、実際に受け取れるビットコインの量を確認しましょう。",
		"計算例を見る",
		"Fiat2Bitcoin — ビットコイン購入見積もりの比較方法",
	],
	ko: [
		"팁",
		"구매처를 비교할 때는 표시된 가격만 보지 말고, 총비용(가격과 별도 수수료의 합계)과 실제로 받게 되는 비트코인의 양을 확인하세요.",
		"계산 예시 보기",
		"Fiat2Bitcoin — 비트코인 구매 견적 비교 방법",
	],
	lt: [
		"Patarimas",
		"Lygindami pasiūlymus žiūrėkite į bendrą kainą — kainą ir visus atskirus mokesčius — ir į tai, kiek Bitcoin iš tikrųjų gaunate, o ne tik į reklamuojamą kainą.",
		"Peržiūrėkite išspręstą pavyzdį",
		"Fiat2Bitcoin — Kaip palyginti Bitcoin pirkimo pasiūlymus",
	],
	ms: [
		"Petua",
		"Apabila membandingkan tawaran, lihat jumlah kos — harga serta sebarang yuran berasingan — dan berapa banyak Bitcoin yang anda benar-benar dapat, bukan hanya harga yang diiklankan.",
		"Lihat contoh pengiraan",
		"Fiat2Bitcoin — Cara membandingkan sebut harga pembelian Bitcoin",
	],
	my: [
		"အကြံပြုချက်",
		"ကမ်းလှမ်းချက်များကို နှိုင်းယှဉ်သည့်အခါ ကြော်ငြာထားသောစျေးနှုန်းကိုသာမက စုစုပေါင်းကုန်ကျစရိတ် — စျေးနှုန်းနှင့် သီးခြားကောက်ခံသည့်အခကြေးငွေများ — နှင့် သင်အမှန်တကယ်ရရှိမည့် Bitcoin ပမာဏကို ကြည့်ပါ။",
		"တွက်ချက်ပြထားသော ဥပမာကို ကြည့်ပါ",
		"Fiat2Bitcoin — Bitcoin ဝယ်ယူမှုစျေးနှုန်းများကို နှိုင်းယှဉ်နည်း",
	],
	nb: [
		"Tips",
		"Når du sammenligner tilbud, se på totalkostnaden — prisen pluss eventuelle separate gebyrer — og hvor mye Bitcoin du faktisk får, ikke bare den annonserte prisen.",
		"Se et utregnet eksempel",
		"Fiat2Bitcoin — Slik sammenligner du tilbud på kjøp av Bitcoin",
	],
	nl: [
		"Tip",
		"Kijk bij het vergelijken van aanbiedingen naar de totale kosten — de prijs plus eventuele aparte kosten — en hoeveel Bitcoin je echt krijgt, niet alleen naar de geadverteerde prijs.",
		"Bekijk een uitgewerkt voorbeeld",
		"Fiat2Bitcoin — Zo vergelijk je offertes voor het kopen van Bitcoin",
	],
	ny: [
		"Malangizo",
		"Mukamayerekeza zopereka, yang'anani mtengo wonse — mtengo kuphatikiza ndalama zina zilizonse zosiyana — ndi kuchuluka kwa Bitcoin komwe mumalandira kwenikweni, osati mtengo wolengezedwa wokha.",
		"Onani chitsanzo chowerengedwa",
		"Fiat2Bitcoin — Momwe mungayerekezere mitengo yogulira Bitcoin",
	],
	pa: [
		"ਸੁਝਾਅ",
		"ਪੇਸ਼ਕਸ਼ਾਂ ਦੀ ਤੁਲਨਾ ਕਰਦੇ ਸਮੇਂ ਸਿਰਫ਼ ਦਿਖਾਈ ਗਈ ਕੀਮਤ ਨਹੀਂ, ਸਗੋਂ ਕੁੱਲ ਲਾਗਤ — ਕੀਮਤ ਅਤੇ ਕੋਈ ਵੀ ਵੱਖਰੀ ਫ਼ੀਸ — ਅਤੇ ਤੁਹਾਨੂੰ ਅਸਲ ਵਿੱਚ ਕਿੰਨਾ ਬਿਟਕੌਇਨ ਮਿਲਦਾ ਹੈ, ਇਹ ਦੇਖੋ।",
		"ਇੱਕ ਹੱਲ ਕੀਤੀ ਉਦਾਹਰਨ ਦੇਖੋ",
		"Fiat2Bitcoin — ਬਿਟਕੌਇਨ ਖਰੀਦ ਦੇ ਕੋਟੇਸ਼ਨਾਂ ਦੀ ਤੁਲਨਾ ਕਿਵੇਂ ਕਰੀਏ",
	],
	pl: [
		"Wskazówka",
		"Porównując oferty, patrz na całkowity koszt — cenę plus wszelkie osobne opłaty — i na to, ile Bitcoina faktycznie dostajesz, a nie tylko na reklamowaną cenę.",
		"Zobacz przykład z obliczeniami",
		"Fiat2Bitcoin — Jak porównywać oferty zakupu Bitcoina",
	],
	pt: [
		"Dica",
		"Ao comparar ofertas, observe o custo total — o preço mais quaisquer taxas separadas — e quanto Bitcoin você realmente recebe, não apenas o preço anunciado.",
		"Veja um exemplo prático",
		"Fiat2Bitcoin — Como comparar cotações de compra de Bitcoin",
	],
	ro: [
		"Sfat",
		"Când compari oferte, uită-te la costul total — prețul plus orice comisioane separate — și la câți Bitcoin primești de fapt, nu doar la prețul afișat.",
		"Vezi un exemplu calculat",
		"Fiat2Bitcoin — Cum să compari ofertele de cumpărare de Bitcoin",
	],
	ru: [
		"Совет",
		"Сравнивая предложения, смотрите на общую стоимость — цену плюс любые отдельные комиссии — и на то, сколько Биткоина вы на самом деле получаете, а не только на заявленную цену.",
		"Посмотреть разобранный пример",
		"Fiat2Bitcoin — Как сравнивать предложения о покупке Биткоина",
	],
	si: [
		"ඉඟිය",
		"දීමනා සසඳන විට, ප්‍රචාරය කළ මිල පමණක් නොව, මුළු පිරිවැය — මිල සහ ඕනෑම වෙනම ගාස්තුවක් — සහ ඔබට ඇත්තටම ලැබෙන Bitcoin ප්‍රමාණය බලන්න.",
		"විසඳූ උදාහරණයක් බලන්න",
		"Fiat2Bitcoin — Bitcoin මිලදී ගැනීමේ මිල ගණන් සසඳන ආකාරය",
	],
	sk: [
		"Rada",
		"Pri porovnávaní ponúk sledujte celkové náklady — cenu plus prípadné samostatné poplatky — a koľko Bitcoinu skutočne dostanete, nie len inzerovanú cenu.",
		"Pozrite si vzorový príklad",
		"Fiat2Bitcoin — Ako porovnávať ponuky na nákup Bitcoinu",
	],
	sl: [
		"Nasvet",
		"Ko primerjate ponudbe, glejte skupne stroške — ceno in morebitne ločene provizije — ter koliko Bitcoina dejansko dobite, ne le oglaševane cene.",
		"Oglejte si izračunan primer",
		"Fiat2Bitcoin — Kako primerjati ponudbe za nakup Bitcoina",
	],
	sv: [
		"Tips",
		"När du jämför erbjudanden, titta på den totala kostnaden — priset plus eventuella separata avgifter — och hur mycket Bitcoin du faktiskt får, inte bara det annonserade priset.",
		"Se ett uträknat exempel",
		"Fiat2Bitcoin — Så jämför du offerter för köp av Bitcoin",
	],
	sw: [
		"Kidokezo",
		"Unapolinganisha ofa, angalia gharama yote — bei pamoja na ada zozote tofauti — na kiasi cha Bitcoin unachopata kwa kweli, si bei iliyotangazwa pekee.",
		"Tazama mfano uliofanyiwa kazi",
		"Fiat2Bitcoin — Jinsi ya kulinganisha bei za ununuzi wa Bitcoin",
	],
	ta: [
		"உதவிக்குறிப்பு",
		"சலுகைகளை ஒப்பிடும்போது, விளம்பர விலையை மட்டுமல்ல, மொத்த செலவையும் — விலையும் தனியான கட்டணங்களும் — நீங்கள் உண்மையில் பெறும் பிட்காயின் அளவையும் பாருங்கள்.",
		"கணக்கிடப்பட்ட உதாரணத்தைப் பாருங்கள்",
		"Fiat2Bitcoin — பிட்காயின் வாங்கும் விலை மேற்கோள்களை ஒப்பிடுவது எப்படி",
	],
	th: [
		"เคล็ดลับ",
		"เมื่อเปรียบเทียบข้อเสนอ ให้ดูต้นทุนรวม — ราคาบวกค่าธรรมเนียมแยกต่างหากทั้งหมด — และจำนวน Bitcoin ที่คุณได้รับจริง ไม่ใช่แค่ราคาที่โฆษณา",
		"ดูตัวอย่างการคำนวณ",
		"Fiat2Bitcoin — วิธีเปรียบเทียบใบเสนอราคาการซื้อ Bitcoin",
	],
	tl: [
		"Payo",
		"Kapag naghahambing ng mga alok, tingnan ang kabuuang gastos — ang presyo kasama ang anumang hiwalay na bayarin — at kung gaano karaming Bitcoin ang talagang makukuha mo, hindi lang ang nakaanunsyong presyo.",
		"Tingnan ang isang halimbawang kinuwenta",
		"Fiat2Bitcoin — Paano paghambingin ang mga quote sa pagbili ng Bitcoin",
	],
	tr: [
		"İpucu",
		"Teklifleri karşılaştırırken yalnızca ilan edilen fiyata değil, toplam maliyete — fiyat artı ayrıca alınan ücretler — ve gerçekte ne kadar Bitcoin aldığınıza bakın.",
		"Hesaplanmış bir örneği görün",
		"Fiat2Bitcoin — Bitcoin satın alma tekliflerini karşılaştırma yöntemi",
	],
	ur: [
		"مشورہ",
		"پیشکشوں کا موازنہ کرتے وقت صرف اشتہاری قیمت نہیں بلکہ کل لاگت — قیمت کے ساتھ کوئی بھی الگ فیس — اور یہ دیکھیں کہ آپ کو حقیقت میں کتنا Bitcoin ملتا ہے۔",
		"ایک حل شدہ مثال دیکھیں",
		"Fiat2Bitcoin — Bitcoin خریداری کے کوٹیشنز کا موازنہ کیسے کریں",
	],
	uz: [
		"Maslahat",
		"Takliflarni solishtirganda faqat e'lon qilingan narxga emas, umumiy xarajatga — narx va har qanday alohida to'lovlar — hamda aslida qancha Bitcoin olishingizga qarang.",
		"Hisoblangan misolni ko'ring",
		"Fiat2Bitcoin — Bitcoin sotib olish takliflarini qanday solishtirish mumkin",
	],
	vi: [
		"Mẹo",
		"Khi so sánh các ưu đãi, hãy xem tổng chi phí — giá cộng với mọi khoản phí riêng — và lượng Bitcoin bạn thực sự nhận được, chứ không chỉ giá quảng cáo.",
		"Xem ví dụ minh họa",
		"Fiat2Bitcoin — Cách so sánh báo giá mua Bitcoin",
	],
	yo: [
		"Ìmọ̀ràn",
		"Nígbà tí o bá ń ṣe àfiwé àwọn ìpèsè, wo iye owó lápapọ̀ — iye owó pẹ̀lú èyíkéyìí owó ìsanwó tó yàtọ̀ — àti iye Bitcoin tí o gbà ní tòótọ́, kì í ṣe iye owó tí wọ́n polówó nìkan.",
		"Wo àpẹẹrẹ tí a ṣírò",
		"Fiat2Bitcoin — Bí a ṣe ń ṣe àfiwé iye owó rírà Bitcoin",
	],
	zh: [
		"提示",
		"比较报价时，请关注总成本——价格加上任何单独收取的费用——以及您实际能获得多少比特币，而不仅仅是标价。",
		"查看计算示例",
		"Fiat2Bitcoin — 如何比较比特币购买报价",
	],
	zu: [
		"Ithiphu",
		"Lapho uqhathanisa okunikezwayo, bheka izindleko eziphelele — intengo kanye nanoma yiziphi izimali ezihlukene — nokuthi ingakanani i-Bitcoin oyitholayo ngempela, hhayi nje intengo ekhangisiwe.",
		"Bona isibonelo esibaliwe",
		"Fiat2Bitcoin — Indlela yokuqhathanisa izintengo zokuthenga i-Bitcoin",
	],
};

const KEYS = [
	"buy_cost_tip_label",
	"buy_cost_tip",
	"buy_cost_tip_link",
	"sources_fiat2bitcoin_quote_comparison",
];

const locales = fs
	.readdirSync(I18N)
	.filter((d) => d !== "en" && fs.statSync(path.join(I18N, d)).isDirectory());

const missing = locales.filter((l) => !T[l]);
if (missing.length) {
	console.error("No translations for:", missing.join(", "));
	process.exit(1);
}

for (const lang of locales) {
	const file = path.join(I18N, lang, `buy_${lang}.json`);
	const data = JSON.parse(fs.readFileSync(file, "utf8"));
	KEYS.forEach((k, i) => {
		data[k] = T[lang][i];
	});
	data["@metadata"]["last-updated"] = TODAY;
	fs.writeFileSync(file, JSON.stringify(data, null, "\t") + "\n", "utf8");
}
console.log(`Updated ${locales.length} locales.`);
