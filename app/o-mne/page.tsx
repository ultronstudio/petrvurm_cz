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
            Jmenuji se Petr Vurm. Programování se věnuji od roku {IDENTITY.programmingSince}. Začínal jsem v kroužku tvorby webových stránek a pokračoval vlastními projekty. Od HTML a CSS jsem se postupně dostal k JavaScriptu, backendu, databázím a vývoji celých aplikací.
          </p>
          <p className="mt-4 leading-7 text-white/75">
            Od roku {IDENTITY.businessSince} podnikám. Vyvíjím a udržuji software, spravuji počítače, sítě a servery, učím programování a zabývám se bezpečností IT. Nabídku najdete v sekci <Link href="/#sluzby" className="text-primary hover:underline">Služby</Link>.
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
          Na hradecké škole jsem vedl studentský programátorský tým. Jedním z jeho projektů byl program <Link href="/projekty/sspt-ivan" className="text-primary hover:underline">Ivan</Link>, ve kterém jsem pracoval společně s dalšími studenty. Maturitním projektem je <Link href="/projekty/noq" className="text-primary hover:underline">NoQ</Link>.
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

      <section className="mt-10" aria-labelledby="prace">
        <h2 id="prace" className="text-2xl font-bold">Práce a vlastní tvorba</h2>
        <p className="mt-4 leading-7 text-white/75">
          Zakázky a údržbu existujících aplikací popisuji v <Link href="/projekty" className="text-primary hover:underline">projektech</Link>. Mimo zakázky pracuji na vlastních aplikacích, hrách a experimentech, o kterých píšu také na <Link href="/blog" className="text-primary hover:underline">blogu</Link>. Hry, knihy a další osobní tvorba jsou na stránce <Link href="/osobni" className="text-primary hover:underline">Osobní</Link>.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="odkazy">
        <h2 id="odkazy" className="text-2xl font-bold">Odkazy</h2>
        <ul className="mt-4 space-y-2 leading-7">
          <li><a href={IDENTITY.profiles.github} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">GitHub</a> – zdrojové kódy</li>
          <li><a href={IDENTITY.profiles.linkedin} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">LinkedIn</a> – profesní profil</li>
        </ul>
        <p className="mt-6 leading-7 text-white/75">Kontakt: <Link href="/kontakt" className="text-primary hover:underline">{IDENTITY.email}</Link></p>
      </section>
    </div>
  );
}
