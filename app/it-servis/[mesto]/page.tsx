import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllCities, getCityConfig, getServicesForCity } from '@/site.config';
import { pageMetadata } from '@/lib/seo';
import CityServicesClient from '@/components/CityServicesClient/CityServicesClient';

type CityPageProps = {
  params: Promise<{ mesto: string }>;
};

export function generateStaticParams() {
  return getAllCities().map((city) => ({ mesto: city.slug }));
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { mesto } = await params;
  const city = getCityConfig(mesto);

  if (!city) {
    return {
      title: 'Lokalita nenalezena – Petr Vurm',
      robots: { index: false, follow: false },
    };
  }

  const description = city.availability === 'on-request'
    ? `IT servis v lokalitě ${city.name} po předchozí domluvě: Wi-Fi, tiskárny, chytré televizory a technické konzultace.`
    : `IT servis v lokalitě ${city.name}: Wi-Fi, tiskárny, chytré televizory a technické konzultace.`;

  return pageMetadata({ title: `IT servis ${city.name}`, description, path: `/it-servis/${city.slug}` });
}

export default async function CityPage({ params }: CityPageProps) {
  const { mesto } = await params;
  const cityConfig = getCityConfig(mesto);
  if (!cityConfig) notFound();

  return (
    <CityServicesClient
      city={cityConfig.name}
      services={getServicesForCity(cityConfig.slug)}
      cityConfig={cityConfig}
    />
  );
}
