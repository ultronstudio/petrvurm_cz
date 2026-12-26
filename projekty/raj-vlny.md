---
title: "Ráj vlny"
description: "Technická správa a rozvoj existujícího e-shopu s přízí."
category: commercial
state: ongoing
status: "Průběžná údržba"
featured: true
order: 1
previewImage: "/images/projekty/raj-vlny.webp"
technologies:
  - PHP
  - Comgate
  - MySQL / MariaDB
  - GitHub Actions
  - Sentry
website: "https://www.rajvlny.cz/"
role: "Technická správa a vývoj"
authorship: contributor
---

Ráj vlny je e-shop s přízí, který běží na vlastní aplikaci v PHP. Převzal jsem technickou správu již fungujícího systému a věnuji se jeho údržbě, opravám a vývoji nových funkcí. Původní grafický návrh ani původní uživatelské rozhraní jsem nevytvářel.

## Platební brána

Do stávajícího objednávkového procesu jsem napojil platební bránu Comgate. Zákazník se z potvrzovacího e-mailu dostane na stav své platby.

## Rozvoj a údržba aplikace

- Opravy chyb a úpravy objednávkového procesu, košíku a administrace.
- Integrace externích služeb, dodavatelských dat a produktových feedů.
- Úpravy databáze a vývoj nových funkcí ve stávajícím PHP systému.
- Průběžné odstraňování bezpečnostních nedostatků a posilování ochrany aplikace.

## Testování, nasazování a monitoring

Pro e-shop udržuji automatizované regresní testy a nasazování prostřednictvím GitHub Actions. Změny lze před nasazením ověřovat v odděleném testovacím prostředí. Pro sledování provozních chyb a diagnostiku využívám Sentry s omezením odesílaných údajů.
