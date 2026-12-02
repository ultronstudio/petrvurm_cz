import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import { getAllCities, SITE_URL } from '@/site.config';
import { IT_SERVICE_GROUPS } from '@/lib/services';
import { BUSINESS_ID, pageGraph, pageMetadata, serviceOffer } from '@/lib/seo';

const description = 'IT servis a správa IT: počítače, domácí a menší firemní sítě, Mesh Wi-Fi, Linux servery, Docker, domény a zálohování. Návštěvy po domluvě, pomoc i na dálku.';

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
        description,
        serviceType: IT_SERVICE_GROUPS.flatMap((group) => group.items.map((item) => item.title)),
        provider: { '@id': BUSINESS_ID },
        url: `${SITE_URL}/it-servis`,
        areaServed: cities.map((city) => ({ '@type': 'Place', name: city.name })),
        providerMobility: 'dynamic',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'IT servis a správa IT',
          itemListElement: IT_SERVICE_GROUPS.map((group) => ({
            '@type': 'OfferCatalog',
            name: group.title,
            itemListElement: group.items.map((item) => serviceOffer({
              name: item.title, description: item.description,
              id: item.serviceId ? `${SITE_URL}/it-servis#service-${item.serviceId}` : undefined,
            })),
          })),
        },
      },
    ],
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">IT servis a správa IT</h1>
      <p className="mt-4 leading-7 text-white/70">
        Pomáhám domácnostem, živnostníkům a menším firmám s počítači, sítěmi a servery. Za lidmi jezdím v okolí Nechanic a do lokalit uvedených níže, na dálku se dá řešit leccos odkudkoli.
      </p>

      {IT_SERVICE_GROUPS.map((group) => (
        <section key={group.id} className="mt-10" aria-labelledby={`skupina-${group.id}`}>
          <h2 id={`skupina-${group.id}`} className="text-2xl font-bold">{group.title}</h2>
          <ul className="mt-4 space-y-3 leading-7 text-white/75">
            {group.items.map((item) => (
              <li key={item.title}><strong className="font-semibold text-white">{item.title}.</strong> {item.description}</li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-10" aria-labelledby="podminky">
        <h2 id="podminky" className="text-2xl font-bold">Jak to chodí</h2>
        <p className="mt-3 leading-7 text-white/75">
          Nemám provozovnu a nejsem k dispozici nonstop, návštěvu proto domlouváme předem podle mého času. Práci, dojezd a hardware účtuji zvlášť, ceny jsou v <Link href="/cenik" className="text-primary hover:underline">ceníku</Link>. Neopravuji elektroniku na úrovni součástek a neobnovuji data z fyzicky poškozených médií.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="lokality">
        <h2 id="lokality" className="text-2xl font-bold">Kam jezdím</h2>
        <ul className="mt-4 columns-2 gap-6 sm:columns-3">
          {regular.map((city) => (
            <li key={city.slug} className="py-1"><Link href={`/it-servis/${city.slug}`} className="text-primary hover:underline">{city.name}</Link></li>
          ))}
        </ul>
        {onRequest.length > 0 && (
          <p className="mt-4 leading-7 text-white/75">
            Po předchozí domluvě také{' '}
            {onRequest.map((city, index) => (
              <span key={city.slug}>
                {index > 0 && ', '}
                <Link href={`/it-servis/${city.slug}`} className="text-primary hover:underline">{city.name}</Link>
              </span>
            ))}
            . Z jiné lokality se mi ozvěte a domluvíme se.
          </p>
        )}
      </section>
    </div>
  );
}
