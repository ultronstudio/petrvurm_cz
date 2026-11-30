/**
 * Ručně editovatelná konfigurace lokalit pro IT servis.
 * Každá lokalita má vlastní stránku /it-servis/[slug].
 *
 * priceCoefficient – úprava ceny práce podle vzdálenosti (1 = bez úpravy).
 * availability – 'regular' běžně obsluhovaná lokalita, 'on-request' pouze po předchozí domluvě
 *                (dojezd se domlouvá předem, koeficient se nepoužívá).
 */

export type CityConfigEntry = {
  name: string;
  slug: string;
  priceCoefficient: number;
  availability: 'regular' | 'on-request';
  allowedServices: string[];
};

const LOCAL_SERVICES = ['mesh_wifi', 'tiskarny_tv', 'it_konzultace'];

export const MANUAL_CITIES_CONFIG: CityConfigEntry[] = [
  // Lokální zóna
  { name: 'Nechanice', slug: 'nechanice', priceCoefficient: 1.0, availability: 'regular', allowedServices: LOCAL_SERVICES },
  { name: 'Tůně', slug: 'tune', priceCoefficient: 1.0, availability: 'regular', allowedServices: LOCAL_SERVICES },
  { name: 'Sobětuš', slug: 'sobetus', priceCoefficient: 1.0, availability: 'regular', allowedServices: LOCAL_SERVICES },
  { name: 'Suchá', slug: 'sucha', priceCoefficient: 1.0, availability: 'regular', allowedServices: LOCAL_SERVICES },
  { name: 'Mokrovousy', slug: 'mokrovousy', priceCoefficient: 1.0, availability: 'regular', allowedServices: LOCAL_SERVICES },
  { name: 'Třesovice', slug: 'tresovice', priceCoefficient: 1.0, availability: 'regular', allowedServices: LOCAL_SERVICES },
  { name: 'Střezetice', slug: 'strezetice', priceCoefficient: 1.0, availability: 'regular', allowedServices: LOCAL_SERVICES },
  { name: 'Komárov', slug: 'komarov', priceCoefficient: 1.0, availability: 'regular', allowedServices: LOCAL_SERVICES },
  // Širší region
  { name: 'Hradec Králové', slug: 'hradec-kralove', priceCoefficient: 1.2, availability: 'regular', allowedServices: LOCAL_SERVICES },
  { name: 'Nový Bydžov', slug: 'novy-bydzov', priceCoefficient: 1.15, availability: 'regular', allowedServices: LOCAL_SERVICES },
  { name: 'Hořice', slug: 'horice', priceCoefficient: 1.1, availability: 'regular', allowedServices: LOCAL_SERVICES },
  // Pouze po předchozí domluvě
  { name: 'Pardubice', slug: 'pardubice', priceCoefficient: 1.0, availability: 'on-request', allowedServices: LOCAL_SERVICES },
];
