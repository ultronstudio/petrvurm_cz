import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { BASE_HOURLY_RATE, formatPrice } from '@/lib/pricing';
import { mailto } from '@/lib/identity';
import { PERSON_ID, pageGraph, pageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/site.config';

const description = `Programování: webové stránky a aplikace, e-shopy, API integrace, automatizace, údržba a revize existujícího kódu. Hodinová sazba ${BASE_HOURLY_RATE} Kč.`;

export const metadata = pageMetadata({ title: 'Programování', description, path: '/programovani' });

const areas: [string, string][] = [
  ['Webové stránky', 'Firemní, osobní a školní weby včetně zobrazení na mobilních zařízeních.'],
  ['Webové aplikace a informační systémy', 'Aplikace s databází, uživatelskými účty, rolemi a administrací.'],
  ['Backendové služby a databáze', 'API, návrh a úpravy databáze, zpracování dat.'],
  ['E-shopy', 'Údržba, úpravy objednávkového procesu a napojení na platby a další služby.'],
  ['API integrace a platební brány', 'Propojení s platebními branami (například Comgate), fakturací, CRM a dalšími službami.'],
  ['Automatizace', 'Zpracování dat a opakované činnosti.'],
  ['Údržba a opravy staršího softwaru', 'Opravy chyb, aktualizace a doplňování funkcí do existujících aplikací, převážně v PHP.'],
  ['Technické SEO', 'Metadata, strukturovaná data, sitemap, přesměrování a kontrola indexace.'],
  ['Optimalizace výkonu', 'Měření a zrychlení načítání stránek a databázových dotazů.'],
  ['Kontrola přístupnosti', 'Ovládání klávesnicí, kontrast, sémantika HTML, čtečky obrazovky.'],
  ['Revize zdrojového kódu', 'Kontrola kvality kódu, závislostí, databázových dotazů, zabezpečení a nasazování.'],
];

const serviceId = `${SITE_URL}/programovani#service`;

const jsonLd = pageGraph({
  path: '/programovani',
  name: 'Programování',
  description,
  crumbs: [{ name: 'Programování', path: '/programovani' }],
  mainEntityId: serviceId,
  extra: [
    {
      '@type': 'Service',
      '@id': serviceId,
      name: 'Programování',
      serviceType: areas.map(([name]) => name),
      provider: { '@id': PERSON_ID },
      url: `${SITE_URL}/programovani`,
      offers: {
        '@type': 'Offer',
        seller: { '@id': PERSON_ID },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: BASE_HOURLY_RATE,
          priceCurrency: 'CZK',
          unitCode: 'HUR',
          unitText: 'hodina',
        },
      },
    },
  ],
});

export default function Programovani() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Programování</h1>
      <p className="mt-4 leading-7 text-white/70">
        Vyvíjím software a webové aplikace, udržuji existující projekty a spolupracuji jako externí vývojář s dalšími firmami. Nejčastěji pracuji s PHP a Laravelem, JavaScriptem a TypeScriptem, Reactem a Next.js a SQL databázemi. Dále používám C# a .NET, Node.js a Python.
      </p>

      <section className="mt-10" aria-labelledby="oblasti">
        <h2 id="oblasti" className="text-2xl font-bold">Oblasti práce</h2>
        <div className="mt-4">
          <Table caption="Oblasti programátorské práce" columns={['Oblast', 'Obsah']} rows={areas} />
        </div>
      </section>

      <section className="mt-10" aria-labelledby="existujici-software">
        <h2 id="existujici-software" className="text-2xl font-bold">Revize a opravy existujícího softwaru</h2>
        <p className="mt-3 leading-7 text-white/70">
          Přebírám také projekty vytvořené jiným dodavatelem nebo s pomocí nástrojů umělé inteligence. Projdu zdrojový kód, zabezpečení, použité závislosti, databázové dotazy, výkon a způsob nasazení a navrhnu opravu konkrétních problémů nebo další postup vývoje. Přepsání celé aplikace není vždy nutné.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="b2b">
        <h2 id="b2b" className="text-2xl font-bold">Spolupráce s firmami</h2>
        <p className="mt-3 leading-7 text-white/70">
          Pracuji i jako externí vývojář pro jiné firmy a agentury. Spolupráce může mít podobu jednotlivých úkolů, subdodávky části projektu nebo dlouhodobé údržby.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="cena">
        <h2 id="cena" className="text-2xl font-bold">Cena a spolupráce</h2>
        <p className="mt-3 leading-7 text-white/70">
          Standardní sazba za programátorské práce je {formatPrice(BASE_HOURLY_RATE)} za hodinu. U celého projektu stanovím cenu podle zadání, u dlouhodobé správy individuálně. Přehled všech cen je v <Link href="/cenik" className="text-primary hover:underline">ceníku</Link>.
        </p>
        <p className="mt-3 leading-7 text-white/70">
          Ukázky práce jsou v <Link href="/projekty" className="text-primary hover:underline">projektech</Link>, například údržba e-shopu Ráj vlny nebo firemní web BressKamp.
        </p>
        <p className="mt-6 leading-7 text-white/70">
          Poptávku pošlete e-mailem: <a href={mailto('Programování')} className="text-primary hover:underline">kontakt@petrvurm.cz</a>.
        </p>
      </section>
    </div>
  );
}
