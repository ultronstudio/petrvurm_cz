import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/Ui/JsonLd';
import MarkdownContent from '@/components/Markdown/MarkdownContent';
import { PROJECT_CATEGORIES, getLicenseUrl, getProject, getProjects, type Project } from '@/lib/projects';
import { SITE_URL } from '@/site.config';
import { PERSON_ID, absoluteUrl, pageGraph, pageMetadata } from '@/lib/seo';

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: 'Projekt nenalezen', robots: { index: false, follow: false } };

  return pageMetadata({
    title: project.title,
    description: project.description,
    path: `/projekty/${slug}`,
    type: 'article',
    noindex: !project.index,
    ...(project.previewImage
      ? { image: { url: project.previewImage, alt: `Náhled projektu ${project.title}` } }
      : {}),
  });
}

function buildProjectJsonLd(project: Project, path: string) {
  const projectId = `${SITE_URL}${path}#project`;
  const licenseUrl = getLicenseUrl(project.licence);

  return pageGraph({
    path,
    name: project.title,
    description: project.description,
    crumbs: [
      { name: 'Projekty', path: '/projekty' },
      { name: project.title, path },
    ],
    mainEntityId: projectId,
    extra: [
      {
        '@type': 'CreativeWork',
        '@id': projectId,
        url: `${SITE_URL}${path}`,
        name: project.title,
        description: project.description,
        image: project.previewImage ? absoluteUrl(project.previewImage) : undefined,
        inLanguage: 'cs-CZ',
        creator: project.authorship === 'author' ? { '@id': PERSON_ID } : undefined,
        contributor: project.authorship === 'contributor' ? { '@id': PERSON_ID } : undefined,
        keywords: project.technologies.length ? project.technologies.join(', ') : undefined,
        license: licenseUrl,
        mainEntityOfPage: { '@id': `${SITE_URL}${path}#page` },
      },
    ],
  });

}

function buildDetails(project: Project): [string, React.ReactNode][] {
  return [
    ['Kategorie', PROJECT_CATEGORIES[project.category]],
    ['Stav', project.status],
    ['Moje role', project.role],
    ['Technologie', project.technologies.join(', ')],
    ['Vytvořeno', project.created],
    ['Aktualizováno', project.updated],
    ['Licence', project.licence],
    [
      'Web',
      project.website ? (
        <a href={project.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          {project.website.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}
        </a>
      ) : '',
    ],
  ];
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const path = `/projekty/${slug}`;
  const details = buildDetails(project);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={buildProjectJsonLd(project, path)} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{project.title}</h1>
      <p className="mt-3 max-w-2xl leading-7 text-white/70">{project.description}</p>

      <div className={`mt-8 grid gap-8 ${project.previewImage ? 'md:grid-cols-[1.2fr_0.8fr]' : ''} md:items-start`}>
        {project.previewImage && (
          <Image
            src={project.previewImage}
            alt={`Náhled projektu ${project.title}`}
            width={1000}
            height={625}
            className="aspect-video w-full rounded-lg border border-white/10 object-cover"
            priority
            sizes="(min-width: 768px) 60vw, 100vw"
          />
        )}
        <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-sm">
          {details.filter(([, value]) => value).map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-white/50">{label}</dt>
              <dd className="text-white/85">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <article className="mt-10 max-w-3xl border-t border-white/10 pt-8">
        <MarkdownContent content={project.content} />
      </article>
      <p className="mt-10 text-sm">
        <Link href="/projekty" className="text-primary hover:underline">Všechny projekty</Link>
      </p>
    </div>
  );
}
