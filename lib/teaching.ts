// Nabídka výuky, přednášek a workshopů. Žádné lokální importy (načítají ho i testy).

export interface TeachingTopic {
  id: string;
  name: string;
  description: string;
  /** Cena za 60 minut. null = cena zatím není potvrzena a upřesňuje se po domluvě. */
  price: number | null;
  details: string[];
}

export type GroupFormat = 'prednaska' | 'workshop';

export interface GroupTopic {
  id: string;
  name: string;
  format: GroupFormat;
  description: string;
  audience: string;
  /** Délka akce. Přednášky přibližně 45–60 minut, u workshopů záleží na zadání. */
  duration: string;
}

export const TEACHING_TOPICS: TeachingTopic[] = [
  {
    id: 'web-basics',
    name: 'HTML, CSS a JavaScript',
    description: 'Základy tvorby webu, stránky přizpůsobené mobilům, práce s DOM a procvičování na vlastním zadání.',
    price: 650,
    details: ['začátečníci', 'školní látka', 'vlastní menší web'],
  },
  {
    id: 'csharp',
    name: 'C# a základy programování',
    description: 'Proměnné, podmínky, cykly, metody, OOP, ošetření chyb a rozbor školních i vlastních úloh.',
    price: 700,
    details: ['základy algoritmizace', 'OOP', 'debugging'],
  },
  {
    id: 'python',
    name: 'Python',
    description: 'Základy jazyka, práce s daty a soubory, rozbor školních i vlastních úloh.',
    price: null,
    details: ['základy programování', 'školní látka', 'vlastní skripty'],
  },
  {
    id: 'git-databases',
    name: 'Git, GitHub a databáze',
    description: 'Verzování, repozitáře a větve v praxi, k tomu základy SQL a návrhu relační databáze.',
    price: 700,
    details: ['Git a GitHub', 'SQL', 'návrh databáze'],
  },
  {
    id: 'laravel',
    name: 'PHP, Laravel a webové aplikace',
    description: 'Serverová část aplikace, routy, formuláře, databáze, přihlašování a cesta od jednoduché aplikace k použitelnému projektu.',
    price: 800,
    details: ['PHP', 'Laravel', 'backend a databáze'],
  },
  {
    id: 'modern-web-apps',
    name: 'Webové aplikace v Reactu a Next.js',
    description: 'Stavba aplikace, API, React nebo Next.js, serverová část, nasazení a provoz.',
    price: 800,
    details: ['React / Next.js', 'API', 'nasazení'],
  },
  {
    id: 'project-mentoring',
    name: 'Mentoring a debugging vlastního projektu',
    description: 'Společně projdeme kód, najdeme chyby a navrhneme další postup. Cílem je vysvětlit problém, ne jen napsat řešení.',
    price: 800,
    details: ['code review', 'debugging', 'návrh dalšího postupu'],
  },
];

const pricedTopics = TEACHING_TOPICS.filter((topic): topic is TeachingTopic & { price: number } => topic.price !== null);

export const TEACHING_MIN_PRICE = Math.min(...pricedTopics.map((topic) => topic.price));
export const TEACHING_MAX_PRICE = Math.max(...pricedTopics.map((topic) => topic.price));

const LECTURE_DURATION = 'přibližně 45–60 minut';
const WORKSHOP_DURATION = 'podle zadání';

export const GROUP_TOPICS: GroupTopic[] = [
  {
    id: 'internet-offline',
    name: 'Co se děje na internetu, když se nedíváme',
    format: 'prednaska',
    description: 'Jak fungují servery, domény, weby a přenos dat. Srozumitelně a bez technických znalostí.',
    audience: 'široká veřejnost',
    duration: LECTURE_DURATION,
  },
  {
    id: 'website-tracking',
    name: 'Co o nás vědí internetové stránky',
    format: 'prednaska',
    description: 'Cookies, webová analytika, reklama a soukromí na konkrétních ukázkách.',
    audience: 'široká veřejnost',
    duration: LECTURE_DURATION,
  },
  {
    id: 'how-internet-works',
    name: 'Jak funguje internet',
    format: 'prednaska',
    description: 'Co se stane od zadání adresy v prohlížeči po zobrazení stránky: DNS, servery, protokoly a směrování.',
    audience: 'široká veřejnost, žáci a studenti',
    duration: LECTURE_DURATION,
  },
  {
    id: 'safe-internet',
    name: 'Bezpečné používání internetu',
    format: 'prednaska',
    description: 'Podvodné zprávy a telefonáty, falešné stránky, hesla, dvoufázové ověření a základní obrana.',
    audience: 'široká veřejnost včetně seniorů, žáci a studenti',
    duration: LECTURE_DURATION,
  },
  {
    id: 'programming-ai',
    name: 'Programování v době umělé inteligence',
    format: 'prednaska',
    description: 'Co umí a neumí generování zdrojového kódu a kdo odpovídá za výsledný software.',
    audience: 'studenti a zájemci o technologie',
    duration: LECTURE_DURATION,
  },
  {
    id: 'localhost-production',
    name: 'Od localhostu k produkci',
    format: 'prednaska',
    description: 'Co všechno je potřeba, aby se program z mého počítače změnil ve skutečně běžící aplikaci.',
    audience: 'studenti a začínající vývojáři',
    duration: LECTURE_DURATION,
  },
  {
    id: 'git-workshop',
    name: 'Git a GitHub v praxi',
    format: 'workshop',
    description: 'Od prvního commitu přes větve a pull request po týmovou práci v jednom repozitáři.',
    audience: 'školy, kroužky, začínající vývojáři',
    duration: WORKSHOP_DURATION,
  },
  {
    id: 'programming-basics',
    name: 'Základy programování',
    format: 'workshop',
    description: 'Proměnné, podmínky, cykly a funkce na úlohách, které účastníci řeší sami.',
    audience: 'žáci, studenti a začátečníci',
    duration: WORKSHOP_DURATION,
  },
  {
    id: 'web-basics-workshop',
    name: 'Základy tvorby webových stránek',
    format: 'workshop',
    description: 'HTML, CSS a základy JavaScriptu; každý účastník vytvoří jednoduchou stránku.',
    audience: 'žáci, studenti a začátečníci',
    duration: WORKSHOP_DURATION,
  },
];
