import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import { IDENTITY } from '@/lib/identity';
import { PERSON_ID, pageGraph, pageMetadata } from '@/lib/seo';

const description = `Petr Vurm: programátor a poskytovatel IT služeb z Nechanic. Programování se věnuje od roku ${IDENTITY.programmingSince}, podniká od roku ${IDENTITY.businessSince}.`;

export const metadata = pageMetadata({ title: 'O mně', description, path: '/o-mne', type: 'profile' });

const jsonLd = pageGraph({
  path: '/o-mne',
  name: 'O mně',
  description,
  type: 'ProfilePage',
  crumbs: [{ name: 'O mně', path: '/o-mne' }],
  mainEntityId: PERSON_ID,
});

export default function OMne() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">O mně</h1>
          <p className="mt-4 leading-7 text-white/75">
            Jmenuji se Petr Vurm. K programování mě v roce {IDENTITY.programmingSince} přivedl kroužek tvorby webových stránek. Pak přišly vlastní projekty a z HTML a CSS jsem se postupně dostal k JavaScriptu, serverové části aplikací, databázím a celým aplikacím.
          </p>
          <p className="mt-4 leading-7 text-white/75">
            Od roku {IDENTITY.businessSince} podnikám a programování je moje práce. Vedle něj spravuji počítače, sítě a servery, učím a zabývám se bezpečností. Co přesně nabízím, je popsáno ve <Link href="/#sluzby" className="text-primary hover:underline">službách</Link>.
          </p>
        </div>
        <Image
          src={IDENTITY.portrait}
          alt={IDENTITY.name}
          width={IDENTITY.portraitSize.width}
          height={IDENTITY.portraitSize.height}
          className="aspect-[3/4] w-full max-w-[220px] rounded-lg border border-white/10 object-cover"
          priority
          sizes="220px"
        />
      </div>

      <section className="mt-10" aria-labelledby="studium">
        <h2 id="studium" className="text-2xl font-bold">Studium</h2>
        <ul className="mt-4 space-y-3 leading-7 text-white/75">
          <li><strong className="text-white">SPŠE a VOŠ Pardubice</strong>, 2026–2027, Informační technologie – vývoj aplikací</li>
          <li><strong className="text-white">SPŠ, SOŠ a SOU Hradec Králové</strong>, 2021–2026, Informační technologie</li>
        </ul>
        <p className="mt-4 leading-7 text-white/75">
          V Hradci Králové jsem vedl studentský programátorský tým. Společně jsme dělali například program <Link href="/projekty/sspt-ivan" className="text-primary hover:underline">Ivan</Link>. Moje maturitní práce se jmenuje <Link href="/projekty/noq" className="text-primary hover:underline">NoQ</Link>.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="certifikaty">
        <h2 id="certifikaty" className="text-2xl font-bold">Certifikáty</h2>
        <ul className="mt-4 space-y-2 leading-7">
          <li><Link href="/docs/certificates/cisco/network-technician-career-path.pdf" target="_blank" className="text-primary hover:underline">Cisco Networking Academy – Network Technician Career Path</Link></li>
          <li><Link href="/docs/certificates/cisco/javascript-essentials-1.pdf" target="_blank" className="text-primary hover:underline">Cisco Networking Academy – JavaScript Essentials 1</Link></li>
          <li><Link href="/docs/certificates/dofe/bronze.pdf" target="_blank" className="text-primary hover:underline">DofE – bronzová úroveň</Link></li>
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="mimo-praci">
        <h2 id="mimo-praci" className="text-2xl font-bold">Mimo zakázky</h2>
        <p className="mt-3 leading-7 text-white/75">
          Vedle práce vyvíjím vlastní aplikace, hry a experimenty. Najdete je mezi <Link href="/projekty" className="text-primary hover:underline">projekty</Link> a na stránce <Link href="/osobni" className="text-primary hover:underline">Osobní</Link>, o některých píšu i na <Link href="/blog" className="text-primary hover:underline">blogu</Link>.
        </p>
      </section>
    </div>
  );
}
