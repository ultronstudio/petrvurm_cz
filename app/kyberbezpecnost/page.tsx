import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import { BUSINESS_ID, pageGraph, pageMetadata, serviceOffer } from '@/lib/seo';
import { SITE_URL } from '@/site.config';

const description = 'Kybernetická bezpečnost: kontrola zabezpečení webových aplikací a zdrojového kódu, základní zabezpečení serverů, počítačů a sítí, prevence internetových podvodů.';

export const metadata = pageMetadata({ title: 'Kybernetická bezpečnost', description, path: '/kyberbezpecnost' });

const areas: [string, React.ReactNode][] = [
  ['Webové aplikace', 'Kontrola přihlašování, práce s relacemi, oprávnění, nastavení a zpracování vstupů.'],
  ['Zdrojový kód', 'Revize zaměřená na běžné bezpečnostní chyby.'],
  ['Závislosti', 'Kontrola a aktualizace použitých knihoven a balíčků.'],
  ['Servery', 'Základní zabezpečení: aktualizace, přístupy, firewall a nastavení služeb.'],
  ['Počítače, sítě a účty', 'Zabezpečení účtů, dvoufázové ověření, zálohy a nastavení domácí nebo menší firemní sítě.'],
  ['Ochrana před podvody', <>Jak poznat podvodné zprávy a stránky. Téma mám i jako přednášku <Link key="p" href="/vyuka#prednasky" className="text-primary hover:underline">Bezpečné používání internetu</Link>.</>],
  ['Konzultace', 'Poradenství k zabezpečení aplikací i infrastruktury.'],
  ['Vlastní projekty', <><Link key="b" href="/projekty/bacha" className="text-primary hover:underline">Bacha!</Link> a <Link key="s" href="/projekty/sova" className="text-primary hover:underline">SOVA</Link>.</>],
];

const serviceId = `${SITE_URL}/kyberbezpecnost#service`;

const jsonLd = pageGraph({
  path: '/kyberbezpecnost',
  name: 'Kybernetická bezpečnost',
  description,
  crumbs: [{ name: 'Kybernetická bezpečnost', path: '/kyberbezpecnost' }],
  mainEntityId: serviceId,
  extra: [
    {
      '@type': 'Service',
      '@id': serviceId,
      name: 'Kybernetická bezpečnost',
      description,
      serviceType: ['Kontrola zabezpečení webových aplikací', 'Revize zdrojového kódu', 'Základní zabezpečení serverů', 'Prevence internetových podvodů', 'Bezpečnostní konzultace'],
      provider: { '@id': BUSINESS_ID },
      url: `${SITE_URL}/kyberbezpecnost`,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Kybernetická bezpečnost',
        itemListElement: areas.filter(([name]) => name !== 'Vlastní projekty').map(([name, text]) => serviceOffer({ name, description: typeof text === 'string' ? text : undefined })),
      },
    },
  ],
});

export default function Kyberbezpecnost() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Kybernetická bezpečnost</h1>
      <p className="mt-4 leading-7 text-white/70">
        Zabývám se zabezpečením webových aplikací, zdrojového kódu a běžné IT infrastruktury. Nejsem certifikovaný bezpečnostní auditor ani penetrační tester, vycházím z vlastních zkušeností s vývojem a správou systémů.
      </p>

      <section className="mt-10" aria-labelledby="oblasti">
        <h2 id="oblasti" className="text-2xl font-bold">Čím se zabývám</h2>
        <ul className="mt-4 space-y-3 leading-7 text-white/75">
          {areas.map(([name, text]) => (
            <li key={name}><strong className="font-semibold text-white">{name}.</strong> {text}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="podminky">
        <h2 id="podminky" className="text-2xl font-bold">Jak to probíhá</h2>
        <p className="mt-3 leading-7 text-white/75">
          Testuji jen systémy, k nimž mám předem souhlas vlastníka, a jen v domluveném rozsahu. Výsledkem je přehled zjištění s doporučeními. Opravy mohou být samostatná zakázka. Cena závisí na rozsahu, viz <Link href="/cenik" className="text-primary hover:underline">ceník</Link>.
        </p>
      </section>
    </div>
  );
}
