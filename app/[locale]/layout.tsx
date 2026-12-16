import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";

import { Footer } from "@/components/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { locales, RTL_LOCALES, type Locale } from "@/lib/i18n/config";
import { buildOrganizationSchema } from "@/lib/schema/organization";

// Typekit kit hosting proxima-nova + proxima-soft. Matches the existing
// `<link rel="stylesheet" href="https://use.typekit.net/ful2oqu.css">`
// in the legacy static site.
const TYPEKIT_URL = "https://use.typekit.net/ful2oqu.css";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	let description = "Bitcoin education for everyone.";
	try {
		const t = await getTranslations({ locale });
		description = t("common_site_tagline");
	} catch {
		// English fallback — locale invalid or messages unavailable.
	}
	return {
		// Every page title becomes "<page title> | bitcoin.rocks". Pages whose
		// title already names the brand (home, about) opt out via `absolute`.
		title: { default: "bitcoin.rocks", template: "%s | bitcoin.rocks" },
		description,
		metadataBase: new URL("https://bitcoin.rocks"),
		icons: buildIcons(),
	};
}

function buildIcons() {
	return {
		icon: [
			{ url: "/favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
			{ url: "/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
			{ url: "/favicons/favicon-96x96.png", sizes: "96x96", type: "image/png" },
			{ url: "/favicons/favicon-128.png", sizes: "128x128", type: "image/png" },
			{
				url: "/favicons/favicon-196x196.png",
				sizes: "196x196",
				type: "image/png",
			},
		],
		apple: [
			{ url: "/favicons/apple-touch-icon-152x152.png", sizes: "152x152" },
			{ url: "/favicons/apple-touch-icon-120x120.png", sizes: "120x120" },
		],
		shortcut: ["/favicons/favicon.ico"],
	};
}

// Pre-render one static page per supported locale. next-intl requires this
// pairing with `setRequestLocale()` below to enable full server-side
// rendering of translated markup (the whole point of this migration for SEO).
export function generateStaticParams() {
	return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	if (!hasLocale(locales, locale)) {
		notFound();
	}

	// Tell next-intl which locale is active for this request — required so
	// server components invoked below this layout can call useTranslations()
	// and friends without an error.
	setRequestLocale(locale);

	const messages = await getMessages();
	const dir = RTL_LOCALES.has(locale as Locale) ? "rtl" : "ltr";

	return (
		<html lang={locale} dir={dir}>
			<head>
				{/*
				 * Warm up the Typekit connections before the stylesheet is
				 * discovered. Font files on use.typekit.net are fetched with CORS
				 * (needs `crossOrigin`); the stylesheet itself isn't, so it gets
				 * its own plain connection. p.typekit.net serves the kit's
				 * chained @import.
				 */}
				<link rel="preconnect" href="https://use.typekit.net" />
				<link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
				<link rel="preconnect" href="https://p.typekit.net" />
				{/* Adobe Typekit — Proxima Nova + Proxima Soft */}
				<link rel="stylesheet" href={TYPEKIT_URL} />
				{/*
				 * Site-wide Organization JSON-LD. Every page in every locale gets
				 * this. Other schemas (Article, Breadcrumb, Comparison, WebSite)
				 * reference it via `@id` so they don't duplicate the full node.
				 */}
				<JsonLd data={buildOrganizationSchema()} />
			</head>
			<body className="bg-bg text-fg font-proxima antialiased">
				<GoogleAnalytics />

				<NextIntlClientProvider locale={locale} messages={messages}>
					<Navbar />
					<main>{children}</main>
					<Footer />
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
