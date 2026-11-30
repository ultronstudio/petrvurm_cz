import { ALL_SERVICES, IT_SERVICE_GROUPS } from '@/lib/services';
import { BASE_HOURLY_RATE, formatPriceSpec } from '@/lib/pricing';
import { TEACHING_MIN_PRICE, GROUP_TOPICS } from '@/lib/teaching';
import { IDENTITY, SOCIAL_LINKS } from '@/lib/identity';
import { LEGAL_NAV, SERVICE_PAGES } from '@/lib/navigation';
import { getAllCities, SITE_URL } from '@/site.config';
import { getProjects } from '@/lib/projects';

export const dynamic = 'force-static';

export function GET() {
  const projects = getProjects().filter((project) => project.listed && project.index);
  const cities = getAllCities();

  const content = `# ${IDENTITY.name}

> Osobní web Petra Vurma, programátora a samostatného poskytovatele IT služeb z Nechanic u Hradce Králové. Programování se věnuje od roku ${IDENTITY.programmingSince}, od roku ${IDENTITY.businessSince} podniká. Web je v češtině.

Petr Vurm je fyzická osoba podnikající, nikoli agentura. Kontakt: ${IDENTITY.email}. IČ: ${IDENTITY.ico}, ${IDENTITY.vatStatus}. Preferovaný první kontakt je e-mail.

## Služby

${SERVICE_PAGES.map((service) => `- [${service.name}](${SITE_URL}${service.href}): ${service.summary}`).join('\n')}

## Ceny

- Programátorské práce a technické konzultace: ${BASE_HOURLY_RATE} Kč za hodinu.
- Mesh Wi-Fi: ${formatPriceSpec(ALL_SERVICES.mesh_wifi.price)}. Tiskárny a chytré televizory: ${formatPriceSpec(ALL_SERVICES.tiskarny_tv.price)}.
- Individuální výuka programování: od ${TEACHING_MIN_PRICE} Kč za 60 minut.
- Ostatní služby a celé projekty: cena podle rozsahu. Dojezd a hardware se účtují zvlášť.
- [Ceník](${SITE_URL}/cenik)

## IT servis

${IT_SERVICE_GROUPS.map((group) => `${group.title}: ${group.items.map((item) => item.title).join(', ')}.`).join('\n')}

Osobní zásahy jsou po domluvě, bez kamenné provozovny a bez nepřetržité pohotovosti. Lokality: ${cities.map((city) => `[${city.name}](${SITE_URL}/it-servis/${city.slug})`).join(', ')}. Pardubice jsou dostupné pouze po předchozí domluvě.

## Přednášky a workshopy

${GROUP_TOPICS.map((topic) => `- ${topic.name} (${topic.format === 'prednaska' ? 'přednáška' : 'workshop'}, ${topic.audience})`).join('\n')}

Pro veřejně prospěšné akce, knihovny a neziskové organizace je možná spolupráce bez honoráře.

## Hlavní stránky

- [Úvod](${SITE_URL}/)
- [O mně](${SITE_URL}/o-mne): studium, certifikáty, zkušenosti.
- [Osobní](${SITE_URL}/osobni): hry, knihy, trička, historie tvorby.
- [Projekty](${SITE_URL}/projekty)
- [Blog](${SITE_URL}/blog)
- [Kontakt](${SITE_URL}/kontakt)

## Projekty

${projects.map((project) => `- [${project.title}](${SITE_URL}/projekty/${project.slug}): ${project.description}${project.status ? ` (${project.status})` : ''}`).join('\n')}

## Profily

${SOCIAL_LINKS.map((link) => `- [${link.name}](${link.href})`).join('\n')}

## Optional

${LEGAL_NAV.map((item) => `- [${item.name}](${SITE_URL}${item.href})`).join('\n')}
- [Sitemap](${SITE_URL}/sitemap.xml)
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
