import Link from 'next/link';
import { SITE_URL, type CityConfig, type Service } from '@/site.config';
import { calculateLocalServicePrice, formatPrice, formatPriceSpec } from '@/lib/pricing';
import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { BUSINESS_ID, pageGraph, serviceOffer } from '@/lib/seo';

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

export default function CityServicesClient({ city, services, cityConfig }: CityServicesProps) {
  const path = `/it-servis/${cityConfig.slug}`;
  const serviceId = `${SITE_URL}${path}#service`;
  const onRequest = cityConfig.availability === 'on-request';
  const description = `IT servis v lokalitě ${city}${onRequest ? ' po předchozí domluvě' : ''}: domácí síť, Mesh Wi-Fi, tiskárny, chytré televizory a technické konzultace.`;

  const jsonLd = pageGraph({
    path,
    name: `IT servis – ${city}`,
    description,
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
        description,
        providerMobility: 'dynamic',
        serviceType: 'IT servis',
        url: `${SITE_URL}${path}`,
        provider: { '@id': BUSINESS_ID },
        areaServed: { '@type': 'Place', name: city },
        offers: services.map((service) => serviceOffer({
          id: `${SITE_URL}${path}#service-${service.id}`,
          name: service.title,
          description: service.description,
          serviceType: service.category,
          areaServed: { '@type': 'Place', name: city },
          price: service.price,
          priceNote: `Cena práce; dojezd: ${getTravelCell(service, cityConfig)}.`,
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
          ? `Do lokality ${city} jezdím jen po předchozí domluvě, dojezd a jeho cenu domluvíme předem.`
          : `V lokalitě ${city} vám pomohu s domácí sítí, připojením zařízení a běžným nastavením techniky. Termín domluvíme předem.`}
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
        Hardware, například jednotky Mesh Wi-Fi, v cenách není a účtuje se zvlášť.
        {!onRequest && cityConfig.priceCoefficient > 1 && ' Příplatek za dojezd vychází ze vzdálenosti lokality.'}
        {' '}Další služby jsou v <Link href="/it-servis" className="text-primary hover:underline">IT servisu a správě IT</Link>.
      </p>

    </div>
  );
}
