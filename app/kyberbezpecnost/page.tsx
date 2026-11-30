import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { mailto } from '@/lib/identity';
import { PERSON_ID, pageGraph, pageMetadata } from '@/lib/seo';
import { SITE_URL } from '@/site.config';

const description = 'Kybernetická bezpečnost: kontrola zabezpečení webových aplikací a zdrojového kódu, základní zabezpečení serverů, počítačů a sítí, prevence internetových podvodů.';

export const metadata = pageMetadata({ title: 'Kybernetická bezpečnost', description, path: '/kyberbezpecnost' });

const areas: [string, React.ReactNode][] = [
  ['Webové aplikace', 'Kontrola přihlašování, správy relací, oprávnění, konfigurace a zpracování vstupů.'],
  ['Zdrojový kód', 'Revize kódu zaměřená na běžné bezpečnostní chyby.'],
  ['Závislosti', 'Kontrola a aktualizace použitých knihoven a balíčků.'],
  ['Servery', 'Základní hardening: aktualizace, přístupy, firewall a konfigurace služeb.'],
  ['Počítače, sítě a účty', 'Zabezpečení uživatelských účtů, dvoufázové ověření, zálohy a nastavení domácí nebo menší firemní sítě.'],
  ['Prevence podvodů', <>Rozpoznávání podvodných zpráv a stránek. Téma nabízím i jako přednášku <Link key="p" href="/vyuka#prednasky" className="text-primary hover:underline">Bezpečné používání internetu</Link>.</>],
  ['Konzultace', 'Poradenství k zabezpečení aplikací a infrastruktury.'],
  ['Vlastní projekty', <><Link key="b" href="/projekty/bacha" className="text-primary hover:underline">Bacha!</Link> a <Link key="s" href="/projekty/sova" className="text-primary hover:underline">Sova</Link>.</>],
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
      serviceType: ['Kontrola zabezpečení webových aplikací', 'Revize zdrojového kódu', 'Základní zabezpečení serverů', 'Prevence internetových podvodů', 'Bezpečnostní konzultace'],
      provider: { '@id': PERSON_ID },
      url: `${SITE_URL}/kyberbezpecnost`,
    },
  ],
});

export default function Kyberbezpecnost() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Kybernetická bezpečnost</h1>
      <p className="mt-4 leading-7 text-white/70">
        Zabývám se zabezpečením webových aplikací, zdrojového kódu a běžné IT infrastruktury. Nejsem certifikovaný bezpečnostní auditor ani penetrační tester. Moje práce vychází z praktických zkušeností s vývojem a správou systémů.
      </p>

      <section className="mt-10" aria-labelledby="oblasti">
        <h2 id="oblasti" className="text-2xl font-bold">Oblasti</h2>
        <div className="mt-4">
          <Table caption="Oblasti kybernetické bezpečnosti" columns={['Oblast', 'Obsah']} rows={areas} />
        </div>
      </section>

      <section className="mt-10" aria-labelledby="podminky">
        <h2 id="podminky" className="text-2xl font-bold">Rozsah a podmínky</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-white/70">
          <li>Bezpečnostní testování provádím jen na systémech, k nimž mám předchozí souhlas vlastníka, a v předem dohodnutém rozsahu.</li>
          <li>Výstupem je přehled zjištění a doporučení. Opravy mohou být samostatnou prací.</li>
          <li>Cenu stanovím podle rozsahu, viz <Link href="/cenik" className="text-primary hover:underline">ceník</Link>.</li>
        </ul>
        <p className="mt-6 leading-7 text-white/70">
          Poptávka: <a href={mailto('Kybernetická bezpečnost')} className="text-primary hover:underline">kontakt@petrvurm.cz</a>. Uveďte, co se má zkontrolovat, kdo je vlastníkem systému a jaký rozsah požadujete.
        </p>
      </section>
    </div>
  );
}
