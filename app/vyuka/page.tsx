import LearningCalculator from '@/components/LearningCalculator/LearningCalculator';
import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { GROUP_TOPICS, TEACHING_MAX_PRICE, TEACHING_MIN_PRICE, TEACHING_TOPICS } from '@/lib/teaching';
import { mailto } from '@/lib/identity';
import { PERSON_ID, pageGraph, pageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/site.config';

const description = `Individuální výuka programování od ${TEACHING_MIN_PRICE} Kč za 60 minut, mentoring, přednášky a workshopy pro školy, knihovny, firmy a veřejnost.`;

export const metadata = pageMetadata({ title: 'Výuka, přednášky a workshopy', description, path: '/vyuka' });

const serviceId = `${SITE_URL}/vyuka#service`;
const individualCatalogId = `${SITE_URL}/vyuka#individual-teaching`;
const groupCatalogId = `${SITE_URL}/vyuka#group-events`;

const lectures = GROUP_TOPICS.filter((topic) => topic.format === 'prednaska');
const workshops = GROUP_TOPICS.filter((topic) => topic.format === 'workshop');

const jsonLd = pageGraph({
  path: '/vyuka',
  name: 'Výuka, přednášky a workshopy',
  description,
  crumbs: [{ name: 'Výuka, přednášky a workshopy', path: '/vyuka' }],
  mainEntityId: serviceId,
  extra: [
    {
      '@type': 'Service',
      '@id': serviceId,
      name: 'Výuka, přednášky a workshopy',
      serviceType: 'Individuální výuka programování, mentoring, přednášky a workshopy',
      provider: { '@id': PERSON_ID },
      hasOfferCatalog: [{ '@id': individualCatalogId }, { '@id': groupCatalogId }],
    },
    {
      '@type': 'OfferCatalog',
      '@id': individualCatalogId,
      name: 'Individuální výuka programování',
      itemListElement: TEACHING_TOPICS.map((topic) => ({
        '@type': 'Offer',
        seller: { '@id': PERSON_ID },
        itemOffered: { '@type': 'Service', name: topic.name, description: topic.description, provider: { '@id': PERSON_ID } },
        ...(topic.price === null
          ? {}
          : { priceSpecification: { '@type': 'UnitPriceSpecification', price: topic.price, priceCurrency: 'CZK', unitText: '60 minut' } }),
      })),
    },
    {
      '@type': 'OfferCatalog',
      '@id': groupCatalogId,
      name: 'Přednášky a workshopy',
      itemListElement: GROUP_TOPICS.map((topic) => ({
        '@type': 'Service',
        name: topic.name,
        description: topic.description,
        provider: { '@id': PERSON_ID },
      })),
    },
  ],
});

export default function VyukaPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Výuka, přednášky a workshopy</h1>
      <p className="mt-4 leading-7 text-white/70">
        Učím programování jednotlivce, přednáším a vedu workshopy pro školy, knihovny, firmy a veřejnost.
      </p>

      <section id="kalkulacka" aria-labelledby="individualni-vyuka" className="mt-10 scroll-mt-24">
        <h2 id="individualni-vyuka" className="text-2xl font-bold">Individuální výuka</h2>
        <p className="mt-3 leading-7 text-white/70">
          Školní látka i vlastní projekt, online nebo osobně po domluvě. Lekce trvá 60 minut, cena podle tématu je {TEACHING_MIN_PRICE}–{TEACHING_MAX_PRICE} Kč.
        </p>
        <LearningCalculator />
      </section>

      <section id="mentoring" aria-labelledby="mentoring-title" className="mt-10 scroll-mt-24">
        <h2 id="mentoring-title" className="text-2xl font-bold">Mentoring</h2>
        <p className="mt-3 leading-7 text-white/70">
          Konzultace vlastního projektu: společně projdeme zdrojový kód, najdeme chyby a navrhneme další postup. Cílem je, abyste problém pochopili, ne dostali hotové řešení. Objednává se v kalkulačce výše pod tématem Mentoring a debugging vlastního projektu.
        </p>
      </section>

      <section id="prednasky" aria-labelledby="prednasky-title" className="mt-10 scroll-mt-24">
        <h2 id="prednasky-title" className="text-2xl font-bold">Přednášky</h2>
        <p className="mt-3 leading-7 text-white/70">
          Přednášky trvají přibližně 45–60 minut. Témata s označením široká veřejnost nevyžadují technické znalosti. Přednášky nejsou reklamou na mé produkty; vlastní aplikace mohu použít jen jako technickou ukázku.
        </p>
        <div className="mt-4">
          <Table
            caption="Nabídka přednášek"
            columns={['Téma', 'Obsah', 'Pro koho']}
            rows={lectures.map((topic) => [topic.name, topic.description, topic.audience])}
          />
        </div>
      </section>

      <section id="workshopy" aria-labelledby="workshopy-title" className="mt-10 scroll-mt-24">
        <h2 id="workshopy-title" className="text-2xl font-bold">Workshopy</h2>
        <p className="mt-3 leading-7 text-white/70">
          Praktické workshopy, na kterých účastníci pracují na vlastních počítačích. Délku, vybavení a počet účastníků přizpůsobím zadání.
        </p>
        <div className="mt-4">
          <Table
            caption="Nabídka workshopů"
            columns={['Téma', 'Obsah', 'Pro koho']}
            rows={workshops.map((topic) => [topic.name, topic.description, topic.audience])}
          />
        </div>
      </section>

      <section id="objednani" aria-labelledby="objednani-title" className="mt-10 scroll-mt-24">
        <h2 id="objednani-title" className="text-2xl font-bold">Objednání a cena</h2>
        <p className="mt-3 leading-7 text-white/70">
          Cenu přednášky nebo workshopu stanovím podle rozsahu, místa a počtu účastníků. Pro veřejně prospěšné akce, knihovny a neziskové organizace je možné se domluvit na spolupráci bez honoráře. Do e-mailu napište téma, cílovou skupinu, počet účastníků a předpokládaný termín.
        </p>
        <p className="mt-4">
          <a href={mailto('Přednášky a workshopy')} className="text-primary hover:underline">Poptat přednášku nebo workshop</a>
        </p>
      </section>
    </div>
  );
}
