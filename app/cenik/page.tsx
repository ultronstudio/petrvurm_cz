import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { ALL_SERVICES } from '@/lib/services';
import { BASE_HOURLY_RATE, PRICE_ON_REQUEST, formatPrice, formatPriceSpec } from '@/lib/pricing';
import { TEACHING_TOPICS } from '@/lib/teaching';
import { IDENTITY, mailto } from '@/lib/identity';
import { pageGraph, pageMetadata } from '@/lib/seo';

const description = `Ceník: programování ${BASE_HOURLY_RATE} Kč za hodinu, IT servis, výuka a technické konzultace. Neověřené ceny jsou uvedeny jako individuální.`;

export const metadata = pageMetadata({ title: 'Ceník', description, path: '/cenik' });

const jsonLd = pageGraph({
  path: '/cenik',
  name: 'Ceník',
  description,
  crumbs: [{ name: 'Ceník', path: '/cenik' }],
});

const hourly = formatPriceSpec({ amount: BASE_HOURLY_RATE, unit: 'h' });

type PriceRow = [string, string, string];

const programming: PriceRow[] = [
  ['Programátorské práce', hourly, 'Vývoj, opravy, údržba a revize kódu.'],
  ['Vývoj celého projektu', 'podle zadání', 'Cenu stanovím po upřesnění zadání.'],
  ['Dlouhodobá správa softwaru', 'individuálně', 'Měsíční paušál nebo hodinová sazba podle dohody.'],
  ['Bezpečnostní kontrola a revize kódu', PRICE_ON_REQUEST, ''],
];

const itService: PriceRow[] = [
  [ALL_SERVICES.mesh_wifi.title, formatPriceSpec(ALL_SERVICES.mesh_wifi.price), 'Hardware se účtuje zvlášť.'],
  [ALL_SERVICES.tiskarny_tv.title, formatPriceSpec(ALL_SERVICES.tiskarny_tv.price), ''],
  [ALL_SERVICES.it_konzultace.title, formatPriceSpec(ALL_SERVICES.it_konzultace.price), ''],
  ['PC servis a diagnostika', PRICE_ON_REQUEST, 'Konkrétní ceník zatím není stanoven.'],
  ['Správa serverů, sítí a infrastruktury', PRICE_ON_REQUEST, ''],
  ['Vzdálená technická pomoc', PRICE_ON_REQUEST, ''],
];

const teaching: [string, string][] = TEACHING_TOPICS.map((topic) => [
  topic.name,
  topic.price === null ? 'po domluvě' : `${formatPrice(topic.price)} / 60 min`,
]);

const events: PriceRow[] = [
  ['Přednášky a workshopy', PRICE_ON_REQUEST, 'Záleží na místě a počtu účastníků.'],
  ['Veřejně prospěšné akce', 'po individuální dohodě', 'Pro knihovny a neziskové organizace je možná spolupráce bez honoráře.'],
];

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
        Uvádím jen ceny, které jsou potvrzené. U ostatních služeb je cena individuální a závisí na rozsahu. Jsem {IDENTITY.vatStatus}.
      </p>

      <section className="mt-10" aria-labelledby="programovani">
        <h2 id="programovani" className="text-2xl font-bold">Programování a technické práce</h2>
        <div className="mt-4">
          <Table caption="Ceny programování" columns={['Služba', 'Cena']} rows={withNote(programming)} alignLastRight />
        </div>
        <p className="mt-4 leading-7 text-white/70">
          Spolupráce může být hodinová, projektová se smluvní cenou, nebo dlouhodobá s měsíčním paušálem. Popis služeb je na stránce <Link href="/programovani" className="text-primary hover:underline">Programování</Link>.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="it-servis">
        <h2 id="it-servis" className="text-2xl font-bold">IT servis a správa IT</h2>
        <div className="mt-4">
          <Table caption="Ceny IT servisu" columns={['Služba', 'Cena']} rows={withNote(itService)} alignLastRight />
        </div>
        <p className="mt-4 leading-7 text-white/70">
          Práce, dojezd a hardware se účtují odděleně. Dojezd v jednotlivých lokalitách je na stránkách <Link href="/it-servis" className="text-primary hover:underline">IT servisu</Link>.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="vyuka">
        <h2 id="vyuka" className="text-2xl font-bold">Individuální výuka</h2>
        <div className="mt-4">
          <Table caption="Ceny individuální výuky" columns={['Téma', 'Cena']} rows={teaching} alignLastRight />
        </div>
        <p className="mt-4 leading-7 text-white/70">
          Ceny jsou za lekci o délce 60 minut. Výuka probíhá online, osobní výuku a případnou dopravu domlouvám zvlášť. Objednání je v <Link href="/vyuka#kalkulacka" className="text-primary hover:underline">kalkulačce</Link>.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="akce">
        <h2 id="akce" className="text-2xl font-bold">Přednášky a workshopy</h2>
        <div className="mt-4">
          <Table caption="Ceny přednášek a workshopů" columns={['Služba', 'Cena']} rows={withNote(events)} alignLastRight />
        </div>
      </section>

      <p className="mt-10 leading-7 text-white/70">
        Dotaz k ceně: <a href={mailto('Dotaz k ceně')} className="text-primary hover:underline">{IDENTITY.email}</a>
      </p>
    </div>
  );
}
