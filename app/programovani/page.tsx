import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import { BUSINESS_ID, pageGraph, pageMetadata, serviceOffer } from '@/lib/seo';
import { SITE_URL } from '@/site.config';

const description = 'Programování: weby a aplikace, e-shopy, propojení systémů přes API, automatizace, údržba a revize existujícího kódu.';

export const metadata = pageMetadata({ title: 'Programování', description, path: '/programovani' });

const areas: [string, string][] = [
  ['Weby', 'Firemní, osobní i školní, funkční i na mobilu.'],
  ['Aplikace', 'Informační systémy a webové aplikace s databází, uživatelskými účty a administrací, včetně serverové části a API.'],
  ['E-shopy', 'Údržba, úpravy objednávek, napojení platebních bran (například Comgate) a dalších služeb.'],
  ['Propojení a automatizace', 'API, fakturace, CRM a zpracování dat, které by se jinak dělalo ručně.'],
  ['Starší software', 'Opravy chyb, aktualizace a nové funkce v existujících aplikacích, většinou v PHP.'],
  ['SEO, rychlost a přístupnost', 'Metadata, strukturovaná data a přesměrování, zrychlení stránek a databázových dotazů, ovládání klávesnicí a kontrasty.'],
  ['Revize kódu', 'Kvalita kódu, závislosti, zabezpečení a způsob nasazování.'],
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
      description,
      serviceType: areas.map(([name]) => name),
      provider: { '@id': BUSINESS_ID },
      url: `${SITE_URL}/programovani`,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Programování',
        itemListElement: areas.map(([name, text]) => serviceOffer({ name, description: text })),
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
        Vyvíjím weby, aplikace a informační systémy, udržuji existující projekty a jako externí vývojář pracuji i pro jiné firmy a agentury. Nejčastěji píšu v PHP a Laravelu, v JavaScriptu a TypeScriptu (React, Next.js, Node.js) a v C# a .NET, data ukládám do SQL databází.
      </p>

      <section className="mt-10" aria-labelledby="oblasti">
        <h2 id="oblasti" className="text-2xl font-bold">Co dělám</h2>
        <ul className="mt-4 space-y-3 leading-7 text-white/75">
          {areas.map(([name, text]) => (
            <li key={name}><strong className="font-semibold text-white">{name}.</strong> {text}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="existujici-software">
        <h2 id="existujici-software" className="text-2xl font-bold">Cizí a nedodělaný kód</h2>
        <p className="mt-3 leading-7 text-white/75">
          Převezmu i projekt, který vznikl u jiného dodavatele nebo s pomocí umělé inteligence. Projdu kód, zabezpečení, závislosti, dotazy do databáze, rychlost i nasazení a řeknu vám, co opravit a co případně přepsat. Celou aplikaci totiž není vždy nutné psát znovu.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="b2b">
        <h2 id="b2b" className="text-2xl font-bold">Spolupráce s firmami</h2>
        <p className="mt-3 leading-7 text-white/75">
          S firmami a agenturami spolupracuji jako externí vývojář: od jednotlivých úkolů přes subdodávku části projektu až po dlouhodobou údržbu.
        </p>
      </section>

      <p className="mt-10 leading-7 text-white/75">
        Kolik práce stojí, je v <Link href="/cenik" className="text-primary hover:underline">ceníku</Link>. Ukázky najdete v <Link href="/projekty" className="text-primary hover:underline">projektech</Link>, třeba údržbu e-shopu Ráj vlny nebo firemní web BressKamp.
      </p>
    </div>
  );
}
