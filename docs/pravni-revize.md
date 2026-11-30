# Právní revize: návrhy ke schválení

Tento dokument je podklad pro rozhodnutí vlastníka webu, nikoli právní posudek. Texty `app/obchodni-podminky/page.tsx` a `app/gdpr/page.tsx` jsem neměnil. Žádné reklamační lhůty, storno poplatky ani omezení odpovědnosti jsem nevymýšlel; před doplněním je vhodná konzultace s právníkem.

## Obchodní podmínky

Současný text je zaměřen na „vývoj webových aplikací, programování a IT poradenství“. Nová nabídka je širší a tyto části jí přestávají odpovídat:

| Část | Problém | Co je potřeba rozhodnout |
| --- | --- | --- |
| 1. Základní ustanovení | Neuvádí IT servis, správu IT, bezpečnostní práce, výuku, přednášky ani workshopy. | Rozšířit předmět podmínek, nebo vytvořit samostatné podmínky pro služby spotřebitelům. |
| 2. Předmět smlouvy | Mluví jen o dodání softwaru a „IT řešení“. | Doplnit servisní zásahy, správu, výuku a akce pro skupiny. |
| 3. Ceny a platby | Obsahuje jen sazbu 800 Kč/h. Chybí oddělení práce, dojezdu a hardwaru, platba za výuku a akce. | Schválit způsob účtování dojezdu a hardwaru a cenu Pythonu (zatím „po domluvě“). |
| 5. Autorská práva | Formulace o „poskytnutí nebo převodu“ práv po zaplacení je nejednoznačná. | Právně odlišit licenci od převodu práv. |
| 6. Odpovědnost | Obecné vyloučení odpovědnosti neřeší servisní zásahy (ztráta dat, zásah do zařízení) ani bezpečnostní testování. | Rozhodnout, zda a jak odpovědnost omezit. Závazné znění nechat připravit právníkem. |
| 7. Reklamace | Jen obecná zmínka. Pro spotřebitele (domácnosti, výuka) platí zákonná pravidla. | Doplnit postup reklamace a informace pro spotřebitele. |
| Chybí | Odstoupení od smlouvy při uzavření na dálku, storno lekcí a akcí, souhlas s bezpečnostním testováním, pravidla pro vzdálený přístup k zařízení, spolupráce bez honoráře u veřejně prospěšných akcí. | Rozhodnout, které z nich zavést. |

## Zásady ochrany osobních údajů

| Část | Problém |
| --- | --- |
| 2. Jaké údaje zpracovávám | Zmiňuje „cookies, analytické údaje“, ale web aktuálně nepoužívá analytické nástroje ani marketingové cookies (v kódu žádné nejsou). Text neodpovídá skutečnosti. Nutno ověřit, jaká data zpracovává hosting (Vercel) a zda se nepoužívají další služby. |
| 2. Jaké údaje zpracovávám | Chybí údaje ze servisních zásahů (přístup k zařízením, sítím, účtům), údaje ze vzdálené pomoci, údaje žáků a účastníků výuky a akcí (u nezletilých souhlas zákonného zástupce). |
| 3. Účel zpracování | „Marketingová komunikace se souhlasem“: web žádnou nevyužívá. Ověřit, zda je zmínka potřebná. |
| 4. Doba uchování | Neuvádí konkrétní lhůty. Nutno doplnit podle účetních a daňových povinností. |
| 5. Předávání třetím stranám | Neuvádí konkrétní zpracovatele (hosting, e-mail, platební brány u zakázek). |

## Další upozornění

- Kontaktní údaje a IČ jsou ve všech dokumentech shodné (`lib/identity.ts`), adresa sídla je zatím jen v právních textech.
- Datum „Poslední aktualizace“ v dokumentech je 21. 9. 2026; po případné změně aktualizovat.
- Bezpečnostní služby: web uvádí, že testování probíhá jen s předchozím souhlasem vlastníka systému. Pro skutečné zakázky je vhodná písemná dohoda o rozsahu.
