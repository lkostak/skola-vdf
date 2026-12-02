# Registr pokrytí učebnice · Automatizace a automatizační technika

**První záznam:** 2. prosince 2026  
**Stav:** PRŮBĚŽNÝ · zpracovány **pouze vyfotografované strany 11–20**. Nejde o audit celé knihy ani o potvrzení, že studenti látku absolvovali nebo ovládají.  
**Zaměření:** Mechatronika a robotika · **3. ročník** · výukový portál `lkostak/skola-vdf`  
**Výchozí kapitola:** 1 · *Minulost a současnost automatizace*, kapitola je na fotografii připsána **doc. Ing. Branislavu Lackovi, CSc.**  
**Bibliografické mezery:** úplný titulní list, nakladatelství, rok, vydání a obsah celé knihy ještě nebyly dodány. Nedoplňovat odhadem.  
**Důkaz pramene:** deset uživatelem poskytnutých fotografií tištěných stran s číslováním 11–20; obrazy a delší pasáže z knihy **nepřepisujeme a nepublikujeme** v GitHubu, registr uchovává jen věcnou mapu a vlastní stručné parafráze.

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

**Zkontrolované materiály:** [téma 01](../../mechatronika/vyuka/3-rocnik/01/) (výklad, studijní materiál, pracovní list, test), [téma 02](../../mechatronika/vyuka/3-rocnik/02/) (stejné čtyři části), jejich [učitelské přípravy 01](VY_3_01_2026_27.md) a [02](VY_3_02_2026_27.md), [tematický plán](TP_3_ROCNIK_2026_27.md) a [registr ŠVP](../kurikulum/VYSTUPY_3_ROCNIK.md). Laboratorní scény 01/02 jsou v přípravách popsány; zde nebyly znovu detailně funkčně testovány. Stav ostatních lekcí neuvažovat jako automaticky ověřený.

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

## 3. Mapa návrhových zásahů do našich témat

| Cíl | Návrh zásahu | Priorita | Proč zde | Stav |
|---|---|---|---|---|
| **Téma 01** | Srovnání mechanizace/automatizace; jedna pojmová mapa; reálné zařízení vs abstraktní schéma/model; průhledný rozdíl ovládání/regulace; dvě cesty informace a materiál/energie | **VYSOKÁ** | Přímo odpovídá U01/V001–V004 a opravuje chybějící základní výklad | **NAVRŽENO, NEPROVEDENO** |
| **Téma 02** | Krátká chronologie automatizace (mlýn → odstředivý regulátor → robot) a kontext R.U.R.; srovnání rigidní/pružné linky na balicí stanici | STŘEDNÍ | Představuje motivaci a reálné aplikace bez přetížení 01 | **NAVRŽENO, NEPROVEDENO** |
| **Témata 03–06** | Ověřit návaznost detailů snímačů, zdrojů signálu/energie, driverů a PLC na obecnou dvojici toků z tématu 01 | STŘEDNÍ | Zachovat dobrou posloupnost od celku k součástem | **K OVĚŘENÍ** |
| **Témata 24–25** | Žádaná/skutečná hodnota, regulovaná a řídicí veličina, regulační odchylka, akční a poruchová veličina, přesná bloková smyčka | **VYSOKÁ při zpracování** | Patří do U13, nejde o další rozsáhlou odbočku úvodu | **NAPLÁNOVÁNO, LEKCE JEN OSNOVA** |
| **Témata 29–30** | Důsledné vysvětlení stabilizační zpětné vazby a hranic modelů, včetně překmitu, kmitání a poruch | **VYSOKÁ při zpracování** | Dynamická regulace a stabilita | **NAPLÁNOVÁNO, LEKCE JEN OSNOVA** |

**Doporučené pořadí prací:** (1) dokončit audit první kapitoly knihy, (2) sestavit souhrnný seznam **povinných** mezer vůči ŠVP, (3) upravit v případě potřeby úvodní lekce 01/02 bez nafukování 135minutového bloku, (4) přenést odbornou terminologii do připravovaných 24–25 a dynamiku 29–30. Jiná povinná témata nepřesouvat bez nové kontroly kurikulární návaznosti.

## 4. Průběžný příjem dalších fotografií

**Postup při další dávce:**

1. Zjistit skutečné číslo stránky a nadpis kapitoly/oddílu. Pokud něco chybí nebo je nečitelné, označit `NEJISTÉ`, nedoplňovat z paměti.
2. Extrahovat **věcná tvrzení, pojmy, schémata a typické příklady** do nových identifikátorů `K1-19`, `K1-20` atd. Nesbírat dlouhé citace ani fotokopie do veřejného repozitáře.
3. Připojit přesné stránky, skutečně vytvořenou výukovou část, stav pokrytí a vazbu k ŠVP. U neexistující lekce napsat **VÝHLED**, ne „pokryto“.
4. Výslovně odlišit **učebnicový doplněk** od povinného výstupu ŠVP, poté navrhnout cílové téma a potřebnou studentskou činnost.
5. U nových tvrzení nebo kreslených schémat ověřit, že neodporují předešlým zápisům. Zachovat historii změn, nepřepisovat stav `P` podle pocitu.
6. Zapsat navrženou didaktickou reakci, nikoli automaticky přepisovat web. Až po odsouhlasení obsahového plánu dělat revizi konkrétních lekcí podle [komplexního auditu](STRUKTURA_LEKCE_3_ROCNIK.md).
7. Zaznamenat rozsah dávky a co ještě není poskytnuto. Nevydávat dokončenou dávku za celou kapitolu.

**Kontrola dávky 01:** foto 1 = str. 11, foto 2 = str. 12, foto 3 = str. 13, foto 4 = str. 14, foto 5 = str. 15, foto 6 = str. 16, foto 7 = str. 17, foto 8 = str. 18, foto 9 = str. 19, foto 10 = str. 20. **Kapitola pokračuje.**

## 5. Přehled přijatých dávek a neověřených rozsahů

| Dávka | Podklad | Rozsah | Pokrytí | Stav |
|---|---|---|---|---|
| **01 / 2026-12-02** | 10 fotografií od uživatele | Kapitola 1, str. 11–20 | K1-01 až K1-18, vazby na 01/02 a výhled na 24–30 | **ZAPSÁNO** |
| Další | Dosud nedodáno | Strany od 21 / pokračování kapitoly 1, přesné číslo kapitoly na konci neznáme | Bude doplněno | **ČEKÁ NA PODKLAD** |
| Ostatní kapitoly knihy | Dosud nedodáno | Neznámé | Bez posouzení | **NEHODNOCENO** |

**Průběžný závěr dávky 01:** Stránky 11–20 ukázaly velmi dobré pokrytí praktického řetězce snímač → řídicí jednotka → pohon, toku informace a energie a základního rozdílu ovládání/regulace. Nejviditelnějšími mezerami jsou **systematická terminologie mechanizace/automatizace, pružnost a stupeň automatizace, výklad reálný systém vs model** a souvislý historický kontext. Úplná nomenklatura regulační smyčky patří až do plánovaných témat 24–25. **Žádná lekce nebyla tímto zápisem změněna.**
