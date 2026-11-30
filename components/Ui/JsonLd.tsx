import { serializeJsonLd } from '@/lib/seo';

/**
 * Strukturovaná data se vkládají jako JSON do <script type="application/ld+json">.
 * React vykreslí obsah značky script jako holý text (bez HTML entit) a serializeJsonLd navíc escapuje „<“,
 * takže hodnotu nelze použít k ukončení značky.
 */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json">{serializeJsonLd(data)}</script>;
}
