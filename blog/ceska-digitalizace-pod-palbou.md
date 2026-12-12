---
slug: "ceska-digitalizace-pod-palbou"
title: "Česká digitalizace pod palbou: Kybernetické útoky nejsou omluvou pro systémové selhávání státu"
excerpt: "Série kybernetických incidentů otevírá otázku bezpečnosti, provozní odolnosti a odpovědnosti české veřejné správy. Odborný komentář k systémovým nedostatkům digitalizace i využívání odborných kapacit."
image: "/images/blog/ceska-digitalizace-pod-palbou/drmax-hk-erecept-cover.webp"
imageAlt: "Upozornění ve výloze lékárny Dr.Max v Hradci Králové: kvůli kybernetickému útoku na Ministerstvo vnitra nelze načítat eRecepty přes občanský průkaz."
imageCaption: "Upozornění ve výloze lékárny Dr.Max, S. K. Neumanna, Hradec Králové, 11. prosince 2026."
imageCredit: "Petr Vurm"
imageCreditUrl: ""
publishedAt: "2026-12-11"
updatedAt: "2026-12-12"
newsArticle: false
topics:
  - "Bezpečnost"
  - "Digitalizace veřejné správy"
  - "Informační technologie"
keywords:
  - "kybernetická bezpečnost"
  - "digitalizace veřejné správy"
  - "eGovernment"
  - "Portál občana"
  - "NemesIIS"
  - "kybernetické útoky"
  - "provozní odolnost"
  - "RVIS"
  - "SOVA"
draft: false
index: true
---

*Odborný komentář k informačním technologiím, kybernetické bezpečnosti a fungování veřejné správy.*

Portál občana, Portál veřejné správy, eDoklady, Ministerstvo vnitra, Finanční správa, pražský parkovací systém a technologická společnost Dronetag. To není souhrn kybernetických incidentů za několik let, ale událostí z posledních několika týdnů. Současně Národní úřad pro kybernetickou a informační bezpečnost upozorňuje na aktivně zneužívanou kritickou zranitelnost v technologii ASP.NET a zahraniční bezpečnostní výzkumníci informují o kyberšpionážních aktivitách zasahujících také Českou republiku.

Jako člověk, který se profesionálně věnuje vývoji softwaru, bezpečnosti webových aplikací a z vlastní iniciativy také identifikaci a nahlašování kybernetických hrozeb, považuji současnou situaci za mimořádně znepokojivou. Nikoliv proto, že se Česká republika stala terčem kybernetických útoků, ale především kvůli tomu, jaké následky tyto incidenty mají a jaké nedostatky v provozu veřejných informačních systémů postupně odhalují.

Kybernetické útoky nejsou smůla. Bylo by naopak mimořádným štěstím, kdyby se České republice dlouhodobě vyhýbaly. Stát musí počítat s tím, že jeho infrastruktura je nepřetržitě vystavena pokusům o kompromitaci, automatizovanému vyhledávání zranitelností, sociálnímu inženýrství, organizovanému kyberzločinu i aktivitám zahraničních zpravodajských struktur. Bezpečnost informačních systémů proto nemůže být založena na předpokladu, že se útok nestane. Musí vycházet z předpokladu, že se o něj někdo dříve či později pokusí.

Samotná existence kybernetických útoků není selháním státu. Selháním však může být dlouhodobé přehlížení známých bezpečnostních nedostatků, nedostatečná připravenost na předvídatelná rizika nebo neschopnost zajistit kontinuitu služeb, na kterých jsou občané stále více závislí.

## Tři roky bez aktualizace. Jak je něco takového vůbec možné?

Dne 29. listopadu 2026 oznámila Digitální a informační agentura kybernetický incident týkající se Portálu občana.[^dia] Následovalo odstavení Portálu veřejné správy a aplikace eDoklady. Ředitel agentury Bohdan Urban následně v České televizi uvedl, že při incidentu sehrála roli neaktualizovaná redakční část portálu a lidská chyba při administraci. Dotčená část systému podle jeho vyjádření nebyla aktualizována od roku 2023.[^ct-dia]

Přibližně tři roky.

Z pohledu vývoje a správy webových aplikací je takové zjištění mimořádně závažné. Nejde o opuštěný osobní web, experimentální aplikaci ani studentský projekt, jehož autor se rozhodl ukončit vývoj. Jde o součást infrastruktury, prostřednictvím které občané komunikují se státem a získávají přístup k veřejným službám.

Aktualizace softwarových komponent, sledování bezpečnostních doporučení, evidence používaných závislostí a pravidelné vyhodnocování zranitelností patří mezi základní předpoklady odpovědného provozu veřejně dostupného informačního systému. Nejde o nadstandardní bezpečnostní službu, kterou si organizace pořizuje podle toho, zda jí zrovna zbývají finanční prostředky. Jde o nezbytnou součást životního cyklu softwaru.

Je-li některá komponenta veřejně dostupného státního systému ponechána několik let bez aktualizace, nabízí se otázka, jakým způsobem je vůbec spravována jeho infrastruktura. Existuje centrální evidence softwarových komponent? Probíhá automatizovaná analýza závislostí? Jsou bezpečnostní upozornění systematicky vyhodnocována? Existují stanovené maximální lhůty pro odstranění kritických zranitelností? A především, kdo kontroluje, zda jsou tyto procesy skutečně dodržovány?

Vysvětlení incidentu lidskou chybou nepovažuji za dostatečné. Lidské chyby jsou předvídatelnou součástí provozu každého informačního systému. Právě proto existují automatizované kontroly, auditní záznamy, víceúrovňová schvalování, oddělená oprávnění a princip minimálních privilegií.

Smyslem těchto opatření je mimo jiné zajistit, aby bezpečnost celého systému nebyla závislá na bezchybnosti jednotlivce. Jestliže jediná lidská chyba v kombinaci s dlouhodobě neaktualizovanou komponentou může významně přispět ke kompromitaci veřejně dostupné infrastruktury, je potřeba prověřit nejen jednání konkrétního člověka, ale také fungování kontrolních mechanismů celé organizace.

Lidská chyba může být bezprostřední příčinou incidentu. Neschopnost systému takovou chybu včas identifikovat, omezit její následky nebo jí předcházet je však samostatným problémem, za který již nelze automaticky činit odpovědným pouze jednotlivce.

## Další útoky. Další odstávky. Stále stejné otázky.

Dne 10. prosince upozornil NÚKIB na aktivně zneužívanou zranitelnost NemesIIS, označovanou jako CVE-2026-142748, v technologii ASP.NET provozované nad platformou Microsoft .NET Framework. Zranitelnost s hodnocením CVSS 9,8 může umožnit vzdálené spuštění kódu bez předchozí autentizace útočníka.[^nukib]

Z technického hlediska se nejedná pouze o hrozbu nedostupnosti webové služby. Úspěšné zneužití zranitelnosti umožňující vzdálené spuštění kódu může podle konkrétní konfigurace infrastruktury vést k neoprávněnému přístupu k datům, kompromitaci přístupových údajů, manipulaci s aplikací nebo dalšímu šíření útočníka v rámci napadeného prostředí.

Téhož dne Ministerstvo vnitra oznámilo preventivní odstavení svého Portálu formulářů v reakci na nově zveřejněné závažné bezpečnostní zranitelnosti webových technologií.[^mv] Později informovalo o probíhajícím kybernetickém útoku, v jehož důsledku přistoupilo k odpojení dalších systémů.[^ct-mv]

Opět přestaly fungovat významné služby elektronické veřejné správy. Omezení se dotklo také vyřizování občanských průkazů, cestovních pasů a řidičských průkazů. Ve stejný den čelily kybernetickému útoku rovněž weby Finanční správy.[^tn]

Není veřejně prokázáno, že tyto incidenty mají společného původce nebo že při nich byla využita stejná zranitelnost. Stejně tak nelze bez výsledků forenzního vyšetřování tvrdit, že prosincový útok na Ministerstvo vnitra souvisí právě s NemesIIS. Časová souvislost je důvodem k odbornému prověření, nikoliv důkazem.

Zcela legitimní je však požadovat vysvětlení, proč jednotlivé bezpečnostní incidenty vedou k tak rozsáhlým omezením veřejných služeb a jakým způsobem jsou státní instituce připraveny na mimořádné bezpečnostní aktualizace.

Je potřeba rozlišovat mezi nově objevenou zranitelností, na kterou musí organizace reagovat během velmi krátké doby, a bezpečnostními nedostatky, které zůstávají dlouhodobě neřešené. První situace je nevyhnutelnou součástí reality informačních technologií. Druhá může představovat zcela zbytečné a preventabilní provozní riziko.

Preventivní odstavení infrastruktury může být správným a nezbytným rozhodnutím. Není však řešením dlouhodobé bezpečnosti. Je krizovým opatřením, jehož rozsah a délka by měly být minimalizovány vhodným technickým návrhem infrastruktury, její segmentací a připravenými postupy obnovy.

Jestliže stát digitalizuje služby, jejichž prostřednictvím občané plní své zákonné povinnosti nebo uplatňují svá práva, musí současně zajistit odpovídající úroveň jejich dostupnosti. Nemůže požadovat, aby se občané stále více spoléhali na elektronické systémy, a současně podceňovat jejich provozní odolnost.

### Aktualizace 12. prosince 2026: Stát přiznává nedostatečnou segmentaci vlastní infrastruktury

Další významné zjištění přineslo vyjádření Ministerstva vnitra citované serverem Lupa.cz. Podle něj některé systémy, které byly legislativně převedeny pod Digitální a informační agenturu, nadále využívají síť Ministerstva vnitra. Resort při reakci na incident preventivně odstavil celou svou síť a jako jeden z důvodů rozsáhlých dopadů na občany uvedl historicky nedostatečnou segmentaci. Podle ministerstva přitom samotný útok nesměřoval na základní registry ani agendové informační systémy.[^lupa-cnb-segmentace]

Nejde tedy již pouze o mou odbornou hypotézu týkající se možných architektonických nedostatků. Nedostatečné technologické oddělení jako faktor přispívající k rozsahu odstávky veřejně identifikovalo samotné ministerstvo. Toto vyjádření však samo o sobě neumožňuje rekonstruovat skutečnou topologii sítě ani určit, která konkrétní opatření by v daném incidentu umožnila zachovat provoz jednotlivých služeb.

Za mimořádně problematické považuji, pokud stát dokáže administrativně a legislativně převést odpovědnost za informační systémy na jinou instituci, avšak nedokáže odpovídajícím způsobem vyřešit jejich technologické oddělení a infrastrukturní závislosti. Legislativní změna totiž sama o sobě nezmění síťovou architekturu, nezajistí izolaci jednotlivých systémů ani nezmenší rozsah následků bezpečnostního incidentu. Síťová segmentace, řízení vzájemných závislostí a ověřené postupy izolace musí být součástí takové reorganizace, nikoliv úkolem odloženým na neurčito.

K preventivním bezpečnostním opatřením se mezitím připojila také Česká národní banka, která podle svého vyjádření citovaného serverem Lupa.cz do odvolání omezila přístup ke svému webu a dalším systémům na Českou republiku a Slovensko.[^lupa-cnb-segmentace] Nejde o potvrzení napadení samotné ČNB, ale o preventivní reakci na aktuální bezpečnostní situaci.

Geografické filtrování síťového provozu může být užitečným doplňkovým krizovým opatřením, například omezením části automatizovaného nežádoucího provozu. Nelze jej však považovat za náhradu kvalitní bezpečnostní architektury. Geografická poloha IP adresy sama o sobě nevypovídá o identitě, oprávněních ani důvěryhodnosti jejího uživatele. Současně může takové omezení zasáhnout i legitimní uživatele přistupující ze zahraničí.

Současné události tak stále výrazněji odhalují rozdíl mezi administrativním řízením digitalizace a skutečným technickým řízením informačních systémů. Stát může vytvářet nové instituce, přesouvat kompetence a přijímat další legislativu. Pokud však těmto změnám neodpovídají změny technologické infrastruktury, zůstává výsledkem pouze administrativní reorganizace existujících technických problémů.

**Rozbitý kombajn se nestane funkčním tím, že odpovědnost za jeho jednotlivé součásti rozdělíme mezi několik různých institucí.**

## Od občanských průkazů k parkovacím automatům

Dne 11. prosince informoval server Lupa.cz o odstavení centrální části pražského systému zón placeného stání v důsledku kybernetického útoku. Výpadek znemožnil platby prostřednictvím mobilních aplikací a parkovacích automatů, vyřizování parkovacích oprávnění, jejich správu v klientské zóně i některé úkony na fyzických přepážkách. Podle správce systému nedošlo k úniku dat a řidiči nemají být po dobu výpadku postihováni za neuhrazené parkovné či chybějící oprávnění.

Tento incident je zajímavý především tím, že demonstruje přesah kybernetické bezpečnosti do každodenního fyzického života. Parkovací automat již není nutně samostatným zařízením. Je součástí rozsáhlejšího informačního systému, který může být závislý na centrální infrastruktuře, platebních službách a vzdálené správě.

Jestliže výpadek centrální vrstvy znemožní nejen elektronickou platbu, ale současně také využívání fyzických automatů a osobní vyřizování na přepážkách, je namístě zabývat se architekturou celé služby a její schopností fungovat v omezeném režimu.

Digitalizace má občanům usnadňovat život. Neměla by však vytvářet nové technologické závislosti bez odpovídajících záložních mechanismů. Jestliže digitalizujeme i samotné alternativy k elektronickému vyřízení služby, můžeme vytvořit prostředí, ve kterém jediný infrastrukturní incident vyřadí prakticky všechny dostupné způsoby jejího využití.

Nejde přitom pouze o parkování. Stejná otázka se týká zdravotnictví, školství, dopravy, veřejných registrů, úředních agend a dalších oblastí, ve kterých se digitální infrastruktura postupně stává nepostradatelnou součástí každodenního života.

## Když se dopady útoku promítnou i do lékáren

Dne 11. prosince 2026 se dopady kybernetického incidentu dotkly i mého běžného života, když jsem si potřeboval vyzvednout předepsané léky. Ve výloze lékárny Dr.Max v Hradci Králové, v ulici S. K. Neumanna nedaleko hlavního nádraží, bylo vyvěšeno upozornění, které nemožnost načítat eRecepty prostřednictvím občanského průkazu výslovně spojovalo s kybernetickým útokem na Ministerstvo vnitra.

Z odborného hlediska je tento případ významný právě tím, že ukazuje dopady incidentu za hranicemi přímo dotčené infrastruktury. Upozornění lékárny se netýkalo úplného výpadku systému eRecept, nýbrž omezení jednoho ze způsobů jeho využití. Přesnou technickou příčinu nedostupnosti této integrační vazby nelze z upozornění samotného určit.

Podle dokumentace Státního ústavu pro kontrolu léčiv lze léčiva standardně vyzvednout také pomocí samotného identifikátoru eReceptu, který pacient může obdržet například prostřednictvím SMS.[^erecept] V mém případě byl tento identifikátor k dispozici. Samotné upozornění tedy neznamenalo, že výdej předepsaných léků vůbec není možný.

Právě existence alternativní cesty je příkladem provozní odolnosti: selhání jedné integrační vazby nemusí vyřadit celou službu. Současně však tento případ ukazuje, že výpadek státní digitální infrastruktury může ovlivnit i přístup ke zdravotní péči. Při navrhování veřejných informačních systémů je proto nutné posuzovat nejen jejich vlastní dostupnost, ale také dopady jejich nedostupnosti na další služby a občany, kteří je potřebují.

### Aktualizace 12. prosince 2026: Od omezeného výdeje léčiv k odstavení samotného systému eRecept

Pouhých několik hodin poté, co jsem osobně zdokumentoval omezení načítání elektronických receptů prostřednictvím občanského průkazu, se situace dále zhoršila. Státní ústav pro kontrolu léčiv v pátek 11. prosince ve 22 hodin preventivně odstavil samotný systém eRecept. Mimořádná odstávka trvala do šesté hodiny ranní následujícího dne, tedy celkem osm hodin.[^sukl-odstavka]

Důvodem byly provozní odchylky identifikované při bezpečnostním monitoringu, které vyvolaly podezření na možný kybernetický útok. Zdravotnickým zařízením SÚKL doporučil po dobu nedostupnosti systému využívat listinné lékařské předpisy. Na víkend současně upozornil na možná omezení lékového záznamu, ePoukazu, Informačního systému zdravotnických prostředků a mobilních i webových aplikací eRecept.[^sukl-odstavka]

Ještě v době původní publikace tohoto článku jsem poukazoval na existenci alternativního způsobu vyzvednutí léčiv prostřednictvím identifikátoru elektronického receptu. Během noční odstávky však nebylo možné využít ani standardní elektronický výdej prostřednictvím kódu z SMS. Elektronická alternativa je totiž závislá na dostupnosti centrálního systému, který musel být z bezpečnostních důvodů odstaven.

Samotný postup SÚKL přitom nepovažuji automaticky za pochybení. Včasná detekce podezřelého chování a preventivní odstavení infrastruktury v době jejího nejnižšího využití mohou představovat odpovědný způsob řešení bezpečnostního incidentu. SÚKL ve svém vyjádření nepotvrdil úspěšnou kompromitaci systému ani přímou souvislost s útokem na Ministerstvo vnitra.

Celá situace však znovu ukazuje, jak hluboko pronikla závislost společnosti na digitální infrastruktuře státu. Během několika dní se bezpečnostní incidenty a mimořádné odstávky dotkly vyřizování osobních dokladů, komunikace s veřejnou správou, parkování i dostupnosti elektronické preskripce.

Za zvlášť pozoruhodné považuji, že při nedostupnosti elektronických receptů doporučil SÚKL návrat k obyčejnému papíru. Tedy právě k prostředku, jehož používání se stát prostřednictvím digitalizace dlouhodobě snaží omezovat. Nejde přitom o argument proti digitalizaci, ale o argument pro zachování funkčních alternativ nezávislých na dostupnosti centrální infrastruktury.

**Digitalizace bez dostatečně nezávislých záložních mechanismů není modernizací v plném slova smyslu. Je vytvářením nové infrastrukturní závislosti, jejíž důsledky při selhání nesou především občané.**

## Bezpečnost veřejné infrastruktury nekončí u státních serverů

Do širšího obrazu zapadá také útok na českou technologickou společnost Dronetag, která se zabývá technologiemi pro identifikaci a detekci dronů. Společnost útok zaznamenala 23. listopadu a 10. prosince potvrdila odcizení dat zahrnujících obchodní dokumentaci, údaje o zařízeních a jejich vlastnících, část zdrojových kódů a osobní údaje některých zaměstnanců.[^dronetag]

Útočníci podle vyjádření společnosti získali přístup také k neveřejným materiálům souvisejícím s vojenskými cvičeními a zakázkami bezpečnostních složek státu. Podle dosavadních výsledků vyšetřování byla při útoku využita zranitelnost softwaru třetí strany a následně další slabiny firemní infrastruktury.[^dronetag]

Tento případ upozorňuje na další dlouhodobě významné riziko, kterým je bezpečnost dodavatelského řetězce. Veřejná správa dnes nestaví své informační systémy izolovaně. Spoléhá na externí vývojáře, dodavatele infrastruktury, provozovatele cloudových služeb, komerční software a celou řadu dalších technologických partnerů. Bezpečnost státu se proto do určité míry odvíjí také od bezpečnostní úrovně těchto subjektů.

Nestačí prověřit dodavatele při podpisu smlouvy. Je potřeba průběžně kontrolovat způsob nakládání s daty, správu přístupových oprávnění, aktualizace infrastruktury, zabezpečení vývojového procesu i schopnost reagovat na incidenty. Bezpečnost dodavatelského řetězce musí být kontinuálním procesem, nikoliv jednorázovou administrativní formalitou.

Za pozornost stojí také způsob, jakým Dronetag o incidentu informoval. Společnost popsala dosud zjištěný způsob kompromitace, kategorie dotčených dat i konkrétní kroky vedoucí k obnově infrastruktury, včetně vybudování nového cloudového prostředí a výměny kompromitovaných přístupových údajů a bezpečnostních klíčů.[^dronetag] Taková komunikace samozřejmě neodstraňuje odpovědnost za původní incident, poskytuje však veřejnosti a dotčeným subjektům podstatně konkrétnější informace o jeho řešení.

Do širšího bezpečnostního kontextu zapadá rovněž výzkum společnosti Check Point Research týkající se CopperDragon a mezinárodních kyberšpionážních aktivit s vazbami na Čínu, které zasáhly také české prostředí. Výzkum poukazuje mimo jiné na kompromitaci legitimních internetových stránek a využívání sociálního inženýrství prostřednictvím falešných bezpečnostních upozornění.[^copperdragon]

Přímá souvislost s uvedenými incidenty zatím nebyla veřejně doložena. Jde však o další připomínku toho, v jakém bezpečnostním prostředí se Česká republika nachází a na jaké hrozby musí být její veřejná infrastruktura připravena.

## Co dokáže jednotlivec a co bychom měli očekávat od státu?

V průběhu posledního měsíce jsem se z vlastní iniciativy intenzivně věnoval identifikaci a nahlašování podvodných internetových stránek, phishingových kampaní a dalších potenciálních bezpečnostních hrozeb. Některé případy se týkaly zneužívání identity českých bank a veřejných institucí, přičemž škodlivá infrastruktura se nacházela mimo území České republiky.

V několika případech proto moje činnost přesáhla hranice České republiky a zahrnovala přímou komunikaci se zahraničními poskytovateli infrastruktury a bezpečnostními týmy, mimo jiné s italským CERT-AGID, brazilským CERT.br a poskytovatelem Aruba.it. V návaznosti na řešení některých případů jsem obdržel potvrzení o znepřístupnění nebo blokaci škodlivých stránek. Nešlo tedy pouze o teoretické upozorňování na existenci kybernetických hrozeb, ale o konkrétní bezpečnostní podněty s praktickými výsledky.

Současně vyvíjím vlastní projekt SOVA (Semantic Offline Verification Architecture), jehož cílem je vytvoření vícejazyčné technologie pro lokální identifikaci rizikových zpráv, phishingu, podvodů a sociálního inženýrství.[^sova] Pracuji na klasifikačních modelech, jejich datových sadách, optimalizaci, testování a vyhodnocování přesnosti. Jedním z hlavních principů projektu je možnost detekovat potenciální hrozby přímo na zařízení uživatele bez nutnosti odesílat obsah jeho komunikace na externí server.

SOVA není náhradou za zabezpečení státní infrastruktury. Jde o samostatný výzkumný a vývojový projekt zaměřený na prevenci jiné, avšak významné kategorie kybernetických hrozeb. Jeho smyslem je přispět k ochraně jednotlivců před podvody, manipulací a sociálním inženýrstvím, které mohou vést nejen k finančním škodám, ale také ke kompromitaci přístupových údajů a následným bezpečnostním incidentům.

Tuto činnost vykonávám z vlastní iniciativy, ve vlastním čase, s využitím vlastního technického vybavení a bez finanční odměny za nahlašování incidentů. Nedělám ji proto, že by mi ji někdo uložil nebo že bych za ni pobíral prostředky z veřejného rozpočtu. Dělám ji proto, že mě problematika kybernetické bezpečnosti zajímá a že považuji za smysluplné využívat vlastní technické znalosti k prevenci skutečných škod.

Nemám k dispozici státní rozpočet, vlastní bezpečnostní oddělení, rozsáhlý tým specialistů ani institucionální zázemí srovnatelné s veřejnou správou. Přesto jsem schopen identifikovat konkrétní hrozby, komunikovat se zahraničními bezpečnostními týmy, předávat jim relevantní informace a souběžně vyvíjet vlastní preventivní technologii.

Neuvádím to proto, abych zpochybňoval práci profesionálních bezpečnostních týmů nebo tvrdil, že činnost jednotlivce může nahradit práci národních bezpečnostních institucí. Jejich odpovědnost, rozsah činnosti a technická náročnost řešených problémů jsou nesrovnatelně větší.

Právě proto však od státu očekávám odpovídající úroveň profesionality, systematické prevence a proaktivního přístupu. Jestliže se jednotlivec dokáže ve svém volném čase věnovat praktickému řešení bezpečnostních problémů, považuji za naprosto legitimní očekávat, že organizace odpovědné za veřejnou infrastrukturu budou disponovat funkčními procesy alespoň pro základní bezpečnostní údržbu vlastních informačních systémů.

Od státu neočekávám nemožné. Žádný informační systém nelze zabezpečit absolutně. Očekávám však, že stát nebude zbytečně poskytovat útočníkům příležitosti prostřednictvím nedostatků, kterým bylo možné odpovědnou správou předcházet.

## Stát postrádá IT odborníky. Dokáže ale vůbec využít ty, kteří sami nabízejí spolupráci?

Nejvyšší kontrolní úřad dlouhodobě upozorňuje na nedostatečné personální kapacity v oblasti informačních technologií ve veřejné správě.[^nku] Nedostatek kvalifikovaných pracovníků je jedním z faktorů, které mohou negativně ovlivňovat kvalitu řízení technologických projektů, schopnost kontrolovat externí dodavatele i dlouhodobou udržitelnost informačních systémů.

V této souvislosti považuji za vhodné uvést vlastní zkušenost s přístupem českých státních institucí k lidem, kteří sami projevují zájem o odbornou spolupráci.

Dne 9. listopadu 2026 jsem z vlastní iniciativy kontaktoval sekretariát Rady vlády pro informační společnost (RVIS) se zájmem o odbornou spolupráci. Jedná se o poradní, iniciační a koordinační orgán vlády, jehož působnost zahrnuje digitalizaci a informační společnost.[^rvis] Dne 2. prosince jsem svou žádost připomenul. Ke dni publikace tohoto článku, tedy 11. prosince 2026, jsem ani po 32 dnech od prvního oslovení neobdržel žádnou odpověď.

Neočekávám, že stát automaticky přijme každého, kdo projeví zájem o spolupráci. Stejně tak si nenárokuji žádnou konkrétní funkci nebo postavení. Očekávám však alespoň základní úroveň profesionální komunikace a schopnost posoudit nabídku člověka, který je ochoten přispět svými technickými znalostmi a praktickými zkušenostmi.

Považuji za značně rozporuplné, pokud stát na jedné straně čelí dlouhodobému nedostatku IT odborníků a na straně druhé není schopen ani reagovat na nabídku odborné spolupráce. Zatímco ve svém volném čase a bez finanční odměny komunikuji se zahraničními bezpečnostními týmy, přispívám k nahlašování a odstraňování phishingové infrastruktury a vyvíjím vlastní technologii pro prevenci internetových podvodů, od poradního a koordinačního orgánu české vlády jsem neobdržel ani základní vyjádření.

Za zvlášť absurdní považuji skutečnost, že se stát nemusí v tomto konkrétním případě zabývat ani aktivním vyhledáváním zájemce o odbornou spolupráci. Tento zájemce se mu přihlásil sám. A když nedostal odpověď, připomenul se.

Moje individuální zkušenost samozřejmě sama o sobě nedokazuje plošné selhání státní správy ani neumožňuje posoudit, jak jsou vyřizovány ostatní obdobné žádosti. Vyvolává však otázku, zda problém skutečně spočívá pouze v nedostatku odborníků, nebo také v neschopnosti některých veřejných institucí dostupný odborný potenciál identifikovat, oslovit a efektivně využít.

Nedostatek odborníků totiž nelze dlouhodobě používat jako vysvětlení nedostatků veřejné digitalizace, pokud instituce současně nedokážou vytvářet funkční podmínky pro zapojení lidí, kteří o odbornou spolupráci sami projevují zájem.

## Padesát miliard korun a osmnáct procent. Systémový problém celé české veřejné digitalizace

Nejvyšší kontrolní úřad dne 15. ledna 2026 publikoval druhou souhrnnou zprávu o digitalizaci veřejné správy. Česká republika podle ní investovala v období let 2020 až 2024 do projektů rozvoje digitalizace více než 50 miliard korun. Přesto bylo na konci ledna 2025 plně dostupných online pouze přibližně 18 procent služeb.[^nku]

NKÚ upozornil mimo jiné na nedostatečnou úroveň projektového řízení, personální nedostatky v oblasti IT, neúplnost dat, komplikované informační toky a nedostatečně vymezenou odpovědnost za řízení digitalizace a vynaložené prostředky. Jde přitom o nedostatky, které mají přímý význam také pro dlouhodobou udržitelnost a bezpečnost informačních systémů.

Nejde tedy pouze o subjektivní nespokojenost jednotlivce s fungováním veřejné správy. Existence dlouhodobých organizačních a technologických problémů je doložena také výsledky kontrol nezávislé státní instituce.

Podle mého názoru je problém české veřejné digitalizace mnohem širší než nedostatečná kybernetická bezpečnost jednotlivých institucí. Týká se samotného způsobu, jakým jsou veřejné informační systémy navrhovány, pořizovány, financovány, provozovány a následně udržovány.

Digitalizace není pouhé převedení papírového formuláře do elektronické podoby. Není to vytvoření mobilní aplikace, moderního uživatelského rozhraní nebo spuštění dalšího portálu. Skutečná digitalizace představuje komplexní transformaci procesů, datových struktur, odpovědností a technologické infrastruktury.

Pokud vzniká nový informační systém bez dlouhodobého plánu jeho údržby, bez jasně definovaných bezpečnostních požadavků, bez dostatečně kvalifikovaného personálu a bez ověřené schopnosti obnovy po incidentu, nevzniká spolehlivá digitální služba. Vzniká další technologická závislost, jejíž skutečné náklady se mohou projevit až v okamžiku selhání.

Za problematické považuji také hodnocení úspěšnosti digitalizace především prostřednictvím počtu dokončených projektů, spuštěných aplikací nebo vyčerpaných finančních prostředků. Takové ukazatele mohou vypovídat o administrativním průběhu projektu, ale samy o sobě neříkají téměř nic o jeho dlouhodobé bezpečnosti, kvalitě architektury, provozní odolnosti ani skutečné hodnotě pro občany.

Informační systém není dokončený okamžikem jeho nasazení do produkčního prostředí. V tomto okamžiku naopak začíná další, zpravidla mnohaletá fáze jeho životního cyklu, která zahrnuje údržbu, bezpečnostní aktualizace, monitoring, optimalizaci, řešení incidentů a průběžné přizpůsobování měnícím se požadavkům.

Tento problém se netýká pouze ministerstev. Stejné principy by měly platit pro kraje, obce, školy, nemocnice, dopravní infrastrukturu i další organizace poskytující veřejné služby. Rozsah bezpečnostních opatření se samozřejmě musí odvíjet od významu konkrétního systému, citlivosti zpracovávaných dat a možných následků jeho kompromitace. Samotná odpovědnost za bezpečný provoz však musí existovat všude.

## Bezpečnost musí být součástí architektury, nikoliv dodatečnou reakcí

Moderní vývoj softwaru nabízí řadu postupů, jejichž účelem je minimalizovat riziko vzniku bezpečnostních incidentů. Principy Security by Design a Secure by Default, automatizované kontroly zdrojového kódu a softwarových závislostí, evidence komponent prostřednictvím SBOM, pravidelné penetrační testování, segmentace sítí, vícefaktorová autentizace, centralizovaný monitoring nebo řízení privilegovaných přístupů nejsou experimentálními technologiemi. Jde o zavedené přístupy k bezpečnosti informačních systémů.

Statická a dynamická analýza aplikací, označované jako SAST a DAST, společně s analýzou softwarových závislostí neboli SCA mohou být integrovány přímo do automatizovaných vývojových a nasazovacích procesů. Organizace tak může identifikovat řadu bezpečnostních nedostatků ještě před nasazením aplikace do produkčního prostředí a zároveň průběžně reagovat na zranitelnosti objevené v již používaných komponentách.

Žádné z těchto opatření samozřejmě neposkytuje absolutní ochranu. Jejich kombinace však umožňuje snižovat množství příležitostí, které útočník může využít, a zvyšovat pravděpodobnost včasné detekce bezpečnostního problému.

Stejně důležitá je schopnost omezit rozsah dopadů případného incidentu. V bezpečnostní architektuře se tento rozsah označuje jako *blast radius*. Pokud dojde ke kompromitaci jedné komponenty, cílem dobře navržené infrastruktury je zabránit tomu, aby útočník získal přístup k dalším systémům a aby incident zbytečně vyřadil nesouvisející služby.

Centralizace informačních systémů může přinášet ekonomické i provozní výhody. Současně však může vytvářet společné body selhání. Samotná existence redundantních serverů navíc nezajišťuje skutečnou odolnost, pokud všechny instance sdílejí stejnou zranitelnou komponentu, stejná privilegovaná oprávnění nebo společnou infrastrukturní závislost.

Stát by měl být schopen izolovat dotčené komponenty, obnovit provoz z důvěryhodných záloh a tam, kde je to technicky možné, zachovat alespoň omezenou funkčnost ostatních služeb. Součástí provozních požadavků by proto měly být měřitelné cíle obnovy, označované jako RTO a RPO, pravidelně ověřované záložní scénáře a praktická bezpečnostní cvičení.

Nestačí mít dokumentaci popisující krizový postup. Je potřeba vědět, zda tento postup skutečně funguje.

Stejně tak nestačí vykazovat úspěšně dokončené projekty digitalizace. Je potřeba průběžně měřit jejich dostupnost, bezpečnost, udržovatelnost, rychlost odstraňování zranitelností a reálnou schopnost plnit účel, pro který byly vytvořeny.

Pokud stát nedokáže tyto vlastnosti systematicky vyhodnocovat, nemůže ani spolehlivě určit, zda prostředky vynakládané na digitalizaci skutečně vedou ke vzniku kvalitní a bezpečné veřejné infrastruktury.

## Odpovědnost nelze digitalizovat a následně odložit

Po každém závažném incidentu bych očekával zveřejnění přiměřeně podrobné analýzy jeho příčin, rozsahu dopadů a přijatých nápravných opatření. Samozřejmě při respektování skutečností, jejichž zveřejnění by mohlo ohrozit bezpečnost infrastruktury nebo probíhající vyšetřování.

Veřejnost by měla mít možnost dozvědět se, zda byla kompromitace důsledkem dosud neznámé zranitelnosti, dlouhodobě zanedbaných aktualizací, nesprávně nastavených oprávnění, nedostatků dodavatele nebo jiných faktorů. Mezi těmito situacemi existují zásadní rozdíly a nelze je všechny schovávat za obecné konstatování, že došlo ke kybernetickému útoku.

Úspěšný útok využívající dosud neznámou zranitelnost může nastat i v prostředí kvalitně zabezpečené infrastruktury. Incident, ke kterému přispěla několik let neaktualizovaná komponenta, však vyvolává zcela odlišné otázky týkající se prevence, kontroly a odpovědnosti.

Stát by neměl pouze informovat, že určitý systém byl obnoven a občané jej mohou opět využívat. Měl by být schopen doložit, že byly identifikovány příčiny incidentu, přijata odpovídající nápravná opatření a prověřeno, zda se obdobné nedostatky nevyskytují také v dalších systémech.

Obnovení provozu totiž ještě neznamená odstranění systémové příčiny problému.

Nejde mi o plošné zpochybňování práce všech odborníků ve státní správě. Řada z nich bezpochyby vykonává mimořádně náročnou práci a musí se potýkat s omezeními, která sami nemohou ovlivnit. Právě proto považuji za nezbytné kritizovat systémové nastavení, nikoliv automaticky jednotlivé zaměstnance.

Pokud organizace nedokáže odborníkům zajistit potřebné kompetence, prostředky, personální kapacity a možnost prosazovat bezpečnostní opatření, samotná přítomnost kvalifikovaných lidí její problémy nevyřeší. Stejně tak je nevyřeší další strategie nebo metodika, pokud jejich požadavky zůstanou pouze na papíře.

Odpovědnost za veřejné informační systémy musí být konkrétní, měřitelná a skutečně vymahatelná. Neměla by se ztrácet mezi jednotlivými institucemi, externími dodavateli, koordinačními orgány a administrativními strukturami natolik, že po každém dalším incidentu již nikdo nedokáže jednoznačně vysvětlit, kdo měl danému problému předcházet.

## Závěr: Rozbitý kombajn, který odmítá vlastní opravu

Americký spisovatel Ken Kesey ve svém románu *Vyhoďme ho z kola ven* pracuje s metaforou Kombajnu – rozsáhlého, odosobněného mechanismu, který jednotlivce podřizuje fungování systému. Při pohledu na současný stav české veřejné digitalizace se mi nabízí podobná, byť poněkud odlišná metafora.

Český stát mi v tomto ohledu připomíná rozbitý kombajn. Obrovský, nákladný a administrativně komplikovaný stroj, jehož jednotlivé součásti přestávají správně fungovat, zatímco jeho obsluha opakovaně upozorňuje na nedostatek mechaniků. Do jeho provozu proudí další miliardy korun, vznikají nové strategie, koncepce, pracovní skupiny a koordinační mechanismy. Přesto se některé jeho základní součásti rozpadají přímo za provozu.

Když se však objeví člověk, který je ochoten přiložit ruku k dílu, nabídnout své odborné znalosti a pomoci s opravou tohoto stroje, aniž by za samotnou iniciativu požadoval finanční odměnu, nastává paradox. Kombajn se k němu otočí zády a státní aparát se promění v cosi kafkovského – v mechanismus, který nedokáže poskytnout ani obyčejnou odpověď. Instituce deklarují nedostatek odborníků, ale přinejmenším v mém případě nedokázaly během více než jednoho měsíce reagovat ani na opakovanou nabídku odborné spolupráce.

Kombajn se porouchal. Jeho obsluha tvrdí, že nemá dostatek lidí na opravu. Když se však někdo nabídne, stroj začne dělat mrtvého brouka. Kafkovského brouka uvězněného ve vlastním administrativním světě, ve kterém se odpovědnost rozpouští mezi jednotlivými součástmi mechanismu a samotná existence mechanismu postupně získává přednost před účelem, pro který byl vytvořen.

Za těchto okolností si kladu otázku, zda skutečným problémem českého státu není vedle nedostatku odborníků také jeho vlastní institucionální neschopnost využívat dostupný odborný potenciál. Zda administrativní struktury, které mají digitalizaci koordinovat a podporovat, nepředstavují v některých případech samy překážku jejího efektivního rozvoje.

Jako občan, daňový poplatník a vývojář odmítám považovat veřejnou správu za instituci, jejíž nedostatky mají být automaticky omlouvány její velikostí, složitostí nebo nedostatkem personálu. Právě její velikost, rozsah pravomocí, množství spravovaných prostředků a význam poskytovaných služeb jsou důvodem, proč na ni kladu vyšší nároky, nikoliv nižší.

Nezpochybňuji pouze zabezpečení několika informačních systémů. Zpochybňuji způsob, jakým český stát přistupuje k digitalizaci jako celku, jakým nakládá s odbornými kapacitami, jakým vyhodnocuje vlastní nedostatky a jakým přebírá odpovědnost za následky svých rozhodnutí. Zpochybňuji představu, že vytvoření další strategie, instituce nebo informačního systému automaticky představuje skutečný pokrok.

V širším smyslu si kladu také otázku, zda je současné institucionální fungování českého státu dostatečně uzpůsobeno technologické realitě jednadvacátého století. Zda je vůbec schopen reagovat na rychlost technologického vývoje, využívat odborné znalosti dostupné mimo vlastní administrativní struktury a provádět změny dříve, než se jejich neprovedení projeví závažným incidentem.

Kybernetické útoky posledních týdnů nejsou samy o sobě důkazem nefunkčnosti celého státu. Jsou však příležitostí položit si nepříjemné otázky o jeho schopnosti předcházet předvídatelným rizikům, poučit se z vlastních chyb a zajistit kontinuitu veřejných služeb.

Stát nemůže po občanech požadovat důvěru ve svou digitální infrastrukturu, pokud není schopen přesvědčivě prokazovat, že si tuto důvěru zaslouží. Nemůže požadovat odpovědnost od jednotlivců, aniž by stejnou odpovědnost vyžadoval od vlastních institucí. Nemůže neustále rozšiřovat svou technologickou infrastrukturu, aniž by současně přebíral odpovědnost za její bezpečnost, dlouhodobou udržitelnost a následky jejího případného selhání.

Digitální stát není moderní proto, že své služby provozuje elektronicky. Moderní je tehdy, když je dokáže poskytovat bezpečně, spolehlivě a odpovědně i v nepříznivých podmínkách. Jeho vyspělost bychom měli hodnotit podle skutečných výsledků, nikoliv podle počtu spuštěných portálů, vytvořených aplikací, podepsaných smluv nebo utracených miliard.

Rozbitý kombajn lze opravit. K tomu je však zapotřebí nejen dostatek schopných mechaniků, ale především ochota připustit, že je stroj skutečně rozbitý, a umožnit lidem, kteří jej dokážou opravit, aby se na jeho opravě podíleli.

**Obávám se, že český stát v některých oblastech nepotřebuje pouze další bezpečnostní aktualizaci. Potřebuje zásadní revizi vlastního způsobu fungování. A dokud bude na nabídky pomoci odpovídat mlčením, neměl by se při vlastních selháních dovolávat nedostatku lidí, kteří jsou ochotni mu pomoci.**

---

## Další podklady

- Lupa.cz – Iva Brejlová: Kybernetický útok odstavil pražský parkovací systém. Nejde platit ani vyřizovat oprávnění, 11. prosince 2026.
- Vlastní korespondence autora se sekretariátem RVIS ze dnů 9. listopadu a 2. prosince 2026 a korespondence se zahraničními bezpečnostními týmy.
- Kesey, Ken: *One Flew Over the Cuckoo's Nest* (1962), česky *Vyhoďme ho z kola ven*.
- Kafka, Franz: *Proměna* (1915).

*Text je autorským odborným komentářem vycházejícím z veřejně dostupných informací ke dni 12. prosince 2026, technických zkušeností a osobních zkušeností autora. Autorská hodnocení jsou odlišena od potvrzených skutečností. Dosud neprokázané souvislosti mezi jednotlivými bezpečnostními incidenty nejsou prezentovány jako fakta.*

[^dia]: [Digitální a informační agentura – Kybernetický útok na Portál občana, 29. listopadu 2026](https://www.dia.gov.cz/cs/aktuality/pokus-o-kyberneticky-utok-na-portal-obcana)
[^ct-dia]: [ČT24 – Útok na Portál občana umožnila i neaktualizace jeho části, uvedl ředitel DIA](https://ct24.ceskatelevize.cz/clanek/domaci/utok-na-portal-obcana-umoznila-i-neaktualizace-casti-portalu-uvedl-reditel-dia-380130)
[^nukib]: [NÚKIB – Upozornění na NemesIIS, aktivně zneužívanou zranitelnost v ASP.NET, 10. prosince 2026](https://nukib.gov.cz/cs/infoservis/aktuality/2496-upozorneni-na-nemesiis-aktivne-zneuzivanou-zranitelnost-v-asp-net/)
[^mv]: [Ministerstvo vnitra – Ministerstvo vnitra preventivně odstavilo portál formulářů](https://mv.gov.cz/ministerstvo-vnitra-preventivne-odstavilo-portal-formularu)
[^ct-mv]: [ČT24 – Stránky ministerstva vnitra zasáhl útok, resort dočasně odpojil systémy](https://ct24.ceskatelevize.cz/clanek/domaci/stranky-ministerstva-vnitra-zasahl-utok-resort-docasne-odpojil-systemy-380382)
[^tn]: [TN.cz – České úřady jsou pod útokem hackerů, Portál občana znovu nefunguje](https://tn.nova.cz/zpravodajstvi/clanek/663411-ceske-urady-pod-utokem-hackeru-ministerstvo-vnitra-muselo-odpojit-systemy)
[^dronetag]: [Dronetag – Oficiální vyjádření ke kybernetickému útoku a odcizení dat, 10. prosince 2026](https://www.dronetag.com/news/press-release-dronetag-responds-to-cyber-attack-and-data-theft-claim)
[^copperdragon]: [Lupa.cz – V Česku se šíří nebezpečný trik v prohlížeči Chrome. Stojí za ním hackeři z Číny](https://www.lupa.cz/aktuality/v-cesku-se-siri-nebezpecny-trik-v-prohlizeci-chrome-stoji-za-nim-hackeri-z-ciny/)
[^nku]: [Nejvyšší kontrolní úřad – II. souhrnná zpráva o digitalizaci veřejné správy ČR, leden 2026](https://www.nku.gov.cz/cz/publikace-a-dokumenty/ostatni-publikace/ii--souhrnna-zprava-o-digitalizaci-verejne-spravy-cr-id15327/)
[^rvis]: [Vláda České republiky – Rada vlády pro informační společnost](https://vlada.gov.cz/cz/ppov/rvpis/rada-vlady-pro-informacni-spolecnost-198607/)
[^sova]: [SOVA – Semantic Offline Verification Architecture, výzkumný a vývojový projekt autora](https://huggingface.co/ultronstudio/SOVA)
[^erecept]: [SÚKL – O eReceptu](https://epreskripce.gov.cz/o-ereceptu/)
[^sukl-odstavka]: [SÚKL – Podezření na kybernetický útok na systém eRecept, 12. prosince 2026](https://sukl.gov.cz/dulezite-informace/podezreni-na-kyberneticky-utok-na-system-erecept/)
[^lupa-cnb-segmentace]: [Jan Sedlák, Lupa.cz – Česká národní banka omezuje přístup ke svým systémům, reaguje na hackerský útok vedený na stát](https://www.lupa.cz/aktuality/ceska-narodni-banka-omezuje-pristup-ke-svym-systemum-reaguje-na-hackersky-utok-vedeny-na-stat/)
