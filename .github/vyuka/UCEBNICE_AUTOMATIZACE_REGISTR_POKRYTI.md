# Registr pokrytí učebnice · Automatizace a automatizační technika

**První záznam:** 2. prosince 2026  
**Stav:** PRŮBĚŽNÝ · zpracovány **vyfotografované strany 11–23 a 25–30 plus návazná poslední fotografie, pravděpodobně str. 31 (číslo stránky mimo záběr)**. Str. 24 **nebyla dodána**. Jde o první kapitolu a začátek druhé, **nikoli audit celé knihy**, ani potvrzení, že studenti látku absolvovali nebo ovládají.  
**Zaměření:** Mechatronika a robotika · **3. ročník** · výukový portál `lkostak/skola-vdf`  
**Výchozí kapitola:** 1 · *Minulost a současnost automatizace*, kapitola je na fotografii připsána **doc. Ing. Branislavu Lackovi, CSc.**  
**Bibliografické mezery:** úplný titulní list, nakladatelství, rok, vydání a obsah celé knihy ještě nebyly dodány. Nedoplňovat odhadem.  
**Důkaz pramene:** dávka 01 = deset fotografií, strany 11–20; dávka 02 = dalších deset fotografií, strany 21–23, 25–30 a poslední navazující fotografie s nezachyceným číslem stránky (zřejmě 31). **Strana 24 není mezi fotografiemi.** Obrazy a delší pasáže z knihy **nepřepisujeme a nepublikujeme** v GitHubu, registr uchovává jen věcnou mapu a vlastní stručné parafráze.

## 1. Účel, stavové kódy a pravidla

Jde o **živou konkordanci** učebnice, školního ŠVP a připravené výuky. Každý další soubor fotografií přidá věcně odpovídající řádky s konkrétním číslem strany, nikoli odhadovanou kapitolu. Až po auditu celého úvodního oddílu zvážit revizi lekcí; **schválené členění 32 tříhodinovek a 96 hodin zatím neměnit**. Učebnice je významné vodítko, **ŠVP je závazné kurikulární východisko**.

| Kód | Přesný význam |
|---|---|
| **P** · Pokryto | V již vytvořených výukových materiálech je vysvětlen odpovídající princip a lze odkázat na konkrétní činnost; samo o sobě to není důkaz osvojení ve třídě. |
| **Č** · Částečně | Princip se vyskytuje, ale systematický výklad, potřebné rozlišení, model nebo ověření dovednosti chybí. |
| **N** · Nepokryto | V kontrolovaných materiálech témat 01/02 nebyla dohledána přiměřená výuka daného bodu. Může být v jiné lekci; poznamenat plánované zařazení. |
| **V** · Výhled | Je v tematickém plánu, ale cílová webová lekce zatím existuje jen jako osnova; **neprohlašovat za pokryté**. |
| **D** · Doplněk | Poznatek z učebnice, který nelze automaticky vydávat za doslovný povinný požadavek ŠVP; jeho užitečnost a přiměřenou hloubku posoudit samostatně. |

**Důkaz v lekci:** pod pojmem „pokryto“ rozumíme stav *materiálu*, nikoli prokázanou dovednost. Pro pokrytí výstupu ŠVP je v další fázi potřeba vazba `výstup → konkrétní část výkladu → činnost studenta → ověření → empirická realizace`. Oddělovat odbornou správnost, didaktickou kvalitu a skutečné odučení.

**Rozdělení podle původu požadavku:** `ŠVP` = odpovídající prvek [registru výstupů](../kurikulum/VYSTUPY_3_ROCNIK.md); `KNIHA` = doplnění/rozvedení z knihy, které nemusí být samostatným výstupem ŠVP; `ŠVP + KNIHA` = obojí. Odlišovat *inspiraci* od nové povinné látky.

## 2. Pokrytí, dávka 01 · strany 11–20

**Zkontrolované materiály dávky 01:** [téma 01](../../mechatronika/vyuka/3-rocnik/01/) (výklad, studijní materiál, pracovní list, test), [téma 02](../../mechatronika/vyuka/3-rocnik/02/) (stejné čtyři části), jejich [učitelské přípravy 01](VY_3_01_2026_27.md) a [02](VY_3_02_2026_27.md), [tematický plán](TP_3_ROCNIK_2026_27.md) a [registr ŠVP](../kurikulum/VYSTUPY_3_ROCNIK.md). Laboratorní scény 01/02 jsou v přípravách popsány; zde nebyly znovu detailně funkčně testovány. Pro dávku 02 byly navíc znovu zkontrolovány výklady a studijní materiály 05–10 a pracovní listy 07–09. Stav jiných lekcí neuvažovat jako automaticky ověřený.

| ID | Str. | Co skutečně v knize je (stručná parafráze) | Materiál / plán | Stav | Vazba | Doporučený krok |
|---|---:|---|---|:---:|---|---|
| **K1-01** | 11–12 | Historické příklady samovolné regulace a automatů: vodní/větrné mlýny, mechanické hodiny, Wattův odstředivý regulátor; Čapek a R.U.R. | 01–02 se věnují dnešní praxi bez souvislé historické linie | **N/D** | KNIHA; motivace V001 | Krátká časová osa v tématu 01 nebo 02, nikoli další dlouhá hodina dějin; ukázat *princip* Wattovy zpětné vazby. |
| **K1-02** | 12 | **Mechanizace × automatizace**, automat, samočinnost, lidská práce a vložený program. | 01 vysvětluje automatizaci, nikoli soustavně rozdíl od mechanizace | **Č** | ŠVP + KNIHA; U01/V004 | Zavést dvou- až třípřípadové srovnání ruční, mechanizovaný, automatizovaný postup; ověřit na novém zařízení. |
| **K1-03** | 12–13 | **Řízení, automatické řízení, ovládání a algoritmus** jako příbuzné, ale odlišné pojmy. | 01 dobře rozlišuje ovládání a regulaci, algoritmus uvádí nepřímo | **Č** | ŠVP + KNIHA; U01/V004 | Dopsat terminologickou mapu a úkol, kdy je „program“ algoritmus a kdy se zvyšuje autonomie řízení. |
| **K1-04** | 13 | Pružná × nepružná automatizace a částečná × komplexní automatizace. | 01–02 tyto čtyři kategorie systematicky nevykládají | **N/D** | KNIHA, návaznost V004 | Stručné příklady přestavitelné a pevné linky, částečné/komplexní automatizace; nepovyšovat na samostatnou tříhodinovku bez vazby na ŠVP. |
| **K1-05** | 13 | Cíl řízení, snímače, signál, řídicí jednotka/PLC, algoritmus a akční členy. | 01 rozpracovává pět funkčních částí a řetězec informace → rozhodnutí → účinek | **P** | ŠVP; U01–U03, V004–V010 | Zachovat; doplnit výslovný kontrast PLC jako příkladu řídicí jednotky, nikoli jediného způsobu. |
| **K1-06** | 13–14 | Materiálový/energetický tok proti toku informací a jejich různé směry či role. | 01 má podrobné cesty „informace“ versus „energie“; 02 stejný princip převádí na CNC/robot/ABS | **P** | ŠVP + KNIHA; U01/U02 | Zachovat jako **ústřední vysvětlující diagram**; u materiálového toku doplnit konkrétní výrobek a řízenou změnu. |
| **K1-07** | 14 | Vstupní a výstupní veličiny, řízený objekt, jejich příčinná návaznost. | 01 má čidla/vstupy, povely/výstupy; méně zřetelně zavádí obecné veličiny a kauzalitu | **Č** | ŠVP + KNIHA; U01/U13 | Doplnit obrázek s přesně pojmenovanými veličinami; přechod od slov k signálům a fyzickým stavům. |
| **K1-08** | 14–16 | Systém, prvky (komponenty), vzájemné vazby, modelování a **abstraktní model × reálné zařízení**. | 01–02 často pracují s modely a uvádějí omezení simulace, ale teoretický rozdíl není samostatně vyložen | **Č** | ŠVP + KNIHA; U01/V004, dále U13 | Udělat krátkou trojici „reálný dopravník → blokové schéma → výukový model“ a pojmenovat, co v každé abstrakci mizí. |
| **K1-09** | 15–16 | Matematický model, vstupní/výstupní proměnná, idealizace a omezení modelu. | 01 má časové a výkonové modelové výpočty, 02 modely ABS/CNC, ale chybí souvislé vysvětlení tvorby abstrakce | **Č** | ŠVP + KNIHA; U01, později U13 | Učit jednoduše na fyzickém příkladu: co počítáme a co výpočet nedokazuje; detailní matematizaci nechat na regulaci. |
| **K1-10** | 16 | **Otevřená smyčka**: požadavek → ovladač → řízený objekt bez informace o skutečném výsledku. | 01: časovač, provozní povely, kontrast s termostatem | **P** | ŠVP + KNIHA; U01/V004 | V tématu 01 ukázat vedle sebe přesnou otevřenou a uzavřenou blokovou smyčku; ověření na novém příkladu. |
| **K1-11** | 17–18 | **Uzavřená smyčka**, zpětná vazba, základní rozdíl automatické ovládání/regulace. | 01: termostat a zjednodušená regulační smyčka | **P pro princip; Č pro nomenklaturu** | ŠVP + KNIHA; U01/V004, U13 | Základ ponechat v 01, podrobné schéma, značení a výpočty do 24–25. |
| **K1-12** | 17–18 | Řídicí, regulovaná, akční, poruchová veličina a **regulační odchylka**. | 01 uvádí smysl žádané/skutečné teploty, nikoli celou terminologii a soustavné značení | **Č → V** | ŠVP; U13/V040–V041 | V 01 pouze intuitivní názvy, podrobné veličiny a blokové schéma [téma 24](../../mechatronika/vyuka/3-rocnik/24/) a [25](../../mechatronika/vyuka/3-rocnik/25/), které jsou zatím **jen osnovami**. |
| **K1-13** | 17–18 | Úloha záporné zpětné vazby, vliv poruch, možné rozkmitání systému. | 01 ukazuje reakci termostatu a chybná čtení, ne skutečné posouzení stability smyčky | **Č → V** | ŠVP + KNIHA; U13/V042–V043 | V 01 kvalitativně vysvětlit znaménko odchylky; stabilitu a dynamiku řešit v tématech 29–30. **Pozor:** samotné označení „záporná“ ještě nezaručuje stabilní reálný obvod. |
| **K1-14** | 18 | Ruční řízení, automatické ovládání, automatická regulace a další formy řízení. | 01 rozdíly uvádí na příkladech, ale nerozlišuje všechny typy jako terminologický celek | **Č** | ŠVP + KNIHA; U01/V004 | Jedna přehledová tabulka s příklady: ruční spínač, časovač, termostat; bez nadměrného rozšiřování počáteční hodiny. |
| **K1-15** | 18–19 | Logické, adaptivní, optimální, inteligentní řízení; pojmy automat a robot. | 01–02 mají logické podmínky, roboty a ABS, ale bez systematického rozlišení adaptivního/optimálního řízení | **Č/D** | KNIHA; souvislost U04/U13 | Rozlišit alespoň orientačně, které systémy používají podmínku, zpětnou vazbu a změnu parametrů; hlubší optimalizaci nepožadovat bez ŠVP. |
| **K1-16** | 19 | Důvody **vynucené automatizace**: bezpečnost, škodlivé prostředí, únava, rychlost/precision nebo nedostupnost člověka. | 01: bezpečnost, omezení člověka; 02: praktické systémy; nepodávají úplné členění | **Č** | ŠVP + KNIHA; U01/V002–V003 | Zahrnout případ, kdy automatizace není volitelný ekonomický luxus, ale nutnost; neodvozovat „bezpečno“ pouze z přítomnosti automatu. |
| **K1-17** | 20 | Ekonomicky zdůvodněná automatizace: náklady, produktivita, kvalita, průběžná doba a pružnost. | 01: přínosy, náklady a jednoduchá návratnost; 02: výrobní kapacita/cyklový čas | **P pro základ; Č pro úplné členění** | ŠVP + KNIHA; U01/V002–V003 | Zachovat model návratnosti a doplnit konkrétní kvalitativní a kapacitní kritéria vedle mzdy. |
| **K1-18** | 20 | Další důvody: pohodlí, informovanost, ekologické a další společenské přínosy, někdy prestiž či zábava. | 01: přínosy/rizika a komfort, zbylá podrobnější klasifikace není samostatná | **Č/D** | KNIHA; motivace U01 | Diskuse: „Co je měřitelný přínos a co pouze marketingová deklarace?“ Sledovat i náklady a vedlejší účinky. |

### Poznámky k přesnosti interpretace učebnice

- Jde o výtah **z fotografií dodaných uživatelem**, nikoli o nezávislou odbornou verifikaci historických dat nebo univerzálních definic. Dobová terminologie je cenný výchozí bod, ale některé hranice pojmů se mohou v různých oborech používat různě.
- Na stranách 17–18 se vysvětluje stabilizační smysl záporné zpětné vazby. V moderním technickém výkladu je nutné doplnit, že stabilita závisí na parametrech, dynamice a fázovém posunu; *záporná zpětná vazba není automatická záruka stability*.
- Historie Wattova regulátoru a Čapkova R.U.R. je v knize součástí výkladu motivace, nikoli sama o sobě novým doslovným výstupem ŠVP.
- **Pořadí stránek není pořadím hodin.** Uživatelský výklad zůstává stavěný od reálné situace a modelu, do příslušných lekcí ale doplníme nezbytnou terminologii.


## 2A. Pokrytí, dávka 02 · závěr kapitoly 1, strany 21–23

Zde **kapitola 1 končí** kontrolními otázkami. Jde o pokračování výkladu, který v dávce 01 končil na straně 20. Jednotlivé pojmy zůstávají stručně a vlastními slovy parafrázované.

| ID | Str. | Obsah v učebnici | Stav v našem webu | Pokrytí | Vazba | Doporučený krok |
|---|---:|---|---|:---:|---|---|
| **K1-19** | 21 | Tři historicky a funkčně odlišené stupně: **instrumentace → mechanizace → automatizace**; dopady na práci a profesní role. | 01 částečně vykládá automatizaci, nikoli celý trojstupňový kontrast. | **Č** | U01/V001–V004 + KNIHA | Doplnit v 01 krátkou porovnávací úlohu: ruční nástroj / motorický stroj / samostatně řízený stroj. Nenaznačovat, že každý konkrétní provoz postupuje vždy lineárně třemi stupni. |
| **K1-20** | 21 | **Kybernetika**, Norbert Wiener, kniha z roku 1948 a důraz na komunikaci, řízení a zpětnovazební principy. | 01–02 mají řídicí smyčky, ale nevykládají kybernetiku jako historický a oborový rámec. | **N/D** | KNIHA; motivace U01 | Jedna stručná orientační pasáž ve 02; historii ověřit zvlášť, nevydávat obsah učebnice za nezávislou historickou verifikaci. |
| **K1-21** | 21–22 | Systém, struktura a **chování systému**; přístup „černá skříňka“, vazba vstup → výstup; matematický model, simulace versus pokus-omyl. | 01 a 02 modely prakticky používají, základní schéma vstup–výstup mají, ale metodický rozdíl struktury a měřeného chování není vyložen soustavně. | **Č** | U01/U13, KNIHA | Krátká demonstrace na dopravníku: pozoruj chování při stejném vstupu, potom otevři zařízení a hledej strukturu; ukaž, co simulace nepostihuje. |
| **K1-22** | 22 | **Informace versus fyzický signál** jako její nosič; požadované rozsahy, rušení, přenos; zmínka o modulaci. | Téma 05 podrobně rozlišuje senzorickou veličinu, napětí/proud, rušení, zesílení a převod; modulaci obecně nevyučuje. | **P pro nosič a rušení; Č pro modulaci** | U02/V007; KNIHA | V 05 doplnit jednu krátkou definici modulace a jeden praktický kontrast; specializované formy nepatří automaticky do rozsahu ŠVP. |
| **K1-23** | 23, obr. 1.8 | Taxonomie signálů z učebnice: **spojité, nespojité, impulzní**, dvou/vícestavové, synchronní/asynchronní a různé způsoby změny nosné. | 05 má analogové, spínací a impulzní snímače; 07 logické hodnoty; 13 pracuje s pulzy. Úplná klasifikační mapa schématu z knihy není učena. | **Č/D** | U02/U04 + KNIHA | Doplnit do 05 názorový kontrast analogové hodnoty / spínací signál / krátký impulz. **Terminologicky odlišit časovou diskrétnost od kvantování amplitudy**; nepřebírat hierarchii obr. 1.8 jako univerzální standard. |
| **K1-24** | 23 | Šest kontrolních otázek ke kapitole: historická regulace, společenské otázky robotů, informace, signály, ovládání/regulace, smysl blokového schématu. | Naše 01/02 mají vlastní testy a pracovní listy, ale neověřují všechny tyto souvislosti dohromady. | **Č** | U01/U02, KNIHA | V souhrnné revizi 01/02 vytvořit **transferový test** s novým příkladem a koncepčními otázkami, ne opis učebnicových odpovědí. |

## 2B. Pokrytí, dávka 02 · začátek kapitoly 2 *Logické systémy*

**Nadpis kapitoly na fotografii:** *Logické systémy*, uveden autor **Ing. Rudolf Voráček**. Úvod začíná na straně **25**. **Strana 24 nebyla dodána** (nepředpokládat, co na ní je). Poslední fotografie zachycuje oddíly 2.2.5 a 2.3; její číslo stránky není vidět, je tedy uvedena jako „~31“. Kapitola 2 **pokračuje**, zatím nemáme zákony Booleovy algebry ani celý oddíl zjednodušování (v obsahu kapitoly uveden později).

**Kontrolované webové podklady:** [07](../../mechatronika/vyuka/3-rocnik/07/), [08](../../mechatronika/vyuka/3-rocnik/08/), [09](../../mechatronika/vyuka/3-rocnik/09/), [10](../../mechatronika/vyuka/3-rocnik/10/), související [05](../../mechatronika/vyuka/3-rocnik/05/) a [06](../../mechatronika/vyuka/3-rocnik/06/). Revidovány dostupné výklady a studijní materiály, pracovní listy 07–09 a přípravy 07–10, nikoli celé laboratorní implementace. Přítomnost zmínky není totéž co prokazatelné zvládnutí.

| ID | Str. | Obsah v učebnici | Stav v našem webu | Pokrytí | Vazba | Doporučený krok |
|---|---:|---|---|:---:|---|---|
| **K2-01** | 25 | Definice **logického řízení** podle podmínek; reálné dvouhodnotové signály; příklad **TTL mezí napěťových úrovní** (obr. 2.1). | 07–08 mají 0/1 a hradla, 13 napěťové úrovně GPIO; konkrétní rozlišení prahů a zakázaného/neurčitého pásma není systematicky vyloženo. | **Č** | U04/V011–V012 + KNIHA | Na jedné charakteristice rozlišit ideální logickou hodnotu od skutečných napětí a elektrické kompatibility; **konkrétní hranice TTL nejsou univerzální hranice všech 5V/3,3V logik**. |
| **K2-02** | 26, 2.1 | **Booleova algebra** jako dvouhodnotový matematický popis; výrok, logická proměnná, operace/funkce, obvod; krátké rozlišení od fuzzy logiky. | 07 uvádí AND/OR/NOT a 0/1, 08 De Morganovy zákony, nikoli ucelený postup algebraických úprav a přenos do návrhu. | **Č; fuzzy D** | **U04 výslovně požaduje Booleovu algebru**, V011–V012 | Ve 07–08 vyučovat základní zákony, ekvivalenci, absorpci a jejich ověření tabulkou. Fuzzy ponechat jako kontext, ne nový povinný blok. |
| **K2-03** | 26–27 | Rozlišení **kombinační** funkce (jen aktuální vstupy) a **sekvenční** funkce (také uložený stav / historie). | 09 má kombinační logiku a 10 sekvenční obvody včetně RS, D, JK, registrů a čítačů. | **P** | U04/V012–V013 | Zachovat; závěrečná úloha má vyžadovat vysvětlení, proč stejné vstupy mohou u sekvenčního systému dávat jiný výstup. |
| **K2-04** | 27, 2.2.1–2.2.2 | Slovní popis, pravdivostní tabulka, **NOT/AND/OR**, úplné vypsání všech (2^n) kombinací. | 07–08 vysvětlují základní funkce a tabulky; 09 samostatně řeší tabulku více vstupů. | **P** | U04/V011–V012 | Zachovat. Zvýraznit, že tabulka ověřuje *všechny* kombinace, ne pouze několik demonstračních řádků. |
| **K2-05** | 28 až začátek 29, 2.2.3 | **Tabulka → logický výraz** dvěma formami: součet součinů pro jedničkové řádky a součin součtů pro nulové řádky; příklad XOR. | 09 učí mintermy a součet součinů a jedno zjednodušení; systematický duální převod přes nulové řádky (maxtermy/POS) chybí. | **Č** | U04/V012 | Do 09 doplnit obě kanonické formy, jeden celý řešený a jeden nezávislý případ včetně kontroly pravdivostní tabulkou. |
| **K2-06** | 29, 2.2.4 | **Karnaughova mapa pro dvě proměnné**, význam sousedství, mapování pravdivostní tabulky; XOR do 2×2 mapy. | Ve výkladu 09 je Karnaughova mapa výslovně **rozšíření**, bez vlastní systematické práce s mapou. | **N v jádru; zmínka Č** | U04/V012; KNIHA | Zavést 2proměnnou mapu se 4 poli a následně seskupení sousedních jedniček; cvičení nejprve samostatně, až pak řešení. |
| **K2-07** | 30, 2.2.4 | **Karnaughovy mapy pro tři a čtyři proměnné**, Grayovo pořadí sousedů a přepis mapy na logický součet součinů; příklady na rozpoznání jedničkových polí. | V 09 nejsou souvislé úlohy na 3/4 proměnné. | **N v jádru; zmínka Č** | U04/V012; KNIHA | Plánovat postup 2→3→4 proměnné; u čtyř proměnných správně učit Grayovo pořadí 00,01,11,10 i sousedství přes okraje. **Tyto fotografie zatím nezachycují celý pozdější oddíl o minimalizaci**. |
| **K2-08** | poslední foto ~31, 2.2.5 | **Stejná funkce v různých realizacích:** kontaktní spínače, pneumatické prvky, hradla. Obr. 2.2 porovnává AND/OR přes různé technologie. | 06 má kontaktní logiku a pneumatické příklady, 08 logická hradla, ale jejich přímé převody a porovnání **stejné tabulky/výrazu** nejsou systematickou společnou úlohou. | **Č** | U03/V008–V010, U04/V012 | Ve 08–09 převést stejné Y=A∧B nebo Y=A∨B do **dvou** realizací a ověřit, že přenos fyzické energie a logická funkce nejsou totéž. |
| **K2-09** | poslední foto ~31, obr. 2.3 | Ukázky **diodové a tranzistorové realizace logického OR** a odlišení fyzického obvodu od jeho ideální logické funkce. | 08 ukazuje hradla, fyzické diskrétní realizace nejsou základní stavební osou. | **D/Č** | U03/U04; KNIHA | Volitelné propojení s elektronikou; nezavádět jako univerzální náhradní schéma bez ověření napětí, zatížení a součástek. |

### Metodický průřez knihou, z něhož se má stát dovednost

**Slovní popis → pravdivostní tabulka → kanonický výraz (SOP/POS) → algebraická úprava / Karnaughova mapa → ověření ekvivalence → schéma realizace (hradla, kontakty nebo pneumatika).**

V našich tématech se dnes tyto dílčí kroky vyskytují, ale **ne jako jeden ověřený souvislý studentský návrhový postup**. To je zásadní didaktická mezera, nikoli jen nedostatek slov „Karnaughova mapa“ v nadpisu. Všechny následující změny je třeba plánovat s ohledem na **3×45 minut témat 07–09** a zachování sčítačky, dekodéru a dalších požadavků U04.

### Odborné a ediční poznámky k dávce 02

- Pojmy typu „nespojitý“, „diskrétní“, „digitální“, „binární“, „impulzní“ a „vzorkovaný“ je nutné v novém výkladu rozlišovat podle **spojitosti času, hodnot a způsobu přenosu**. Schéma na str. 23 je podkladem pro výklad, nikoli jednoznačnou univerzální taxonomií.
- Obrázek prahů **TTL** na straně 25 se vztahuje ke konkrétní technologické rodině/technickým podmínkám. Nesmí učit „logická 1 = vždy 5 V“ ani libovolně aplikovat stejné limity na CMOS, Arduino či RP2040.
- Karnaughova mapa s X/Y řádky potřebuje explicitní orientaci proměnných a Grayovo pořadí. Při srovnání se zahraničními zdroji se může lišit pořadí a čísla polí podle konvence, nikoli jejich sousednost či logická ekvivalence.
- Fotografie zobrazují zavedení map a převod polí na výrazy. **Pokročilé minimalizační skupiny podle pokračování kapitoly ještě nebyly podrobně prohlédnuty**. Nevyvozovat, že kniha končí těmito příklady.
- Historické údaje a dobové příklady jsou zaznamenány **jako informace z knihy**, nikoli nezávisle ověřené vědeckohistorické závěry.


## 3. Mapa návrhových zásahů do našich témat

| Cíl | Návrh zásahu | Priorita | Proč zde | Stav |
|---|---|---|---|---|
| **Téma 01** | Srovnání mechanizace/automatizace; jedna pojmová mapa; reálné zařízení vs abstraktní schéma/model; průhledný rozdíl ovládání/regulace; dvě cesty informace a materiál/energie | **VYSOKÁ** | Přímo odpovídá U01/V001–V004 a opravuje chybějící základní výklad | **NAVRŽENO, NEPROVEDENO** |
| **Téma 02** | Krátká chronologie automatizace (mlýn → odstředivý regulátor → robot) a kontext R.U.R.; srovnání rigidní/pružné linky na balicí stanici | STŘEDNÍ | Představuje motivaci a reálné aplikace bez přetížení 01 | **NAVRŽENO, NEPROVEDENO** |
| **Témata 03–06** | Ověřit návaznost detailů snímačů, zdrojů signálu/energie, driverů a PLC na obecnou dvojici toků z tématu 01. U 05 vysvětlit tři typy signálu a odlišit analogovou veličinu od modulované nosné; u 06 propojit kontaktní/pneumatické schéma s abstraktní funkcí. | STŘEDNÍ | Zachovat posloupnost od systému ke komponentám a dát smysl fyzikálnímu signálu | **K OVĚŘENÍ** |
| **Téma 07** | Posílit samotný základ Booleovy algebry: logická proměnná, výraz, algebraické zákony a ověřování rovnosti funkcí. | **VYSOKÁ** | ŠVP U04 výslovně obsahuje Booleovu algebru; dnes hlavně 0/1 a AND/OR/NOT | **NAVRŽENO, NEPROVEDENO** |
| **Téma 08** | Vysvětlit algebraické zákony a De Morganovy transformace jako funkční nástroje; ukázat jeden převod stejné AND/OR funkce na hradla, kontakty a podle možností pneumatiku. | **VYSOKÁ** | Spojuje symbolický popis s obvodem; sjednotit stav De Morganových zákonů mezi výkladem a pracovním listem | **NAVRŽENO, NEPROVEDENO** |
| **Téma 09** | Navázat na tabulku **oběma** kanonickými formami SOP/POS, poté systematickými K-mapami pro 2–4 proměnné a kontrolou ekvivalence; nepřijít o sčítačku a dekodér. | **KRITICKÁ, VYŽADUJE NOVÝ ČASOVÝ NÁVRH 07–09** | Dnes jsou mintermy pouze dílčí a Karnaughovy mapy volitelné | **NAVRŽENO, NEPROVEDENO** |
| **Téma 10** | Zachovat již přítomné rozlišení kombinačního a sekvenčního chování, ověřit přenos na stavový příklad. | NÍZKÁ | Základní koncept již učíme | **BEZ NAVRŽENÉ ZMĚNY** |
| **Témata 24–25** | Žádaná/skutečná hodnota, regulovaná a řídicí veličina, regulační odchylka, akční a poruchová veličina, přesná bloková smyčka | **VYSOKÁ při zpracování** | Patří do U13, nejde o další rozsáhlou odbočku úvodu | **NAPLÁNOVÁNO, LEKCE JEN OSNOVA** |
| **Témata 29–30** | Důsledné vysvětlení stabilizační zpětné vazby a hranic modelů, včetně překmitu, kmitání a poruch | **VYSOKÁ při zpracování** | Dynamická regulace a stabilita | **NAPLÁNOVÁNO, LEKCE JEN OSNOVA** |

**Doporučené pořadí prací:** (1) uzavřít audit kap. 1 (strany 11–23), zkontrolovat případnou chybějící str. 24; (2) pokračovat v kap. 2 a zaznamenat **celý** oddíl zjednodušování a sekvenční obvody; (3) sestavit seznam povinných mezer vůči ŠVP; (4) revidovat lekce 01/02 a **celý logický blok 07–09** společně bez překročení stávající časové dotace; (5) pokročilou regulaci dopracovat v 24–30. Jiná povinná témata nepřesouvat bez nové kontroly kurikulární návaznosti.

## 4. Průběžný příjem dalších fotografií

**Postup při další dávce:**

1. Zjistit skutečné číslo stránky a nadpis kapitoly/oddílu. Pokud něco chybí nebo je nečitelné, označit `NEJISTÉ`, nedoplňovat z paměti.
2. Extrahovat **věcná tvrzení, pojmy, schémata a typické příklady** do nových identifikátorů podle kapitoly. Po této dávce pokračovat `K2-10`, `K2-11` atd.; při nové kapitole vytvořit řadu `K3-01`. Nesbírat dlouhé citace ani fotokopie do veřejného repozitáře.
3. Připojit přesné stránky, skutečně vytvořenou výukovou část, stav pokrytí a vazbu k ŠVP. U neexistující lekce napsat **VÝHLED**, ne „pokryto“.
4. Výslovně odlišit **učebnicový doplněk** od povinného výstupu ŠVP, poté navrhnout cílové téma a potřebnou studentskou činnost.
5. U nových tvrzení nebo kreslených schémat ověřit, že neodporují předešlým zápisům. Zachovat historii změn, nepřepisovat stav `P` podle pocitu.
6. Zapsat navrženou didaktickou reakci, nikoli automaticky přepisovat web. Až po odsouhlasení obsahového plánu dělat revizi konkrétních lekcí podle [komplexního auditu](STRUKTURA_LEKCE_3_ROCNIK.md).
7. Zaznamenat rozsah dávky a co ještě není poskytnuto. Nevydávat dokončenou dávku za celou kapitolu.

**Kontrola dávky 01:** fotografie 1–10 = strany 11–20.

**Kontrola dávky 02:** fotografie 1–3 = strany 21–23; fotografie 4–9 = strany 25–30; fotografie 10 navazuje oddílem 2.2.5 a 2.3, pravděpodobně strana 31, ale číslo je mimo záběr. **Strana 24 nebyla dodána.** Kapitola 1 končí na str. 23 kontrolními otázkami, kapitola 2 začíná na str. 25. Dávka 02 neobsahuje všechny části kapitoly 2.

## 5. Přehled přijatých dávek a neověřených rozsahů

| Dávka | Podklad | Rozsah | Pokrytí | Stav |
|---|---|---|---|---|
| **01 / 2026-12-02** | 10 fotografií od uživatele | Kapitola 1, str. 11–20 | K1-01 až K1-18, vazby na 01/02 a výhled na 24–30 | **ZAPSÁNO** |
| **02 / 2026-12-02** | 10 dalších fotografií od uživatele | Kapitola 1, str. 21–23; kapitola 2, str. 25–30 a ~31 | K1-19 až K1-24; K2-01 až K2-09; vazby 01/02, 05–10 a budoucí regulace | **ZAPSÁNO** |
| Chybějící stránka | V dávce není | **Str. 24** | Bez domněnky o jejím obsahu | **NEHODNOCENO** |
| Další | Dosud nedodáno | Pokračování kapitoly 2 za poslední fotografií | Pokračovat K2-10 | **ČEKÁ NA PODKLAD** |
| Ostatní kapitoly knihy | Dosud nedodáno | Neznámé | Bez posouzení | **NEHODNOCENO** |

**Průběžný závěr po dávkách 01–02:** Strany 11–23 ukázaly dobré pokrytí praktického řetězce snímač → řízení → pohon, informačního a energetického toku a základního rozdílu ovládání/regulace. Mezery: instrumentace/mechanizace/automatizace, struktura a chování systému, černá skříňka, historický kontext a úplnější klasifikace signálů. Začátek kapitoly 2 od str. 25 potvrzuje **významnou didaktickou mezeru v Booleově algebře, duálním převodu pravdivostní tabulky na SOP/POS a Karnaughových mapách 2–4 proměnných**. Podle ŠVP je Booleova algebra povinnou látkou bloku U04; Karnaughovy mapy jsou důležitou metodou, ale jejich přesnou požadovanou hloubku vymezit společným časovým a kurikulárním auditem. **Žádná studentská webová lekce nebyla tímto zápisem změněna.**
