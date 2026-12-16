import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { ContentPageLayout } from "@/components/ContentPageLayout";
import { ABOUT } from "@/lib/comparisons/about";
import { type Locale } from "@/lib/i18n/config";
import { getPageTranslations } from "@/lib/i18n/page-translations";
import { buildAlternates } from "@/lib/schema/hreflang";

/**
 * /[locale]/about — Phase 8 content page.
 *
 * Metadata is built inline (same pattern as `/bank-runs` — the Phase 7
 * `buildComparisonMetadata()` helper takes a `ComparisonPageData`, not
 * a `ContentPageData`, so a one-off inline `generateMetadata()` is
 * cleaner than adding a second wrapper for two callers).
 */

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getPageTranslations(locale as Locale, ABOUT.namespace);
	const title = t(ABOUT.titleKey);
	const description = t(ABOUT.descriptionKey);
	// The about title already names the brand ("About bitcoin.rocks — …"),
	// so skip the layout's "| bitcoin.rocks" suffix when it does.
	const namesBrand = title.includes("bitcoin.rocks");
	const fullTitle = namesBrand ? title : `${title} | bitcoin.rocks`;

	return {
		title: { absolute: fullTitle },
		description,
		alternates: buildAlternates({
			locale: locale as Locale,
			slug: ABOUT.slug,
		}),
		openGraph: {
			title: fullTitle,
			description,
			type: "article",
			url: `https://bitcoin.rocks/${locale}/${ABOUT.slug}`,
		},
		twitter: {
			card: "summary_large_image",
			title: fullTitle,
			description,
		},
	};
}

export default async function AboutPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	return <ContentPageLayout data={ABOUT} locale={locale as Locale} />;
}
