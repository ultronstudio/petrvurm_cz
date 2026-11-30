import { BASE_HOURLY_RATE, type PriceSpec } from './pricing';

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
    description: 'Navrhnu a zprovozním Wi-Fi tak, aby pokryla celý dům nebo menší provozovnu.',
    price: { amount: 1500, from: true, plusHardware: true },
    category: 'IT servis',
  },
  tiskarny_tv: {
    id: 'tiskarny_tv',
    title: 'Tiskárny a chytré televizory',
    description: 'Připojím zařízení k síti a nastavím tisk i aplikace.',
    price: { amount: 800 },
    category: 'IT servis',
  },
  it_konzultace: {
    id: 'it_konzultace',
    title: 'Technické konzultace',
    description: 'Poradím s výběrem technologií a softwaru i s dalším postupem.',
    price: { amount: BASE_HOURLY_RATE, unit: 'h' },
    category: 'Konzultace',
  },
};

export const DEFAULT_CITY_SERVICES = Object.keys(ALL_SERVICES);

export type ItServiceItem = {
  title: string;
  description: string;
  /** Odkaz na službu s potvrzenou cenou (cena je v ceníku a na stránkách lokalit). */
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
      { title: 'Diagnostika počítače', description: 'Zjistím, proč je počítač pomalý, padá nebo hlásí chyby.' },
      { title: 'Instalace a konfigurace operačních systémů', description: 'Nainstaluji Windows nebo Linux a základně je nastavím.' },
      { title: 'Instalace a aktualizace softwaru', description: 'Programy, ovladače a aktualizace.' },
      { title: 'Nastavení nového počítače', description: 'Přenesu data a programy, založím účty a nastavím základní zabezpečení.' },
      { title: 'Mesh Wi-Fi a domácí Wi-Fi', description: 'Zprovoznění a ladění domácí Wi-Fi.', serviceId: 'mesh_wifi' },
      { title: 'Tiskárny a chytré televizory', description: 'Připojení k síti, nastavení tisku a aplikací.', serviceId: 'tiskarny_tv' },
      { title: 'Zálohování osobních dat', description: 'Nastavím pravidelné zálohování.' },
      { title: 'Vzdálená technická pomoc', description: 'Řeším problémy na dálku, pokud to jde.' },
    ],
  },
  {
    id: 'firmy',
    title: 'Firmy a organizace',
    items: [
      { title: 'Menší firemní sítě', description: 'Navrhnu, nastavím a spravuji síť i Wi-Fi.' },
      { title: 'Správa počítačů', description: 'Nastavení, aktualizace a pomoc uživatelům.' },
      { title: 'Správa Linux serverů', description: 'Instalace, aktualizace, zabezpečení a nastavení služeb.' },
      { title: 'Docker', description: 'Nasazení a provoz aplikací v kontejnerech.' },
      { title: 'Správa domén a DNS', description: 'DNS záznamy, e-mailové záznamy a přesměrování domén.' },
      { title: 'Zálohování', description: 'Návrh a nastavení záloh serverů, dat a aplikací.' },
      { title: 'Monitoring a správa IT infrastruktury', description: 'Sledování dostupnosti služeb a průběžná správa.' },
      { title: 'Technické konzultace', description: 'Poradím s výběrem technologií a dalším postupem.', serviceId: 'it_konzultace' },
    ],
  },
];
