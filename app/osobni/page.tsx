import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { IDENTITY } from '@/lib/identity';
import { pageGraph, pageMetadata } from '@/lib/seo';

const description = 'Osobní tvorba Petra Vurma: hry, knihy, trička, používané technologie a historie vlastních projektů.';

export const metadata = pageMetadata({ title: 'Osobní', description, path: '/osobni' });

const jsonLd = pageGraph({
  path: '/osobni',
  name: 'Osobní',
  description,
  crumbs: [{ name: 'Osobní', path: '/osobni' }],
});

const history: [string, string][] = [
  ['2017', 'Začátek programování v kroužku tvorby webových stránek.'],
  ['2020', 'Vznik FakeTube a webu BressKamp.'],
  ['2021', 'Začátek studia na SPŠ, SOŠ a SOU Hradec Králové.'],
  ['2023', 'Program Ivan ve studentském programátorském týmu.'],
  ['2024', 'Začátek podnikání, prohlížečové rozšíření HopHub a první verze webu petrvurm.cz.'],
  ['2025', 'Twitch chatbot Red Light, Green Light a webová aplikace MeGen.'],
  ['2026', 'Ukončení projektu FakeTube, začátek studia na SPŠE a VOŠ Pardubice.'],
];

export default function Osobni() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Osobní</h1>
      <p className="mt-4 leading-7 text-white/70">
        Věci, které nejsou zakázkou: hry, knihy, trička a přehled toho, co jsem za léta vytvořil. Pracovní nabídka je v sekci Služby, profesní údaje na stránce <Link href="/o-mne" className="text-primary hover:underline">O mně</Link>.
      </p>

      <section className="mt-10" aria-labelledby="hry">
        <h2 id="hry" className="text-2xl font-bold">Hry</h2>
        <ul className="mt-4 space-y-3 leading-7 text-white/75">
          <li>
            <Link href="/projekty/shadowless" className="text-primary hover:underline">Shadowless</Link> – herní projekt.
          </li>
          <li>
            <a href="/hry/alikovo-pexeso/index.html" className="text-primary hover:underline">Alíkovo pexeso</a> – pexeso hratelné v prohlížeči. Hledáte stejné dvojice obrázků, počítá se čas i počet pokusů a obtížnost se volí podle počtu párů. Hru lze také <a href="/hry/alikovo-pexeso.zip" className="text-primary hover:underline">stáhnout jako archiv</a>.
          </li>
        </ul>
      </section>


      <section className="mt-10" aria-labelledby="tricka">
        <h2 id="tricka" className="text-2xl font-bold">Trička</h2>
        <p className="mt-4 leading-7 text-white/75">
          Vlastní návrhy triček, například <em>Pozor, ajťák!</em>, jsou v <Link href="/m" prefetch={false} className="text-primary hover:underline">obchodě na petrvurm.t-shock.eu</Link>.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="technologie">
        <h2 id="technologie" className="text-2xl font-bold">Technologie, se kterými pracuji</h2>
        <p className="mt-4 leading-7 text-white/75">
          PHP, Laravel, Livewire, JavaScript, TypeScript, React, Next.js, Node.js, C#, .NET, Python, SQL (MariaDB), Linux, Docker a Git.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="historie">
        <h2 id="historie" className="text-2xl font-bold">Historie tvorby</h2>
        <div className="mt-4">
          <Table caption="Přehled let a projektů" columns={['Rok', 'Co se dělo']} rows={history} />
        </div>
        <p className="mt-4 leading-7 text-white/75">Podrobnosti jsou u jednotlivých <Link href="/projekty" className="text-primary hover:underline">projektů</Link>.</p>
      </section>

      <section className="mt-10" aria-labelledby="odkazy">
        <h2 id="odkazy" className="text-2xl font-bold">Další místa</h2>
        <ul className="mt-4 space-y-2 leading-7 text-white/75">
          <li><a href={IDENTITY.profiles.github} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">GitHub</a></li>
          <li><a href={IDENTITY.profiles.instagram} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Instagram</a></li>
          <li><a href={IDENTITY.profiles.facebook} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Facebook</a></li>
        </ul>
      </section>
    </div>
  );
}
