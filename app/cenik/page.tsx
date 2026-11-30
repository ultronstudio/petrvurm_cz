import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { ALL_SERVICES } from '@/lib/services';
import { BASE_HOURLY_RATE, PRICE_ON_REQUEST, formatPrice, formatPriceSpec } from '@/lib/pricing';
import { TEACHING_TOPICS } from '@/lib/teaching';
import { IDENTITY } from '@/lib/identity';
import { PRICING_CATALOG_ID, absoluteUrl, pageGraph, pageMetadata, serviceOffer } from '@/lib/seo';

const description = `Ceník: programování ${BASE_HOURLY_RATE} Kč za hodinu, IT servis, výuka a technické konzultace. Neověřené ceny jsou uvedeny jako individuální.`;

export const metadata = pageMetadata({ title: 'Ceník', description, path: '/cenik' });

const hourly = formatPriceSpec({ amount: BASE_HOURLY_RATE, unit: 'h' });

type PriceRow = [string, string, string];

const programming: PriceRow[] = [
  ['Programátorské práce', hourly, 'Vývoj, opravy, údržba a revize kódu.'],
  ['Vývoj celého projektu', 'podle zadání', ''],
  ['Dlouhodobá správa softwaru', 'individuálně', 'Měsíční paušál nebo hodinová sazba.'],
  ['Bezpečnostní kontrola a revize kódu', PRICE_ON_REQUEST, ''],
];

const itService: PriceRow[] = [
  [ALL_SERVICES.mesh_wifi.title, formatPriceSpec(ALL_SERVICES.mesh_wifi.price), 'Hardware se účtuje zvlášť.'],
  [ALL_SERVICES.tiskarny_tv.title, formatPriceSpec(ALL_SERVICES.tiskarny_tv.price), ''],
  [ALL_SERVICES.it_konzultace.title, formatPriceSpec(ALL_SERVICES.it_konzultace.price), ''],
  ['PC servis a diagnostika', PRICE_ON_REQUEST, ''],
  ['Správa serverů, sítí a infrastruktury', PRICE_ON_REQUEST, ''],
  ['Vzdálená technická pomoc', PRICE_ON_REQUEST, ''],
];

const teaching: [string, string][] = TEACHING_TOPICS.map((topic) => [
  topic.name,
  topic.price === null ? 'po domluvě' : `${formatPrice(topic.price)} / 60 min`,
]);

const events: PriceRow[] = [
  ['Přednášky a workshopy', PRICE_ON_REQUEST, 'Záleží na místě a počtu účastníků.'],
  ['Veřejně prospěšné akce', 'po dohodě', 'Knihovny a neziskové organizace: možná i spolupráce bez honoráře.'],
];

const jsonLd = pageGraph({
  path: '/cenik',
  name: 'Ceník',
  description,
  type: 'CollectionPage',
  crumbs: [{ name: 'Ceník', path: '/cenik' }],
  mainEntityId: PRICING_CATALOG_ID,
  extra: [{
    '@type': 'OfferCatalog',
    '@id': PRICING_CATALOG_ID,
    name: 'Ceník',
    itemListElement: [
      {
        '@type': 'OfferCatalog',
        name: 'Programování a technické práce',
        itemListElement: programming.map(([name, price, note], index) => serviceOffer({
          name, description: note,
          price: index === 0 ? { amount: BASE_HOURLY_RATE, unit: 'h' } : undefined,
          priceNote: index === 0 ? undefined : price,
        })),
      },
      {
        '@type': 'OfferCatalog',
        name: 'IT servis a správa IT',
        itemListElement: itService.map(([name, price, note]) => {
          const service = Object.values(ALL_SERVICES).find((item) => item.title === name);
          return serviceOffer({
            name, description: note,
            id: service ? absoluteUrl('/it-servis') + '#service-' + service.id : undefined,
            price: service?.price,
            priceNote: service ? 'Dojezd a hardware se účtují zvlášť.' : price,
          });
        }),
      },
      {
        '@type': 'OfferCatalog',
        name: 'Individuální výuka',
        itemListElement: TEACHING_TOPICS.map((topic) => serviceOffer({
          id: absoluteUrl('/vyuka') + '#teaching-' + topic.id,
          name: topic.name,
          price: topic.price === null ? undefined : { amount: topic.price, unit: '60 min' },
          priceNote: topic.price === null ? 'po domluvě' : undefined,
        })),
      },
      {
        '@type': 'OfferCatalog',
        name: 'Přednášky a workshopy',
        itemListElement: events.map(([name, price, note]) => serviceOffer({ name, description: note, priceNote: price })),
      },
    ],
  }],
});

const withNote = (rows: PriceRow[]) =>
  rows.map(([name, price, note]) => [
    <span key={name}>
      {name}
      {note && <span className="mt-1 block text-xs font-normal text-white/50">{note}</span>}
    </span>,
    price,
  ]);

export default function Cenik() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Ceník</h1>
      <p className="mt-4 leading-7 text-white/70">
        Uvádím jen ceny, které jsou jisté. Ostatní závisejí na rozsahu práce, proto je říkám až po upřesnění zadání. Jsem {IDENTITY.vatStatus}.
      </p>

      <section className="mt-10" aria-labelledby="programovani">
        <h2 id="programovani" className="text-2xl font-bold">Programování a technické práce</h2>
        <div className="mt-4">
          <Table caption="Ceny programování" columns={['Služba', 'Cena']} rows={withNote(programming)} alignLastRight />
        </div>
        <p className="mt-4 leading-7 text-white/70">
          Spolupracovat můžeme hodinově, na projektu za dohodnutou cenu, nebo dlouhodobě s měsíčním paušálem. Co všechno dělám, je v <Link href="/programovani" className="text-primary hover:underline">Programování</Link>.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="it-servis">
        <h2 id="it-servis" className="text-2xl font-bold">IT servis a správa IT</h2>
        <div className="mt-4">
          <Table caption="Ceny IT servisu" columns={['Služba', 'Cena']} rows={withNote(itService)} alignLastRight />
        </div>
        <p className="mt-4 leading-7 text-white/70">
          Dojezd a hardware účtuji zvlášť. Ceny dojezdu pro jednotlivé lokality najdete na stránkách <Link href="/it-servis" className="text-primary hover:underline">IT servisu</Link>.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="vyuka">
        <h2 id="vyuka" className="text-2xl font-bold">Individuální výuka</h2>
        <div className="mt-4">
          <Table caption="Ceny individuální výuky" columns={['Téma', 'Cena']} rows={teaching} alignLastRight />
        </div>
        <p className="mt-4 leading-7 text-white/70">
          Ceny platí za lekci dlouhou 60 minut. Výuku objednáte v <Link href="/vyuka#kalkulacka" className="text-primary hover:underline">kalkulačce</Link>, osobní výuku a dopravu se domluvíme zvlášť.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="akce">
        <h2 id="akce" className="text-2xl font-bold">Přednášky a workshopy</h2>
        <div className="mt-4">
          <Table caption="Ceny přednášek a workshopů" columns={['Služba', 'Cena']} rows={withNote(events)} alignLastRight />
        </div>
      </section>
    </div>
  );
}
