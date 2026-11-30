import Link from 'next/link';
import { SITE_URL, type CityConfig, type Service } from '@/site.config';
import { calculateLocalServicePrice, formatPrice, formatPriceSpec } from '@/lib/pricing';
import { mailto } from '@/lib/identity';
import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { PERSON_ID, pageGraph } from '@/lib/seo';

interface CityServicesProps {
  city: string;
  services: Service[];
  cityConfig: CityConfig;
}

/** Příplatek za vzdálenost u služeb s pevnou cenou. Hodinové služby a lokality po domluvě nemají příplatek v ceníku. */
function getDistanceSurcharge(service: Service, cityConfig: CityConfig): number {
  if (service.price.unit || cityConfig.availability === 'on-request') return 0;
  return calculateLocalServicePrice(service.price.amount, cityConfig.priceCoefficient) - service.price.amount;
}

function getTravelCell(service: Service, cityConfig: CityConfig): string {
  if (cityConfig.availability === 'on-request') return 'po domluvě';
  if (service.price.unit) return cityConfig.priceCoefficient > 1 ? 'po domluvě' : 'v ceně';
  const surcharge = getDistanceSurcharge(service, cityConfig);
  return surcharge > 0 ? `+ ${formatPrice(surcharge)}` : 'v ceně';
}

function getPriceSpecification(service: Service, cityConfig: CityConfig) {
  const price = service.price.unit ? service.price.amount : service.price.amount + getDistanceSurcharge(service, cityConfig);

  if (service.price.from) {
    return { '@type': 'PriceSpecification', minPrice: price, priceCurrency: 'CZK' };
  }
  if (service.price.unit === 'h') {
    return { '@type': 'UnitPriceSpecification', price, priceCurrency: 'CZK', unitCode: 'HUR', unitText: 'hodina' };
  }
  return { '@type': 'PriceSpecification', price, priceCurrency: 'CZK' };
}

export default function CityServicesClient({ city, services, cityConfig }: CityServicesProps) {
  const path = `/it-servis/${cityConfig.slug}`;
  const serviceId = `${SITE_URL}${path}#service`;
  const onRequest = cityConfig.availability === 'on-request';

  const jsonLd = pageGraph({
    path,
    name: `IT servis – ${city}`,
    description: `IT servis v lokalitě ${city}: domácí síť, Mesh Wi-Fi, tiskárny, chytré televizory a technické konzultace.`,
    crumbs: [
      { name: 'IT servis a správa IT', path: '/it-servis' },
      { name: city, path },
    ],
    mainEntityId: serviceId,
    extra: [
      {
        '@type': 'Service',
        '@id': serviceId,
        name: `IT servis – ${city}`,
        serviceType: 'IT servis',
        url: `${SITE_URL}${path}`,
        provider: { '@id': PERSON_ID },
        areaServed: { '@type': 'Place', name: city },
        offers: services.map((service) => ({
          '@type': 'Offer',
          seller: { '@id': PERSON_ID },
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            description: service.description,
            serviceType: service.category,
            provider: { '@id': PERSON_ID },
            areaServed: { '@type': 'Place', name: city },
          },
          priceSpecification: getPriceSpecification(service, cityConfig),
        })),
      },
    ],
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-white md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">IT servis – {city}</h1>
      <p className="mt-4 leading-7 text-white/70">
        {onRequest
          ? `V lokalitě ${city} provádím servis pouze po předchozí domluvě. Dojezd a jeho cenu domluvíme předem.`
          : `V lokalitě ${city} pomáhám s domácí sítí, připojením zařízení a běžným nastavením techniky. Termín domluvíme předem.`}{' '}
        Vzdálená pomoc je možná bez ohledu na lokalitu, pokud to povaha problému umožňuje.
      </p>

      <h2 className="mt-10 text-2xl font-bold">Ceny</h2>
      <div className="mt-4">
        <Table
          caption={`Ceny služeb v lokalitě ${city}`}
          columns={['Služba', 'Práce', 'Dojezd']}
          rows={services.map((service) => [
            <span key="t">
              {service.title}
              <span className="mt-1 block text-xs font-normal text-white/50">{service.description}</span>
            </span>,
            formatPriceSpec(service.price),
            getTravelCell(service, cityConfig),
          ])}
        />
      </div>
      <p className="mt-4 text-sm leading-6 text-white/60">
        Hardware, například jednotky Mesh Wi-Fi, se účtuje zvlášť a není součástí uvedených cen.
        {!onRequest && cityConfig.priceCoefficient > 1 && ' Příplatek za dojezd vychází ze vzdálenosti lokality.'}
        {' '}Další služby jsou na stránce <Link href="/it-servis" className="text-primary hover:underline">IT servis a správa IT</Link>.
      </p>

      <p className="mt-8 text-white/70">
        Dotaz k servisu v lokalitě {city}:{' '}
        <a href={mailto(`IT servis – ${city}`)} className="text-primary hover:underline">napsat e-mail</a>
      </p>
    </div>
  );
}
