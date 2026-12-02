# petrvurm.cz

Osobní a profesní web Petra Vurma: programátora, poskytovatele IT služeb a lektora. Obsahuje nabídku služeb (programování, IT servis a správa IT, kybernetická bezpečnost, výuka, přednášky a workshopy), ceník, portfolio projektů, blog a osobní tvorbu.

Pravidla pro obsah, design a architekturu jsou v [AGENTS.md](AGENTS.md).

## Technologie

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Radix UI
- Markdown pro obsah projektů (`projekty/`)
- Markdown pro blogové články

## Lokální spuštění

Požadavky: aktuální Node.js LTS a npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Vývojový server běží standardně na `http://localhost:3000`.

## Proměnné prostředí

Viz `.env.example`.

- `NEXT_PUBLIC_SITE_URL` – veřejná URL webu, v produkci `https://petrvurm.cz`.

Lokální hodnoty patří do `.env.local` nebo jiného ignorovaného env souboru.

## Kontroly a build

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

`npm test` spouští regresní testy (`tests/`): ceny, lokality, výuka, loader projektů, merch a obsahová pravidla (zakázané fráze a designové vzory). Živá kontrola obchodu s merchem: `MERCH_LIVE=1 npm test`.

Po sestavení a spuštění webu (`npm run start`, port 8001) lze ověřit:

```bash
npm run check:site     # sitemap, canonical, JSON-LD, interní odkazy, obrázky, přesměrování, přístupnost
npm run check:layout   # horizontální přetékání, klávesnice a mobilní menu (vyžaduje Playwright)
npm run seo:check      # canonical URL ze sitemap
```

Produkční spuštění sestavené aplikace:

```bash
npm run start
```

## Deployment

Repozitář je propojen s Vercel. Push do pracovní branche vytvoří Preview Deployment; produkční deployment vzniká z hlavní branche podle nastavení projektu ve Vercel.

Citlivé hodnoty se spravují ve Vercel Environment Variables, nikoli v GitHub repozitáři.

## Struktura

- `app/` – routy, metadata a serverové handlery
- `components/` – sdílené komponenty (`Ui/` jsou tabulka a JSON-LD)
- `lib/` – jednotné zdroje dat: `identity.ts` (identita, kontakty), `navigation.ts` (navigace, služby), `pricing.ts`, `services.ts`, `cities-config.ts`, `teaching.ts` (ceny, služby, lokality, výuka), `projects.ts` (loader projektů), `merch.ts`, `seo.ts` (metadata a JSON-LD)
- `projekty/` – Markdown projektů s validovaným frontmatterem; `published: false` = nepublikovaný koncept, `index: false` = bez indexace a mimo sitemap, `listed: false` = mimo výpisy
- `blog/` – Markdown články; soubory začínající podtržítkem slouží jako šablony a nepublikují se
- `docs/` – podklady, například návrhy právní revize
- `tests/`, `scripts/` – regresní testy a kontroly webu
- `public/` – statické obrázky a dokumenty
- `site.config.ts` – URL webu a pomocné funkce pro lokality

## Přidání projektu

Nový soubor `projekty/<slug>.md`. Povinné je `title`, `description` a `category` (`commercial`, `own`, `school`, `open-source`, `experimental`). Volitelně `state` (`ongoing`, `completed`, `discontinued`), `status` (textový popis), `role`, `authorship` (`author` nebo `contributor`), `technologies`, `website`, `previewImage`, `featured`, `order`. Neplatné hodnoty ukončí build s chybou. Uvádějte jen doložitelné údaje.

Volitelné `schemaType` určuje typ JSON-LD (`CreativeWork` jako výchozí, `SoftwareApplication`, `MobileApplication`, `WebApplication`, `VideoGame` nebo `SoftwareSourceCode`). U zveřejněného zdrojového kódu použijte `codeRepository` (HTTPS odkaz) a `programmingLanguages` (seznam skutečných jazyků). Repozitář se zobrazí v detailu projektu. U aplikací lze uvést `applicationCategory`, `operatingSystems` (seznam skutečně podporovaných systémů) a `softwareVersion`; tyto údaje se zobrazí také návštěvníkům. Nezveřejněné nebo neověřené údaje vynechte. `created` a `updated` se propíšou do JSON-LD, pokud obsahují přesné datum. Pouze `updated` se případně použije jako `lastmod` v sitemapě.

Sitemap vzniká automaticky ze statické navigace, publikovaných projektů, lokalit a publikovaných článků. Příznak `index: false` vylučuje stránku ze sitemapy a nastavuje `noindex`; `listed: false` samo o sobě indexaci neurčuje. `npm test` ověřuje generátor a `npm run check:site` srovnává běžící sitemapu se zdrojovými daty a kontroluje typy JSON-LD.

## Přidání článku na blog

Vytvořte nový `.md` soubor přímo ve složce `blog/`. Název souboru může být libovolný; výslednou URL určuje povinné pole `slug`. Kompletní vzor je v `blog/_template.md`.

```md
---
slug: "prvni-blog-prispevek"
title: "První blogový příspěvek"
excerpt: "Perex použitý také jako meta a Open Graph description."
image: "/images/blog/prvni-blog-prispevek.jpg"
imageAlt: "Popis obrázku"
imageCaption: "Popisek fotografie"
imageCredit: "Autor fotografie / Wikimedia Commons"
imageCreditUrl: "https://commons.wikimedia.org/wiki/File:Priklad.jpg"
publishedAt: "2026-09-15T09:30:00+02:00"
updatedAt: ""
newsArticle: false
topics: ["Webový vývoj", "Next.js"]
keywords: ["web", "Next.js"]
draft: false
index: true
---

Obsah článku v Markdownu. Případné citace jsou značky `[^nazev]` u tvrzení, s definicemi zdrojů kdekoliv v Markdownu, např. `[^nazev]: [Název zdroje](https://example.com/)`. Číslované reference se vytvoří automaticky pod článkem, ve pořadí prvního použití. Opakované odkazy na stejné zdroje sdílí číslo. Není potřeba ručně psát nadpis „Zdroje“ ani seznam odkazů.
```

Nepovinné `newsArticle: true` doplní ke strukturovaným datům `BlogPosting` také `NewsArticle` u skutečně zpravodajských textů. U běžných blogových komentářů zůstává výchozí `BlogPosting`. Samotné označení `NewsArticle` nezaručuje zobrazení v Google Zprávách.

Nepovinná pole `imageCaption`, `imageCredit` a `imageCreditUrl` popisují titulní fotografii a zobrazí se automaticky přímo pod ní (nikoli mezi referencemi). `imageCreditUrl` musí být úplná http(s) adresa. Autor článku je vždy Petr Vurm a určuje se v metadatech webu; není třeba přidávat podpis na konec článku.

Obrázek může být cesta k souboru v `public/` (např. `/images/blog/obrazek.jpg`) nebo úplná `https://` URL. Pro přesné datum a čas publikace použijte ISO 8601 s časovým pásmem, např. `2026-11-10T07:30:00+01:00` (zimní čas) nebo `2026-07-10T07:30:00+02:00` (letní čas). Datum musí odpovídat skutečnému prvnímu zveřejnění článku; čas zveřejnění předem neodhadujte. Starší články s pouhým `YYYY-MM-DD` zůstávají podporované. Detail článku zobrazí čas, pokud je dostupný; perex výpisu zůstává u dne. Prázdné `updatedAt` se nezobrazuje. `updatedAt` doplňujte pouze při podstatné úpravě obsahu. `draft: true` článek z webu úplně skryje, zatímco `index: false` jej ponechá dostupný, ale vynechá jej ze sitemap a zakáže indexaci.

## Rozložení a navigace článků

Nadpisy druhé a třetí úrovně (`##` a `###`) v obsahu Markdownu automaticky vytvářejí navigaci v levém sloupci. Na desktopu tvoří navigace a článek poměr **30 / 70 %**, na menších obrazovkách je navigace sbalená nad článkem. Kotvy obsahu a nadpisů generuje společná funkce, takže fungují i při opakovaném názvu nadpisu.

Pokud článek žádné takové nadpisy nemá, navigace se nevykreslí a článek je vycentrovaný na **60 %** dostupné šířky (20 / 60 / 20). Na mobilu zůstává obsah přes celou šířku s odsazením.

Sdílecí dialog v blogu používá značkové SVG ikony z Font Awesome Free 6.7.2 (CC BY 4.0, © Fonticons, Inc.; https://fontawesome.com/license/free), zbytek rozhraní používá ikony Lucide. Žádná emoji.

## Bezpečnost

Skutečné API klíče, tokeny a hesla do repozitáře nepatří. Pokud se secret někdy objevil v Git historii, samotné smazání souboru nestačí — klíč je nutné zneplatnit/rotovat u poskytovatele a aktualizovat v deployment prostředí.
