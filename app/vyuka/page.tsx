import LearningCalculator from '@/components/LearningCalculator/LearningCalculator';
import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { GROUP_TOPICS, TEACHING_MIN_PRICE, TEACHING_TOPICS } from '@/lib/teaching';
import { BUSINESS_ID, pageGraph, pageMetadata, serviceOffer } from '@/lib/seo';
import { SITE_URL } from '@/site.config';

const description = `Doučování programování od ${TEACHING_MIN_PRICE} Kč za 60 minut, mentoring, přednášky a workshopy pro školy, knihovny, firmy a veřejnost.`;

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
      description,
      url: `${SITE_URL}/vyuka`,
      serviceType: 'Individuální výuka programování, mentoring, přednášky a workshopy',
      provider: { '@id': BUSINESS_ID },
      hasOfferCatalog: [{ '@id': individualCatalogId }, { '@id': groupCatalogId }],
    },
    {
      '@type': 'OfferCatalog',
      '@id': individualCatalogId,
      name: 'Individuální výuka programování',
      itemListElement: TEACHING_TOPICS.map((topic) => serviceOffer({
        id: `${SITE_URL}/vyuka#teaching-${topic.id}`,
        name: topic.name,
        description: topic.description,
        price: topic.price === null ? undefined : { amount: topic.price, unit: '60 min' },
      })),
    },
    {
      '@type': 'OfferCatalog',
      '@id': groupCatalogId,
      name: 'Přednášky a workshopy',
      itemListElement: GROUP_TOPICS.map((topic) => serviceOffer({
        id: `${SITE_URL}/vyuka#group-${topic.id}`,
        name: topic.name,
        description: topic.description,
        serviceType: topic.format === 'prednaska' ? 'Přednáška' : 'Workshop',
        audience: topic.audience,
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
        Doučuji programování, přednáším a vedu workshopy pro školy, knihovny, firmy i veřejnost.
      </p>

      <section id="kalkulacka" aria-labelledby="individualni-vyuka" className="mt-10 scroll-mt-24">
        <h2 id="individualni-vyuka" className="text-2xl font-bold">Individuální výuka</h2>
        <p className="mt-3 leading-7 text-white/70">
          Probereme školní látku nebo váš vlastní projekt, online nebo osobně po domluvě. Lekce trvá 60 minut, cena se řídí tématem.
        </p>
        <LearningCalculator />
      </section>

      <section id="mentoring" aria-labelledby="mentoring-title" className="mt-10 scroll-mt-24">
        <h2 id="mentoring-title" className="text-2xl font-bold">Mentoring</h2>
        <p className="mt-3 leading-7 text-white/70">
          Společně projdeme váš projekt: podíváme se na kód, najdeme chyby a navrhneme, jak dál. Nejde mi o to napsat hotové řešení, ale aby bylo jasné, proč problém vznikl. Mentoring objednáte v kalkulačce výše pod tématem Mentoring a debugging vlastního projektu.
        </p>
      </section>

      <section id="prednasky" aria-labelledby="prednasky-title" className="mt-10 scroll-mt-24">
        <h2 id="prednasky-title" className="text-2xl font-bold">Přednášky</h2>
        <p className="mt-3 leading-7 text-white/70">
          Přednáška trvá přibližně 45–60 minut. Ty pro širokou veřejnost nevyžadují žádné technické znalosti. Nejde o reklamu na moje projekty, vlastní aplikace mohu nanejvýš použít jako technickou ukázku.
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
          Na workshopech pracují účastníci na vlastních počítačích. Délku, potřebné vybavení i počet účastníků přizpůsobím zadání.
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
          Cena přednášky nebo workshopu závisí na rozsahu, místě a počtu účastníků. U veřejně prospěšných akcí, v knihovnách a v neziskových organizacích se můžeme domluvit i na spolupráci bez honoráře. Napište mi téma, pro koho akce je, kolik bude účastníků a kdy by se měla konat.
        </p>
      </section>
    </div>
  );
}
