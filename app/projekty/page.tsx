import JsonLd from '@/components/Ui/JsonLd';
import ProjectTabs from '@/components/Projects/ProjectTabs';
import { getProjectGroups } from '@/lib/projects';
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
        Zakázky, vlastní aplikace, školní projekty a experimenty. Projekty jsou rozdělené do záložek podle druhu a stavu.
      </p>

      <ProjectTabs
        groups={groups.map((group) => ({
          id: group.id,
          title: group.title,
          label: group.label,
          projects: group.projects.map(({ slug, title, description, status, technologies, previewImage }) => ({ slug, title, description, status, technologies, previewImage })),
        }))}
      />

    </div>
  );
}
