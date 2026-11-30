import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { getAllCities, SITE_URL } from '@/site.config';
import { IT_SERVICE_GROUPS, getItServicePrice } from '@/lib/services';
import { mailto } from '@/lib/identity';
import { PERSON_ID, pageGraph, pageMetadata } from '@/lib/seo';

const description = 'IT servis a správa IT: počítače, domácí a menší firemní sítě, Mesh Wi-Fi, Linux servery, Docker, domény a zálohování. Osobní zásahy po domluvě, vzdálená pomoc.';

export const metadata = pageMetadata({ title: 'IT servis a správa IT', description, path: '/it-servis' });

export default function ItServis() {
  const cities = getAllCities();
  const regular = cities.filter((city) => city.availability === 'regular');
  const onRequest = cities.filter((city) => city.availability === 'on-request');
  const serviceId = `${SITE_URL}/it-servis#service`;

  const jsonLd = pageGraph({
    path: '/it-servis',
    name: 'IT servis a správa IT',
    description,
    crumbs: [{ name: 'IT servis a správa IT', path: '/it-servis' }],
    mainEntityId: serviceId,
    extra: [
      {
        '@type': 'Service',
        '@id': serviceId,
        name: 'IT servis a správa IT',
        serviceType: IT_SERVICE_GROUPS.flatMap((group) => group.items.map((item) => item.title)),
        provider: { '@id': PERSON_ID },
        url: `${SITE_URL}/it-servis`,
        areaServed: cities.map((city) => ({ '@type': 'Place', name: city.name, url: `${SITE_URL}/it-servis/${city.slug}` })),
      },
    ],
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">IT servis a správa IT</h1>
      <p className="mt-4 leading-7 text-white/70">
        Pomáhám domácnostem, živnostníkům a menším firmám s počítači, sítěmi a servery. Osobní zásahy provádím v okolí Nechanic a v lokalitách uvedených níže, vzdálenou pomoc lze využít bez ohledu na místo, pokud to povaha problému umožňuje.
      </p>

      {IT_SERVICE_GROUPS.map((group) => (
        <section key={group.id} className="mt-10" aria-labelledby={`skupina-${group.id}`}>
          <h2 id={`skupina-${group.id}`} className="text-2xl font-bold">{group.title}</h2>
          <div className="mt-4">
            <Table
              caption={group.title}
              columns={['Služba', 'Cena']}
              rows={group.items.map((item) => [
                <span key="t">
                  {item.title}
                  <span className="mt-1 block text-xs font-normal text-white/50">{item.description}</span>
                </span>,
                getItServicePrice(item),
              ])}
              alignLastRight
            />
          </div>
        </section>
      ))}

      <section className="mt-10" aria-labelledby="podminky">
        <h2 id="podminky" className="text-2xl font-bold">Podmínky</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-white/70">
          <li>Servis neprovozuji v kamenné provozovně a nenabízím nepřetržitou pohotovost. Osobní zásah se domlouvá předem podle mých časových možností.</li>
          <li>Práci, dojezd a hardware účtuji odděleně. Ceny u služeb označených „podle rozsahu“ stanovím po upřesnění zadání, ceník je na stránce <Link href="/cenik" className="text-primary hover:underline">Ceník</Link>.</li>
          <li>Neopravuji elektroniku na úrovni součástek a neobnovuji data z fyzicky poškozených médií.</li>
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="lokality">
        <h2 id="lokality" className="text-2xl font-bold">Lokality</h2>
        <p className="mt-3 leading-7 text-white/70">Ceny práce a dojezdu v jednotlivých lokalitách jsou na samostatných stránkách.</p>
        <ul className="mt-4 columns-2 gap-6 sm:columns-3">
          {regular.map((city) => (
            <li key={city.slug} className="py-1"><Link href={`/it-servis/${city.slug}`} className="text-primary hover:underline">{city.name}</Link></li>
          ))}
        </ul>
        {onRequest.length > 0 && (
          <p className="mt-4 leading-7 text-white/70">
            Po předchozí domluvě také:{' '}
            {onRequest.map((city, index) => (
              <span key={city.slug}>
                {index > 0 && ', '}
                <Link href={`/it-servis/${city.slug}`} className="text-primary hover:underline">{city.name}</Link>
              </span>
            ))}
            . V jiné lokalitě se lze domluvit individuálně.
          </p>
        )}
      </section>

      <p className="mt-10 text-white/70">
        Poptávka:{' '}
        <a href={mailto('IT servis')} className="text-primary hover:underline">{'kontakt@petrvurm.cz'}</a>
      </p>
    </div>
  );
}
