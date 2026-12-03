import { notFound } from "next/navigation";
import "@/styles/commerce-notes.css";
import "@/styles/ortak.css";
import { LegacyPage, legacyMetadata, legacyViewport } from "@/lib/legacy-page";
import { yayinda } from "@/lib/blog-takvim";

// Yayın saati lib/blog-takvim.ts'de; saat gelene kadar 404, gelince ek yayın gerekmeden açılır.
export const dynamic = "force-dynamic";
export const metadata = legacyMetadata("blog-indirim-10-gun-kurali");
export const viewport = legacyViewport("blog-indirim-10-gun-kurali");

export default function Page() {
  if (!yayinda("/blog/indirim-reklaminda-10-gun-kurali")) notFound();
  return <LegacyPage slug="blog-indirim-10-gun-kurali" />;
}
