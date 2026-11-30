import { BASE_HOURLY_RATE, PRICE_ON_REQUEST, formatPriceSpec, type PriceSpec } from './pricing';

/** Služby s potvrzenou cenou, které se zobrazují na stránkách lokalit. */
export type Service = {
  id: string;
  title: string;
  description: string;
  price: PriceSpec;
  category: string;
};

export const ALL_SERVICES: Record<string, Service> = {
  mesh_wifi: {
    id: 'mesh_wifi',
    title: 'Mesh Wi-Fi a domácí Wi-Fi',
    description: 'Návrh a zprovoznění bezdrátové sítě pro lepší pokrytí domu nebo menší provozovny.',
    price: { amount: 1500, from: true, plusHardware: true },
    category: 'IT servis',
  },
  tiskarny_tv: {
    id: 'tiskarny_tv',
    title: 'Tiskárny a chytré televizory',
    description: 'Připojení zařízení k síti, nastavení tisku, aplikací a základní konfigurace.',
    price: { amount: 800 },
    category: 'IT servis',
  },
  it_konzultace: {
    id: 'it_konzultace',
    title: 'Technické konzultace',
    description: 'Konzultace výběru technologií, softwaru, architektury nebo dalšího postupu.',
    price: { amount: BASE_HOURLY_RATE, unit: 'h' },
    category: 'Konzultace',
  },
};

export const DEFAULT_CITY_SERVICES = Object.keys(ALL_SERVICES);

export type ItServiceItem = {
  title: string;
  description: string;
  /** Odkaz na službu s potvrzenou cenou. Bez něj platí „podle rozsahu“. */
  serviceId?: keyof typeof ALL_SERVICES;
};

export type ItServiceGroup = {
  id: string;
  title: string;
  items: readonly ItServiceItem[];
};

export const IT_SERVICE_GROUPS: readonly ItServiceGroup[] = [
  {
    id: 'domacnosti',
    title: 'Domácnosti a jednotlivci',
    items: [
      { title: 'Diagnostika počítače', description: 'Hledání příčiny pomalého nebo nestabilního chodu, chyb a výpadků.' },
      { title: 'Instalace a konfigurace operačních systémů', description: 'Instalace Windows nebo Linuxu a základní nastavení.' },
      { title: 'Instalace a aktualizace softwaru', description: 'Instalace programů, ovladačů a aktualizací.' },
      { title: 'Nastavení nového počítače', description: 'Přenos dat a programů, uživatelské účty, základní zabezpečení.' },
      { title: 'Mesh Wi-Fi a domácí Wi-Fi', description: 'Zprovoznění a optimalizace domácí bezdrátové sítě.', serviceId: 'mesh_wifi' },
      { title: 'Tiskárny a chytré televizory', description: 'Připojení k síti, nastavení tisku a aplikací.', serviceId: 'tiskarny_tv' },
      { title: 'Zálohování osobních dat', description: 'Nastavení pravidelného zálohování.' },
      { title: 'Vzdálená technická pomoc', description: 'Řešení problémů na dálku, pokud to povaha problému umožňuje.' },
    ],
  },
  {
    id: 'firmy',
    title: 'Firmy a organizace',
    items: [
      { title: 'Menší firemní sítě', description: 'Návrh, nastavení a správa sítě a Wi-Fi.' },
      { title: 'Správa počítačů', description: 'Nastavení, aktualizace a technická pomoc uživatelům.' },
      { title: 'Správa Linux serverů', description: 'Instalace, aktualizace, zabezpečení a konfigurace služeb.' },
      { title: 'Docker', description: 'Nasazení a provoz aplikací v kontejnerech.' },
      { title: 'Správa domén a DNS', description: 'DNS záznamy, e-mailové záznamy a přesměrování domén.' },
      { title: 'Zálohování', description: 'Návrh a nastavení záloh serverů, dat a aplikací.' },
      { title: 'Monitoring a správa IT infrastruktury', description: 'Sledování dostupnosti služeb a průběžná správa.' },
      { title: 'Technické konzultace', description: 'Poradenství při výběru technologií a dalším postupu.', serviceId: 'it_konzultace' },
    ],
  },
];

export function getItServicePrice(item: ItServiceItem): string {
  return item.serviceId ? formatPriceSpec(ALL_SERVICES[item.serviceId].price) : PRICE_ON_REQUEST;
}
