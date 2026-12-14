import { notFound } from "next/navigation";
import "@/styles/commerce-notes.css";
import "@/styles/ortak.css";
import { LegacyPage, legacyMetadata, legacyViewport } from "@/lib/legacy-page";
import { yayinda } from "@/lib/blog-takvim";

// Yayın saati lib/blog-takvim.ts'de; saat gelene kadar 404, gelince ek yayın gerekmeden açılır.
export const dynamic = "force-dynamic";
export const metadata = legacyMetadata("blog-ajan-sezon-sonuclari");
export const viewport = legacyViewport("blog-ajan-sezon-sonuclari");

export default function Page() {
  if (!yayinda("/blog/yapay-zeka-ajanlari-tatil-sezonu-sonuclari")) notFound();
  return <LegacyPage slug="blog-ajan-sezon-sonuclari" />;
}
