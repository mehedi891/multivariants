import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { toLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getHomeContent } from "@/i18n/content";
import HomePage from "@/components/home/HomePage";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const locale = toLocale(lang);
  const { meta } = await getHomeContent(locale);
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: "/",
    locale,
  });
}

export default async function Home({ params }: PageProps) {
  const { lang } = await params;
  const locale = toLocale(lang);
  const [dict, home] = await Promise.all([getDictionary(locale), getHomeContent(locale)]);
  return <HomePage locale={locale} dict={dict} home={home} />;
}
