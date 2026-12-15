/**
 * Zamanlı blog yayını: yazı kendi saatine kadar sitede görünmez (404), listede, sitemap'te ve diğer yazıların
 * bağlantılarında yer almaz. Saat gelince ek bir yayın gerekmeden açılır. Takvimde olmayan yazı hep yayındadır.
 * Yerelde tüm yazıları görmek için BLOG_TAKVIM_ONIZLE=true (.env.local).
 */
export const BLOG_YAYIN: Record<string, string> = {
  "/blog/sepet-terki-nedenleri": "2026-11-03T07:00:00+03:00",
  "/blog/e-ticaret-onceliklendirme": "2026-11-04T07:00:00+03:00",
  "/blog/sepet-kurtarma-nasil-kurulur": "2026-11-05T07:00:00+03:00",
  "/blog/pazaryerinde-satarken-kendi-e-ticaret-siteniz": "2026-11-06T07:00:00+03:00",
  "/blog/alisveris-yapay-zeka-ajanlarina-gecerse": "2026-11-13T07:00:00+03:00",
  "/blog/shopify-nedir-neler-yapabilirsiniz": "2026-11-20T07:00:00+03:00",
  "/blog/yeni-reklam-kanalinda-butce-nasil-test-edilir": "2026-11-17T07:00:00+03:00",
  "/blog/cyber-monday-oncesi-sepet-ve-odeme-kontrolu": "2026-11-30T07:00:00+03:00",
  "/blog/kampanya-sonucu-ciroyla-degil-karla-okunur": "2026-12-01T07:00:00+03:00",
  "/blog/indirim-reklaminda-10-gun-kurali": "2026-12-03T07:00:00+03:00",
  "/blog/yapay-zeka-ajanlari-tatil-sezonu-sonuclari": "2026-12-29T07:00:00+03:00",
  "/blog/yilbasi-oncesi-e-ticaret-kontrolu": "2026-12-22T07:00:00+03:00",
  "/blog/yapay-zeka-is-ajanlari-e-ticaret": "2026-12-16T07:00:00+03:00",
  "/blog/ocak-e-ticarette-duzeltme-zamani": "2027-01-05T07:00:00+03:00",
  "/blog/urununuz-yapay-zeka-cevaplarinda-cikiyor-mu": "2027-01-12T07:00:00+03:00",
};

export function yayinda(route: string, simdi = Date.now()): boolean {
  if (process.env.BLOG_TAKVIM_ONIZLE === "true") return true;
  const t = BLOG_YAYIN[route];
  return !t || simdi >= Date.parse(t);
}
