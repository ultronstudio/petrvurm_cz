import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { pageGraph, pageMetadata } from '@/lib/seo';

const description = 'Osobní tvorba Petra Vurma: hry, merch a přehled vlastních projektů za ta léta.';

export const metadata = pageMetadata({ title: 'Osobní', description, path: '/osobni' });

const jsonLd = pageGraph({
  path: '/osobni',
  name: 'Osobní',
  description,
  type: 'CollectionPage',
  crumbs: [{ name: 'Osobní', path: '/osobni' }],
});

const history: [string, string][] = [
  ['2017', 'Začal jsem programovat v kroužku tvorby webových stránek.'],
  ['2020', 'Vznikly FakeTube a web BressKamp.'],
  ['2021', 'Nastoupil jsem na SPŠ, SOŠ a SOU Hradec Králové.'],
  ['2023', 'Se studentským týmem jsme dělali program Ivan.'],
  ['2024', 'Začal jsem podnikat. Vzniklo rozšíření HopHub a první verze tohoto webu.'],
  ['2025', 'Twitch chatbot Red Light, Green Light a aplikace MeGen.'],
  ['2026', 'Ukončil jsem FakeTube a nastoupil na SPŠE a VOŠ Pardubice.'],
];

export default function Osobni() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Osobní</h1>
      <p className="mt-4 leading-7 text-white/70">
        Tady jsou věci, které nejsou zakázkou: hry, merch a přehled toho, co jsem za ta léta vytvořil.
      </p>

      <section className="mt-10" aria-labelledby="hry">
        <h2 id="hry" className="text-2xl font-bold">Hry</h2>
        <p className="mt-3 leading-7 text-white/75">
          <Link href="/projekty/shadowless" className="text-primary hover:underline">Shadowless</Link> je psychologický horor z pohledu první osoby, který vyvíjím v Unreal Engine 5.
        </p>
        <p className="mt-3 leading-7 text-white/75">
          <a href="https://www.alik.cz/h/alikovo-pexeso" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Alíkovo pexeso</a> je hra na procvičení paměti. Hledáte v ní stejné dvojice obrázků, počítá se čas i počet pokusů a obtížnost se volí podle počtu párů.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="merch">
        <h2 id="merch" className="text-2xl font-bold">Merch</h2>
        <p className="mt-3 leading-7 text-white/75">
          Vlastní návrhy, například trička <em>Pozor, ajťák!</em>, najdete na <a href="/m" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">petrvurm.cz/m</a>.
        </p>
      </section>

      <section className="mt-10" aria-labelledby="historie">
        <h2 id="historie" className="text-2xl font-bold">Co a kdy vzniklo</h2>
        <div className="mt-4">
          <Table caption="Přehled let a projektů" columns={['Rok', 'Co se dělo']} rows={history} />
        </div>
        <p className="mt-4 leading-7 text-white/75">Podrobnosti jsou u jednotlivých <Link href="/projekty" className="text-primary hover:underline">projektů</Link>.</p>
      </section>
    </div>
  );
}
