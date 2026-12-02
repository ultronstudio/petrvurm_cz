import JsonLd from '@/components/Ui/JsonLd';
import Table from '@/components/Ui/Table';
import { IDENTITY, REQUEST_TYPES, mailto } from '@/lib/identity';
import { BUSINESS_ID, pageGraph, pageMetadata } from '@/lib/seo';

const description = 'Kontakt na Petra Vurma: e-mail a telefon pro poptávky programování, IT servisu, správy IT, kybernetické bezpečnosti, výuky, přednášek a workshopů.';

export const metadata = pageMetadata({ title: 'Kontakt', description, path: '/kontakt' });

const jsonLd = pageGraph({
  path: '/kontakt',
  name: 'Kontakt',
  description,
  type: 'ContactPage',
  crumbs: [{ name: 'Kontakt', path: '/kontakt' }],
  mainEntityId: BUSINESS_ID,
});

export default function Kontakt() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Kontakt</h1>
      <p className="mt-4 leading-7 text-white/70">
        Nejlépe mi napište e-mail. Telefon se hodí na krátkou domluvu nebo když už spolu o něčem jednáme.
      </p>

      <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 border-y border-white/10 py-5">
        <dt className="text-white/50">E-mail</dt>
        <dd><a href={mailto()} className="text-lg text-primary hover:underline">{IDENTITY.email}</a></dd>
        <dt className="text-white/50">Telefon</dt>
        <dd><a href={`tel:${IDENTITY.phone}`} className="text-lg text-white hover:text-primary">{IDENTITY.phoneDisplay}</a></dd>
      </dl>

      <section className="mt-10" aria-labelledby="typy-pozadavku">
        <h2 id="typy-pozadavku" className="text-2xl font-bold">Co do e-mailu napsat</h2>
        <p className="mt-3 leading-7 text-white/70">Název oblasti je odkaz, který otevře e-mail s předvyplněným předmětem.</p>
        <div className="mt-4">
          <Table
            caption="Typy požadavků a doporučené údaje"
            columns={['Oblast', 'Co uvést']}
            rows={REQUEST_TYPES.map((type) => [
              <a key={type.name} href={mailto(type.name)} className="text-primary hover:underline">{type.name}</a>,
              type.hint,
            ])}
          />
        </div>
      </section>

      <p className="mt-10 text-sm text-white/60">
        <strong className="text-white/80">{IDENTITY.name}</strong>, IČ: {IDENTITY.ico}, {IDENTITY.vatStatus}
      </p>
    </div>
  );
}
