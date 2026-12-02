# Registr pokrytí učebnice · Automatizace a automatizační technika

**První záznam:** 2. prosince 2026  
**Stav:** PRŮBĚŽNÝ · zpracovány dodané fotografie **str. 11–23 a 25–41 (u některých fotografií číslo stránky mimo záběr, přiřazení podle sousedních stran a oddílů je odvozeno)**. Str. 24 **nebyla dodána**. Kapitola 1 je v poskytnutém rozsahu ukončena, kapitola 2 **pokračuje**. Nejde o audit celé knihy ani o potvrzení, že studenti látku absolvovali nebo ovládají.  
**Zaměření:** Mechatronika a robotika · **3. ročník** · výukový portál `lkostak/skola-vdf`  
**Výchozí kapitola:** 1 · *Minulost a současnost automatizace*, kapitola je na fotografii připsána **doc. Ing. Branislavu Lackovi, CSc.**  
**Bibliografické mezery:** úplný titulní list, nakladatelství, rok, vydání a obsah celé knihy ještě nebyly dodány. Nedoplňovat odhadem.  
**Důkaz pramene:** dávka 01 = 10 fotografií, str. 11–20; dávka 02 = 10 fotografií, str. 21–23, 25–30 a poslední navazující bez viditelného čísla (~31); dávka 03 = dalších 10 fotografií, navazující str. ~32–41, s viditelnými čísly mj. 33, 36, 37. **Strana 24 nebyla dodána; čísla na částečně oříznutých stránkách jsou kvalifikované odhady.** Obrazy a delší pasáže z knihy **nepřepisujeme a nepublikujeme** v GitHubu, registr uchovává věcnou mapu a stručné vlastní parafráze.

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



## 2C. Pokrytí, dávka 03 · *Logické systémy*, přibližně strany 32–41

**Podklad:** deset dalších fotografií v pořadí dodaném uživatelem. První snímek navazuje na konec oddílu 2.3 ze str. ~31, druhý je čitelně označen **str. 33**, pátý **str. 36**, šestý **str. 37**. Na dalších fotografiích následují oddíly 2.4.2, 2.4.3, 2.4.4 a 2.5. Pro souvislou posloupnost používáme **~32–41**, avšak čísla neviditelná na jednotlivých fotografiích jsou odvozená, nikoli nezávisle doložená. Str. 24 zůstává nedodána.

**Kontrola oproti výuce:** [08 · Logická hradla a obvody](../../mechatronika/vyuka/3-rocnik/08/) má AND/OR/NOT/NAND/NOR/XOR/XNOR a pravdivostní tabulky; De Morganovy zákony ve výkladu i učitelské přípravě označuje jako doplněk, ačkoli pracovní list je boduje. [09 · Kombinační logické obvody](../../mechatronika/vyuka/3-rocnik/09/) učí mintermy a jeden jednoduchý redukční krok, ale **Karnaughovy mapy výslovně odkládá jako rozšíření**; nemá postupný výcvik skupin, přetečení hran nebo don't-care. Související [06 · Akční členy a ovládací obvody](../../mechatronika/vyuka/3-rocnik/06/) učí kontaktní obvody, ovšem nikoli celou ekvivalentní převodovou řadu ze stejného logického výrazu do více realizací. To jsou **doložené mezery materiálu**, ne naměřený neúspěch studentů.

| ID | Str. | Co ukazují fotografie učebnice (stručná parafráze) | Stav na webu | Pokrytí | Vazba | Doporučený didaktický krok |
|---|---:|---|---|:---:|---|---|
| **K2-10** | ~32–33; 2.3.1–2.3.3 | **NOT, AND, OR**: jazykové názvy, logické rovnice, tabulky, K-mapy a čtyři odlišné realizace pomocí kontaktů, hradel, PLC a pneumatického prvku. | 08 základní hradla a tabulky vykládá; 06 kontaktní řešení; jednotné porovnání technologií chybí. | **P pro logiku; Č pro převod** | U03/V008–V009; U04/V011–V012 | Zachovat základ; jedna samostatná úloha má převést stejnou funkci AND nebo OR do tabulky, výrazu, kontaktního a hradlového schématu. |
| **K2-11** | ~34–35; 2.3.4–2.3.5 | **NAND a NOR**, tabulky, symboly a ekvivalentní kontaktní realizace prostřednictvím **De Morganových zákonů**. | 08 plně probírá funkční princip a hradla; De Morgan je ve výkladu doplněk, zatímco pracovní list jej boduje. | **P/Č** | U04/V011–V012; U03/V008 | Sjednotit povinnost výkladu, pracovního listu a testu; cílené cvičení převodu NAND/NOR na NC/NO kontakty. |
| **K2-12** | ~35–36; 2.3.6–2.3.7 | **XOR** jako neshoda dvou vstupů a **XNOR** jako jejich shoda; pravdivostní tabulky, výraz a tři druhy schémat. | 08 výslovně učí XOR/XNOR; 09 používá XOR v polosčítačce. | **P** | U04/V012; U03/V009 | Zachovat; ověřovat rozdíl mezi „alespoň jeden“ (OR) a „právě jeden ze dvou“ (XOR). |
| **K2-13** | 36–37; 2.3.8 | Přehled **všech 16 dvouvstupových logických funkcí**, včetně konstant a implikací, plus slovníček značek. | 08 cíleně vybírá základních sedm funkcí, nemá úplný katalog 16. | **D** | KNIHA; U04 základní logika | Přehled 16 jako referenční tabulku či úlohu pro rychlejší, **ne jako dalších 16 funkcí k povinnému memorování**. |
| **K2-14** | 37; 2.3.9 | Přehled schematických značek hradel **ANSI a obdélníkových evropských značek**, vyznačení negace kroužkem. | 08 pracuje s logickými bloky a schématy; neprověřena soustavná práce se dvěma soustavami značek. | **Č** | U03/V009; U04/V011 | Přidat čtení dvou grafických zápisů jediné funkce a negaci na výstupu. **Přesné normové značky nepřebírat bez ověření aktuální normy**. |
| **K2-15** | 37; 2.4–2.4.1 | Důvody minimalizace: rozsah obvodu, náklady, zpoždění; upozornění na přechodové nežádoucí impulzy (**hazardy**). Metody: algebraické zákony, Karnaughova mapa, software. | 09 jen jeden zjednodušený výraz a poznámka o ekvivalenci; o zpožděních/hazardech není souvislý výklad. | **Č; hazardy D** | U04/V012; KNIHA | Základ: student porovná logickou ekvivalenci a přibližnou početnost realizace. Vysvětlit, proč **nejmenší výraz ≠ zaručeně nejrychlejší nebo bezhazardový obvod**. |
| **K2-16** | 38; 2.4.2, tab. 2.6–2.7 | Zákony Booleovy algebry: komutativita, asociativita, distributivita, dvojí negace, neutrální a absorpční prvky, komplementarita, De Morgan a dualita. | V 07 základní operace, v 08 De Morgan jako doplněk. **Chybí soustavná výuka zákonů a kontrola úprav.** | **Č, podstatná mezera** | **U04 výslovně Booleova algebra**; V011–V012 | Zařadit přehled zákonů a úlohy s jedním důvodem pro každý krok úpravy. Rozlišit školní terminologii: kniha nazývá **A+A=A a A·A=A „absorpce“**, přitom obvyklé algebraické označení je **idempotence**; vlastní absorpce např. A+A·B=A. |
| **K2-17** | 38; př. 2.4–2.5 | Konkrétní víceřádkové algebraické úpravy s distributivitou, nulovým členem, komplementaritou a negacemi. | V 09 pouze izolované zjednodušení; delší kontrolované úpravy nejsou standardním žákovským výkonem. | **Č** | U04/V012 | Nejdřív jeden vzorový krok s pojmenovaným zákonem, pak **jiný výraz student řeší sám** a ekvivalenci ověří pravdivostní tabulkou. |
| **K2-18** | 39; 2.4.3 | K-mapová minimalizace: sousedé se liší v jedné proměnné; skupiny **1, 2, 4, 8** (obecně mocniny 2); překrytí skupin a **sousednost protilehlých okrajů**; cílem vhodné pokrytí všech 1. | 09 mapy nepoužívá k praktickému zjednodušování. | **N v jádru** | U04/V012; KNIHA | Minimálně jeden případ 2 proměnné a jeden případ 3 proměnné na samostatné skupiny. U 4 proměnných ukázat Grayovo pořadí a okrajové sousedství. Pozor: **diagonální sousednost neplatí**. |
| **K2-19** | 39–40; př. 2.6–2.7 | Dva kompletní příklady **dvouproměnné K-mapy**, seskupení jedniček a zjednodušení na jedinou proměnnou nebo jednoduchý součet. | 09 zůstává u tabulky/mintermů, takovou mapu studenti cíleně nevyplňují. | **N v jádru** | U04/V012 | Kontrolní praxe: výrazy A·B+¬A·B ⇒ B a A·B+¬A·B+A·¬B ⇒ A+B. Studenti musí doložit ekvivalenci a označit, který člen je nepotřebný. |
| **K2-20** | 40; 2.4.4, př. 2.8–2.12 | Negování dvakrát a De Morganovy transformace pro **realizaci jen hradly NAND nebo jen NOR**, případně pomocí rozpínacích kontaktů. | 08 ví, že NAND je univerzální, ale nerozvíjí celý společný návrh NAND-only/NOR-only a ověření schémat. | **Č** | U04/V012, U03/V008–V009 | Praktický převod jednoduché OR pomocí NAND a AND pomocí NOR; objasnit, že negace obou vstupů musí být realizována správně, nikoli jen symbolicky přesunuta. |
| **K2-21** | 41; trik 2, př. 2.13 | **Minimalizace komplementu funkce**, je-li jednodušší vycházet z nulových řádků, a následná negace výsledku. | 09 ukazuje jedničkové mintermy; obrácený postup pro příznivější počet nul nepoužívá. | **Č** | U04/V012 | Na dvouvstupovém příkladu tří jedniček a jedné nuly ukázat \`Y=¬(A·B)\`; propojit s NAND a POS. |
| **K2-22** | 41; trik 3, př. 2.14 | **Don't-care stavy** u čtyřbitového dekadického čítače: stavy 10–15 v uvedeném příkladu nemohou nastat, lze je pro zjednodušení označit X; K-mapa pak umožní větší skupinu. | 09 neučí X; 10 má čítače, ale bez minimálního návrhu se zaručeně nedosažitelnými stavy. | **N; náročnější aplikace** | U04/V012–V013 + KNIHA | Po základech map krátký 4proměnný příklad. **X smíme použít jen u stavů, jejichž nemožnost je skutečně zajištěna**; při poruše/startu se stavy mohou objevit. Nepřenášet volbu X na všechny „neobvyklé“ vstupy. |
| **K2-23** | 41; začátek 2.5, př. 2.15 | Převod slovního zadání různých logických vztahů (shoda, neshoda, alespoň jeden, alespoň jedna nula) na **úplnou tabulku → logický výraz → schéma hradel**. | 08/09 mají dílčí úlohy, ale ne celý systematický přenos různých zadání do těchto tří navazujících reprezentací v jedné ověřované úloze. | **Č** | U04/V012, U03/V009 | Jedna sjednocující návrhová úloha: student samostatně sestaví tabulku, úsporný výraz, obvod a kontrolní test jiné kombinace. **Na fotografii není celé řešení příkladu 2.15; pokračování očekáváme v další dávce.** |

### Shrnutí významu dávky 03 pro 3. ročník

1. **Není nutné přepisovat učivo hradel od nuly.** Funkce NOT/AND/OR/NAND/NOR/XOR/XNOR a pravdivostní tabulky jsou v tématu 08 didakticky přítomny. Doplňovat potřebujeme *převody reprezentací* a algebraické zákony.
2. **Booleova algebra je povinná součást ŠVP U04, kterou nemáme v potřebné hloubce.** Ze str. 38 vyplývá konkrétní jádro: distributivita, komplementarita, idempotence, dvojitá negace, De Morgan, krátké postupné důkazy. Napojení na kreslení obvodů zvyšuje smysluplnost výuky.
3. **Karnaughovy mapy potřebují systematickou časovou dotaci, nikoliv další jeden informativní odstavec.** Základ: 2 proměnné → 3 proměnné → orientace v mapě 4 proměnných, sousedství přes hrany, skupiny 2/4/8, vlastní zjednodušení a kontrola.
4. **Technické realizace a časování zůstanou propojené.** Zjednodušení logické funkce nezaručuje hazard-free přechodové chování a minimální počet prvků nemusí optimalizovat rychlost.
5. **Katalog všech 16 dvouvstupových funkcí, hazardy, don't-care a plné čtyřproměnné mapy** jsou různé úrovně doplňku/rozšíření. Požadovanou hloubku stanoví samostatný časový audit témat 07–09; ŠVP U04 neukládá doslova memorovat všech 16 funkcí.
6. **Kniha je průvodce, ne nové závazné rozvržení.** Doporučení jsou pouze plán revize. Studentské lekce na webu se tímto záznamem nemění.

### Ediční/odborné poznámky dávky 03

- Učebnice v tab. 2.7 používá pro idempotentní identity \(A+A=A\) a \(A·A=A\) pojmenování „absorpce“. Při přípravě školní verze **výslovně odlišit** idempotenci od absorpce \(A+A·B=A\); souvislost je matematicky skutečná, avšak názvosloví by studenty mohlo zmást.
- Všechny revidované konkrétní identity před publikací samostatně ověřit úplnou tabulkou, nikoliv nekriticky opisovat z fotografií. Zvlášť pozor na pořadí operátorů, délku čar nad výrazy a negované proměnné. Některé složité vzorce na fotografiích mají pro kontrolu příliš drobnou sazbu.
- V knihovních či oborových zdrojích prověřit přesné moderní označení grafických hradlových značek (norma IEC 60617 versus ANSI/IEEE), místo nekritického používání historických popisků.
- Automatické zjednodušení počtu součinových členů není důkaz optimálního fyzického výkonu. Hazard-free návrh, zpoždění, zatížení a bezpečnostní vlastnosti obvodu jsou samostatné nároky.
- Úloha s don't-care na str. 41 předpokládá, že kód 10–15 **nenastává** v uvažovaném funkčním režimu dekadického čítače. Reálný hardware musí mít definované chování i po resetu, poruše či chybném přechodu, pokud tyto stavy mohou nastat.


## 3. Mapa návrhových zásahů do našich témat

| Cíl | Návrh zásahu | Priorita | Proč zde | Stav |
|---|---|---|---|---|
| **Téma 01** | Srovnání mechanizace/automatizace; jedna pojmová mapa; reálné zařízení vs abstraktní schéma/model; průhledný rozdíl ovládání/regulace; dvě cesty informace a materiál/energie | **VYSOKÁ** | Přímo odpovídá U01/V001–V004 a opravuje chybějící základní výklad | **NAVRŽENO, NEPROVEDENO** |
| **Téma 02** | Krátká chronologie automatizace (mlýn → odstředivý regulátor → robot) a kontext R.U.R.; srovnání rigidní/pružné linky na balicí stanici | STŘEDNÍ | Představuje motivaci a reálné aplikace bez přetížení 01 | **NAVRŽENO, NEPROVEDENO** |
| **Témata 03–06** | Ověřit návaznost detailů snímačů, zdrojů signálu/energie, driverů a PLC na obecnou dvojici toků z tématu 01. U 05 vysvětlit tři typy signálu a odlišit analogovou veličinu od modulované nosné; u 06 propojit kontaktní/pneumatické schéma s abstraktní funkcí. | STŘEDNÍ | Zachovat posloupnost od systému ke komponentám a dát smysl fyzikálnímu signálu | **K OVĚŘENÍ** |
| **Téma 07** | Posílit samotný základ Booleovy algebry: logická proměnná, výraz, algebraické zákony a ověřování rovnosti funkcí. | **VYSOKÁ** | ŠVP U04 výslovně obsahuje Booleovu algebru; dnes hlavně 0/1 a AND/OR/NOT | **NAVRŽENO, NEPROVEDENO** |
| **Téma 08** | Zachovat výklad sedmi základních hradlových funkcí; přidat De Morgan jako plnohodnotnou dovednost a převod jednoduchých schémat do NAND-only/NOR-only a kontaktů. Katalog všech 16 funkcí pouze referenčně. | **VYSOKÁ** | Nezatěžovat znovu výkladem již zvládnutých hradel, soustředit se na důkazy ekvivalence a praktické schéma | **NAVRŽENO, NEPROVEDENO** |
| **Téma 09** | Navázat na tabulku oběma kanonickými formami SOP/POS, K-mapami s opravdovým seskupováním (2→3→4 proměnné), překryvy a sousedstvím přes okraje, důkazy ekvivalence a jeden transfer. Don't-care přidat až po základní dovednosti; zachovat sčítačku a dekodér. | **KRITICKÁ, VYŽADUJE SPOLEČNÝ NOVÝ ČASOVÝ NÁVRH 07–09** | Učebnice str. 38–41 přináší systematickou minimalizaci, kterou současný web nenabízí; nelze ji vměstnat jako pouhé 2–3 slidy navíc | **NAVRŽENO, NEPROVEDENO** |
| **Téma 10** | Zachovat již přítomné rozlišení kombinačního a sekvenčního chování, ověřit přenos na stavový příklad. | NÍZKÁ | Základní koncept již učíme | **BEZ NAVRŽENÉ ZMĚNY** |
| **Témata 24–25** | Žádaná/skutečná hodnota, regulovaná a řídicí veličina, regulační odchylka, akční a poruchová veličina, přesná bloková smyčka | **VYSOKÁ při zpracování** | Patří do U13, nejde o další rozsáhlou odbočku úvodu | **NAPLÁNOVÁNO, LEKCE JEN OSNOVA** |
| **Témata 29–30** | Důsledné vysvětlení stabilizační zpětné vazby a hranic modelů, včetně překmitu, kmitání a poruch | **VYSOKÁ při zpracování** | Dynamická regulace a stabilita | **NAPLÁNOVÁNO, LEKCE JEN OSNOVA** |

**Doporučené pořadí prací po dávce 03:** (1) dokončit audit celé kap. 2 za str. 41, včetně sekvenčních systémů, a pokud možno doplnit chybějící str. 24; (2) vyhodnotit povinné mezery podle ŠVP; (3) sestavit a **časově přepočítat všech 9 hodin bloku 07–09** s pravidlem aktivního učení a samostatného výstupu, zachovat sčítačku a dekodér; (4) teprve poté provést společnou revizi lekcí, pracovních listů, testů a PPT; (5) dopracovat regulační terminologii při zpracování 24–30. Žádná úprava schválených 96 hodin bez samostatného kurikulárního rozhodnutí.

## 4. Průběžný příjem dalších fotografií

**Postup při další dávce:**

1. Zjistit skutečné číslo stránky a nadpis kapitoly/oddílu. Pokud něco chybí nebo je nečitelné, označit `NEJISTÉ`, nedoplňovat z paměti.
2. Extrahovat **věcná tvrzení, pojmy, schémata a typické příklady** do nových identifikátorů podle kapitoly. Po dávce 03 pokračovat **K2-24**, **K2-25** atd.; při nové kapitole vytvořit řadu **K3-01**. Nesbírat dlouhé citace ani fotokopie do veřejného repozitáře.
3. Připojit přesné stránky, skutečně vytvořenou výukovou část, stav pokrytí a vazbu k ŠVP. U neexistující lekce napsat **VÝHLED**, ne „pokryto“.
4. Výslovně odlišit **učebnicový doplněk** od povinného výstupu ŠVP, poté navrhnout cílové téma a potřebnou studentskou činnost.
5. U nových tvrzení nebo kreslených schémat ověřit, že neodporují předešlým zápisům. Zachovat historii změn, nepřepisovat stav `P` podle pocitu.
6. Zapsat navrženou didaktickou reakci, nikoli automaticky přepisovat web. Až po odsouhlasení obsahového plánu dělat revizi konkrétních lekcí podle [komplexního auditu](STRUKTURA_LEKCE_3_ROCNIK.md).
7. Zaznamenat rozsah dávky a co ještě není poskytnuto. Nevydávat dokončenou dávku za celou kapitolu.

**Kontrola dávky 01:** fotografie 1–10 = strany 11–20.

**Kontrola dávky 02:** fotografie 1–3 = strany 21–23; fotografie 4–9 = strany 25–30; fotografie 10 navazuje oddílem 2.2.5 a 2.3, pravděpodobně strana 31, ale číslo je mimo záběr. **Strana 24 nebyla dodána.** Kapitola 1 končí na str. 23 kontrolními otázkami, kapitola 2 začíná na str. 25. Dávka 02 neobsahuje všechny části kapitoly 2.

**Kontrola dávky 03:** fotografie 1–10 navazují na oddíl 2.3.1, viditelně označené stránky zahrnují 33, 36, 37; podle pořadí a pokračujících oddílů odpovídají **~32–41**. Některá čísla stránky chybějí mimo záběr, označujeme je proto v tabulce aproximací. Dávka končí začátkem příkladu 2.15 v oddílu 2.5 a nepokrývá celé jeho řešení.

## 5. Přehled přijatých dávek a neověřených rozsahů

| Dávka | Podklad | Rozsah | Pokrytí | Stav |
|---|---|---|---|---|
| **01 / 2026-12-02** | 10 fotografií od uživatele | Kapitola 1, str. 11–20 | K1-01 až K1-18, vazby na 01/02 a výhled na 24–30 | **ZAPSÁNO** |
| **02 / 2026-12-02** | 10 dalších fotografií od uživatele | Kapitola 1, str. 21–23; kapitola 2, str. 25–30 a ~31 | K1-19 až K1-24; K2-01 až K2-09; vazby 01/02, 05–10 a budoucí regulace | **ZAPSÁNO** |
| **03 / 2026-12-02** | 10 dalších fotografií od uživatele | Kapitola 2, pokračování oddílů 2.3–2.5, přibližně str. 32–41 | K2-10 až K2-23; obvodové realizace, Booleovy zákony, K-map minimalizace a don't-care | **ZAPSÁNO** |
| Chybějící stránka | V dávkách není | **Str. 24** | Bez domněnky o jejím obsahu | **NEHODNOCENO** |
| Další | Dosud nedodáno | Pokračování kapitoly 2 za příkladem 2.15 | Pokračovat K2-24 | **ČEKÁ NA PODKLAD** |
| Ostatní kapitoly knihy | Dosud nedodáno | Neznámé | Bez posouzení | **NEHODNOCENO** |

**Průběžný závěr po dávkách 01–03:** První kapitola ukazuje dobrou praktickou základnu informací, řízení a akčních členů, ale vyžaduje dopracování základní terminologie a metodiky modelování. Kapitola 2 nyní přináší **kompletní sadu základních hradel, zákony Booleovy algebry, algebraické zjednodušování, skutečný postup mapové minimalizace včetně skupin přes okraje a dont-care případu**. Největší obsahová mezera je v současných webových tématech **07–09**, přestože hradla v tématu 08 jsou již kvalitně vysvětlena. Při pozdější revizi sestavit z učiva **samostatně prováděný postup od zadání po schéma**, přerozdělit čas bez překročení 96 hodin. **Žádná studentská webová lekce nebyla tímto zápisem změněna.**
