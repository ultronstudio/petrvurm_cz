# Pokyny pro vývoj webu petrvurm.cz

Tento soubor čtou Claude Code, Codex i další nástroje. Platí pro každou změnu v repozitáři.

## Účel webu

Web představuje konkrétního člověka, Petra Vurma: programátora, poskytovatele IT služeb, lektora a autora vlastních projektů. Slouží jako osobní web, profesní prezentace, portfolio a komerční nabídka pro jednotlivce, domácnosti i firmy (včetně B2B subdodávek).

Není to web digitální agentury a nesmí se tak vyvíjet. Obsah pokrývá programování, IT servis a správu IT, kybernetickou bezpečnost, výuku, přednášky a workshopy, dobrovolnické aktivity, projekty, blog a osobní tvorbu (hry, merch). Nepublikovat nedokončená díla ani jejich názvy (web je open source).

## Design

- Zachovat primární barvu `#00B7EF` a stávající tmavý základ (`#111113`, `#0B0C0E`). Nevytvářet nové logo.
- Preferovat čitelná, kompaktní rozložení podle obsahu. Každá stránka může mít vlastní rozložení; nepoužívat jednu šablonu z opakovaných sekcí a karet.
- Nadpis obsahuje jen skutečný název stránky, sekce, projektu nebo tématu. Nad nadpisy nikdy nepřidávat eyebrows, kickery, overlines, štítky, data, kategorie ani stavové odznaky. Datum, kategorii a stav psát pod nadpis nebo do tabulky.
- Odkazy a údaje neoddělovat tečkami (`A · B · C`). Psát je jako samostatné řádky, seznam nebo větu s čárkami. Hlídá `npm test`.
- Nepoužívat: umělé zalamování nadpisů, příliš velké hero sekce, dekorativní gradienty a záře, glassmorphism, vlastní kurzory a loadery, scrollovací animace, bento gridy a karty jako výchozí layout, nadměrně zaoblené karty, dekorativní ikonky (výjimka: značky platforem GitHub, LinkedIn, Facebook a Instagram v patičce, bez textu, s `aria-label`), opakovaná CTA, marketingové statistiky bez dat.
- Hlavní navigace zůstává na desktopu viditelná. Žádné celoplošné animované menu.
- Odkazy na profily (GitHub, LinkedIn, Facebook, Instagram) jsou jen v patičce, na stránkách se neopakují.
- E-mail a telefon se na stránkách neopakují (jsou v patičce a na stránce Kontakt). Výjimka: stránka Kontakt a funkční formuláře typu kalkulačka.
- Všechny odkazy vedoucí mimo web, včetně `/m` (přesměrování na obchod s merchem), se otevírají v nové záložce (`target="_blank"` s `rel="noopener noreferrer"`). Hlídá `npm run check:site`.
- Delší seznamy (např. projekty) dělit filtrem nebo záložkami, ne jedním dlouhým výpisem. Panel záložky nemá vlastní nadpis opakující název záložky; projekty jsou v něm jednoduché karty.
- Název projektu SOVA se píše velkými písmeny.
- Preferovat odstavce, seznamy, tabulky, běžné textové odkazy, skutečné fotografie a screenshoty aplikací. Žádné generované dekorativní obrázky.
- Animace a interaktivita jen tam, kde mají funkční přínos.
- Pokud je nějaký generický vzor zbytečný, odstranit ho a nenahrazovat jiným dekorativním vzorem.

## Texty

Psát přirozenou, věcnou češtinu. Nepoužívat marketingové fráze, umělé kontrasty, řečnické otázky, marketingové trojice ani přehnaná tvrzení. Neopakovat stejnou informaci na více místech jedné stránky.

Zakázané výrazy (hlídá je `npm test`, soubor `tests/content.test.mjs`):

- software na míru, moderní digitální řešení, komplexní řešení, komplexní IT služby
- váš spolehlivý IT partner, technologie, které dávají smysl, od nápadu k realizaci
- bez kompromisů, posuňte své podnikání, weby, které prodávají, férové ceny
- proč právě já, pojďme tvořit společně, více než jen, důkazy místo slibů

Neútočit na konkurenci. Výrazy „AI slop“ a „vibe coding“ patří jen do relevantních blogových článků, ne do komerčních stránek.

Místo vágních tvrzení uvádět konkrétní činnosti, technologie, zkušenosti, ceny a pracovní podmínky.

## Pravdivost obsahu

- Nevymýšlet reference, klienty, kvalifikace, certifikace, statistiky, výsledky, ceny, termíny ani funkce.
- Nepoužívat označení certifikovaný bezpečnostní auditor, pentester ani specialista na digitální forenziku.
- Nenabízet opravy elektroniky na úrovni součástek, obnovu dat z fyzicky poškozených médií ani jiné nedoložené služby. Nevytvářet dojem nepřetržité pohotovosti ani kamenné provozovny.
- Rozlišovat komerční, vlastní, školní, open-source, experimentální a ukončené projekty a stav: dokončeno, probíhá, plánováno, ukončeno.
- Plánované přednášky nevydávat za uskutečněné. Žádný vymyšlený archiv vystoupení.
- U projektů popsat skutečný podíl autora. Nezveřejňovat důvěrné informace klientů ani neveřejnou infrastrukturu.
- Klientské reference a neveřejné projekty publikovat jen po schválení. Do té doby mít `published: false` (viz `projekty/`).
- Neověřenou cenu uvádět jako „podle rozsahu“. Potvrzené ceny jsou jen v `lib/pricing.ts` a `lib/services.ts`/`lib/teaching.ts`.
- Strukturovaná data odpovídají jen tomu, co je na stránce viditelné.
- Profesní identita musí zůstat shodná s LinkedIn a veřejným životopisem.

## Architektura

- Zachovat Next.js (App Router), TypeScript, Tailwind CSS a Markdown. Žádná databáze, administrace ani headless CMS bez skutečného důvodu.
- Minimalizovat závislosti a klientský JavaScript. Stránky jsou standardně serverové komponenty.
- Jednotné zdroje dat (nepsat údaje ručně na více míst):
  - `lib/identity.ts` – jméno, kontakty, IČ, profily, typy poptávek
  - `lib/navigation.ts` – navigace, patička, sitemap, služby
  - `lib/pricing.ts`, `lib/services.ts`, `lib/cities-config.ts`, `lib/teaching.ts` – ceny, služby, lokality, výuka
  - `lib/projects.ts` + `projekty/*.md` – projekty (homepage, výpis, sitemap, llms.txt)
  - `lib/merch.ts` – krátké odkazy na merch
  - `lib/seo.ts` – metadata (`pageMetadata`) a JSON-LD (`pageGraph`)
- Zachovat existující URL nebo přidat přesměrování v `next.config.mjs`. Nevytvářet prázdné stránky ani hromadně generované lokální landing pages.
- Zachovat kalkulačku doučování a blog.
- Soubory v `lib/`, které načítají testy (`identity`, `navigation`, `pricing`, `teaching`, `cities-config`, `merch`), nesmí importovat jiné lokální moduly.
- `robots.ts` nesmí blokovat `/_next/`.

## Kontroly před sloučením

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Dále ověřit: interní odkazy, přesměrování, cesty k obrázkům, sitemap, canonical URL, strukturovaná data, mobilní i desktopové rozložení, ovládání klávesnicí, horizontální přetékání (`npm run check:site` proti běžícímu serveru). Obsah musí být doložitelný.

Právní dokumenty (`app/obchodni-podminky`, `app/gdpr`) neměnit bez schválení vlastníka. Návrhy změn patří do `docs/pravni-revize.md`.
