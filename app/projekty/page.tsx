import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/Ui/JsonLd';
import { getProjectGroups, getProjects } from '@/lib/projects';
import { SITE_URL } from '@/site.config';
import { PERSON_ID, absoluteUrl, pageGraph, pageMetadata } from '@/lib/seo';

const description = 'Projekty Petra Vurma: zakázky a údržba, vlastní aplikace, školní a týmové projekty, open source a experimenty.';

export const metadata = pageMetadata({ title: 'Projekty', description, path: '/projekty' });

export default function Projekty() {
  const groups = getProjectGroups();
  const listed = groups.flatMap((group) => group.projects);
  const itemListId = `${SITE_URL}/projekty#projects`;

  const jsonLd = pageGraph({
    path: '/projekty',
    name: 'Projekty',
    description,
    type: 'CollectionPage',
    crumbs: [{ name: 'Projekty', path: '/projekty' }],
    mainEntityId: itemListId,
    extra: [
      {
        '@type': 'ItemList',
        '@id': itemListId,
        numberOfItems: listed.length,
        itemListElement: listed.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_URL}/projekty/${project.slug}`,
          item: {
            '@type': 'CreativeWork',
            '@id': `${SITE_URL}/projekty/${project.slug}#project`,
            url: `${SITE_URL}/projekty/${project.slug}`,
            name: project.title,
            description: project.description,
            image: project.previewImage ? absoluteUrl(project.previewImage) : undefined,
            creator: project.authorship === 'author' ? { '@id': PERSON_ID } : undefined,
            contributor: project.authorship === 'contributor' ? { '@id': PERSON_ID } : undefined,
            keywords: project.technologies.length ? project.technologies.join(', ') : undefined,
          },
        })),
      },
    ],
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={jsonLd} />
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Projekty</h1>
      <p className="mt-4 max-w-2xl leading-7 text-white/70">
        Zakázky, vlastní aplikace, školní projekty a experimenty. U každého projektu je uveden stav a můj podíl na práci. Projekty bez podrobností zatím nemají širší popis.
      </p>

      {groups.map((group) => (
        <section key={group.id} className="mt-12" aria-labelledby={`skupina-${group.id}`}>
          <h2 id={`skupina-${group.id}`} className="text-2xl font-bold">{group.title}</h2>
          <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
            {group.projects.map((project) => (
              <li key={project.slug} className="flex gap-4 py-5">
                {project.previewImage && (
                  <Link href={`/projekty/${project.slug}`} className="hidden shrink-0 sm:block" tabIndex={-1} aria-hidden="true">
                    <Image
                      src={project.previewImage}
                      alt=""
                      width={160}
                      height={100}
                      className="aspect-[8/5] w-40 rounded-md border border-white/10 object-cover"
                      sizes="160px"
                    />
                  </Link>
                )}
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">
                    <Link href={`/projekty/${project.slug}`} className="hover:text-primary">{project.title}</Link>
                  </h3>
                  <p className="mt-1 leading-6 text-white/70">{project.description}</p>
                  {(project.status || project.technologies.length > 0) && (
                    <p className="mt-1 text-sm text-white/50">
                      {[project.status, project.technologies.join(', ')].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="mt-10 text-sm text-white/50">Celkem {getProjects().filter((project) => project.listed).length} projektů. Další zdrojové kódy jsou na <a href="https://github.com/ultronstudio" className="text-primary hover:underline">GitHubu</a>.</p>
    </div>
  );
}
