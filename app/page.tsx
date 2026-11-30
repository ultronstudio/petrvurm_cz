import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import { getPublishedBlogPosts, formatBlogDate } from '@/lib/blog';
import { IDENTITY, SITE_DESCRIPTION, SITE_TITLE, mailto } from '@/lib/identity';
import { SERVICE_PAGES } from '@/lib/navigation';
import { getFeaturedProjects } from '@/lib/projects';
import { DEFAULT_OG_IMAGE, PERSON_ID, WEBSITE_ID, absoluteUrl } from '@/lib/seo';
import { SITE_URL } from '@/site.config';

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: 'website',
    siteName: IDENTITY.name,
    locale: 'cs_CZ',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function Home() {
  const projects = getFeaturedProjects();
  const latestPost = [...getPublishedBlogPosts()].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))[0];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE_URL}/#homepage`,
    url: SITE_URL,
    name: SITE_TITLE,
    description: SITE_DESCRIPTION,
    inLanguage: 'cs-CZ',
    isPartOf: { '@id': WEBSITE_ID },
    author: { '@id': PERSON_ID },
    about: { '@id': PERSON_ID },
    mainEntity: { '@id': PERSON_ID },
    mentions: [
      ...SERVICE_PAGES.map((service) => ({
        '@type': 'Service',
        name: service.name,
        description: service.summary,
        url: absoluteUrl(service.href),
        provider: { '@id': PERSON_ID },
      })),
      ...projects.map((project) => ({
        '@type': 'CreativeWork',
        '@id': `${SITE_URL}/projekty/${project.slug}#project`,
        name: project.title,
        url: `${SITE_URL}/projekty/${project.slug}`,
      })),
    ],
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />

      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{IDENTITY.name}</h1>
          <p className="mt-3 text-lg text-white/90">Programátor a samostatný poskytovatel IT služeb z Nechanic u Hradce Králové.</p>
          <p className="mt-4 leading-7 text-white/70">
            Programování se věnuji od roku {IDENTITY.programmingSince}, od roku {IDENTITY.businessSince} podnikám. Vyvíjím software, udržuji existující aplikace, spravuji počítače, sítě a servery, učím programování a zabývám se bezpečností IT.
          </p>
          <p className="mt-3 leading-7 text-white/70">Kromě zakázek pracuji na vlastních aplikacích, hrách a dalších projektech.</p>
          <p className="mt-4 text-sm">
            <Link href="/o-mne" className="text-primary hover:underline">O mně</Link>
            {' · '}
            <a href={IDENTITY.profiles.github} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">GitHub</a>
            {' · '}
            <a href={IDENTITY.profiles.linkedin} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">LinkedIn</a>
          </p>
        </div>
        <Image
          src={IDENTITY.portrait}
          alt={IDENTITY.name}
          width={IDENTITY.portraitSize.width}
          height={IDENTITY.portraitSize.height}
          className="aspect-[3/4] w-full max-w-[200px] rounded-lg border border-white/10 object-cover"
          priority
          sizes="200px"
        />
      </div>

      <section id="sluzby" className="mt-12 scroll-mt-24" aria-labelledby="sluzby-title">
        <h2 id="sluzby-title" className="text-2xl font-bold">Služby</h2>
        <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
          {SERVICE_PAGES.map((service) => (
            <div key={service.href} className="py-3 sm:grid sm:grid-cols-[15rem_1fr] sm:gap-6">
              <dt className="font-semibold"><Link href={service.href} className="text-primary hover:underline">{service.name}</Link></dt>
              <dd className="mt-1 text-white/70 sm:mt-0">{service.summary}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12" aria-labelledby="projekty-title">
        <h2 id="projekty-title" className="text-2xl font-bold">Projekty</h2>
        <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
          {projects.map((project) => (
            <li key={project.slug} className="py-3">
              <Link href={`/projekty/${project.slug}`} className="font-semibold text-primary hover:underline">{project.title}</Link>
              <p className="mt-1 text-white/70">{project.description}{project.status && <span className="text-white/50"> ({project.status})</span>}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3"><Link href="/projekty" className="text-primary hover:underline">Všechny projekty</Link></p>
      </section>

      {latestPost && (
        <section className="mt-12" aria-labelledby="clanek-title">
          <h2 id="clanek-title" className="text-2xl font-bold">Poslední článek</h2>
          <p className="mt-4">
            <Link href={`/blog/${latestPost.slug}`} className="font-semibold text-primary hover:underline">{latestPost.title}</Link>
          </p>
          <p className="mt-1 text-sm text-white/50"><time dateTime={latestPost.publishedAt}>{formatBlogDate(latestPost.publishedAt)}</time></p>
        </section>
      )}

      <section className="mt-12" aria-labelledby="kontakt-title">
        <h2 id="kontakt-title" className="text-2xl font-bold">Kontakt</h2>
        <p className="mt-4 leading-7 text-white/70">
          Zakázky, spolupráce, výuka, přednášky a další dotazy: <a href={mailto()} className="text-primary hover:underline">{IDENTITY.email}</a>. Typy poptávek jsou na stránce <Link href="/kontakt" className="text-primary hover:underline">Kontakt</Link>.
        </p>
      </section>
    </div>
  );
}
