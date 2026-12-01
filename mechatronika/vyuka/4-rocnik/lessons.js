/* 4. ročník · katalog 32 čtyřhodinových výukových témat podle ŠVP 2026/27.
   Status outline: úvodní stránka existuje, plnohodnotných pět částí se teprve připraví. */
window.MER4_COURSE={
  "version": "2026-12-02-svp-mer4-catalog",
  "hours": 128,
  "groups": [
    {
      "id": "A",
      "title": "Mechatronická zařízení, snímače a pohony",
      "subtitle": "Od řídicí jednotky a snímačů k pohonům a ochraně elektroniky",
      "color": "cyan"
    },
    {
      "id": "B",
      "title": "PLC, programování a řízení procesů",
      "subtitle": "Od architektury PLC ke stavovému řízení, ladění a technologickému procesu",
      "color": "blue"
    },
    {
      "id": "C",
      "title": "Komunikace, rozhraní a vizualizace",
      "subtitle": "Sériová komunikace, sběrnice, přenos dat a ovládání HMI",
      "color": "purple"
    },
    {
      "id": "D",
      "title": "Signály a regulace",
      "subtitle": "Časový a frekvenční popis, zpětná vazba a praktické nastavení PID",
      "color": "amber"
    },
    {
      "id": "E",
      "title": "Robotika a autonomní systémy",
      "subtitle": "Od principu manipulátoru po funkční a otestovaný autonomní systém",
      "color": "green"
    }
  ],
  "lessons": [
    {
      "number": 1,
      "id": "TÉMA 01",
      "group": "A",
      "title": "Řídicí systém jako celek a provozní stavy",
      "description": "Výrobní zařízení: informace, energie, akční člen, čidlo, řídicí jednotka.",
      "practice": "Provozní stavy, signalizace a první rozbor rizik; blokové schéma konkrétního stroje.",
      "first": "Výrobní zařízení: informace, energie, akční člen, čidlo, řídicí jednotka.",
      "second": "Provozní stavy, signalizace a první rozbor rizik; blokové schéma konkrétního stroje.",
      "hours": 4,
      "slug": "01",
      "svpUnits": [
        1,
        3
      ],
      "svpOutcomes": [
        1,
        6,
        10
      ],
      "status": "outline"
    },
    {
      "number": 2,
      "id": "TÉMA 02",
      "group": "A",
      "title": "Snímače elektrických a neelektrických veličin",
      "description": "Principy čidel proudu, napětí, teploty, tlaku, polohy a pohybu.",
      "practice": "Porovnání analogového a digitálního výstupu, mezí měření a výběr snímače pro aplikaci.",
      "first": "Principy čidel proudu, napětí, teploty, tlaku, polohy a pohybu.",
      "second": "Porovnání analogového a digitálního výstupu, mezí měření a výběr snímače pro aplikaci.",
      "hours": 4,
      "slug": "02",
      "svpUnits": [
        4
      ],
      "svpOutcomes": [
        11,
        12,
        13
      ],
      "status": "outline"
    },
    {
      "number": 3,
      "id": "TÉMA 03",
      "group": "A",
      "title": "Inteligentní snímače a převodníky",
      "description": "Inteligentní senzor, kalibrace, fyzikální omezení a přepočet signálu.",
      "practice": "Praktická volba snímače s diagnostikou, zapojením a odůvodněním výběru.",
      "first": "Inteligentní senzor, kalibrace, fyzikální omezení a přepočet signálu.",
      "second": "Praktická volba snímače s diagnostikou, zapojením a odůvodněním výběru.",
      "hours": 4,
      "slug": "03",
      "svpUnits": [
        4
      ],
      "svpOutcomes": [
        13,
        14
      ],
      "status": "outline"
    },
    {
      "number": 4,
      "id": "TÉMA 04",
      "group": "A",
      "title": "Spínací prvky, rozhraní a ochrana procesoru",
      "description": "Relé, tranzistorové a polovodičové spínače; oddělení řízení od výkonu.",
      "practice": "Přechodné děje indukční zátěže, potlačení rušení a bezpečný koncept výstupního rozhraní.",
      "first": "Relé, tranzistorové a polovodičové spínače; oddělení řízení od výkonu.",
      "second": "Přechodné děje indukční zátěže, potlačení rušení a bezpečný koncept výstupního rozhraní.",
      "hours": 4,
      "slug": "04",
      "svpUnits": [
        1,
        3
      ],
      "svpOutcomes": [
        1,
        2,
        10
      ],
      "status": "outline"
    },
    {
      "number": 5,
      "id": "TÉMA 05",
      "group": "A",
      "title": "Elektrické pohony: reverzace, otáčky a signalizace",
      "description": "Rozdíly řízení DC, krokových a dalších motorů; řízení směru a rychlosti.",
      "practice": "Programový návrh pohonu, kontrola blokování a zobrazení stavů CHOD, STOP, PORUCHA.",
      "first": "Rozdíly řízení DC, krokových a dalších motorů; řízení směru a rychlosti.",
      "second": "Programový návrh pohonu, kontrola blokování a zobrazení stavů CHOD, STOP, PORUCHA.",
      "hours": 4,
      "slug": "05",
      "svpUnits": [
        1
      ],
      "svpOutcomes": [
        1,
        3,
        6
      ],
      "status": "outline"
    },
    {
      "number": 6,
      "id": "TÉMA 06",
      "group": "A",
      "title": "Pokročilé mikrořadiče a bezpečný návrh",
      "description": "Architektura a typové řady procesorů/MCU; porovnání I/O, paměti, časování.",
      "practice": "Výběr vhodného procesoru a vývojového prostředí; bezpečnost SW/HW, testovací scénář.",
      "first": "Architektura a typové řady procesorů/MCU; porovnání I/O, paměti, časování.",
      "second": "Výběr vhodného procesoru a vývojového prostředí; bezpečnost SW/HW, testovací scénář.",
      "hours": 4,
      "slug": "06",
      "svpUnits": [
        2,
        3
      ],
      "svpOutcomes": [
        7,
        8,
        9,
        10
      ],
      "status": "outline"
    },
    {
      "number": 7,
      "id": "TÉMA 07",
      "group": "B",
      "title": "Programovatelný automat: architektura a I/O",
      "description": "Typy PLC, procesor, napájení, vstupní a výstupní jednotky.",
      "practice": "Blokové schéma PLC a návrh mapy vstupů a výstupů modelového stroje.",
      "first": "Typy PLC, procesor, napájení, vstupní a výstupní jednotky.",
      "second": "Blokové schéma PLC a návrh mapy vstupů a výstupů modelového stroje.",
      "hours": 4,
      "slug": "07",
      "svpUnits": [
        5
      ],
      "svpOutcomes": [
        15,
        17
      ],
      "status": "outline"
    },
    {
      "number": 8,
      "id": "TÉMA 08",
      "group": "B",
      "title": "Pracovní cyklus, režimy a paměti PLC",
      "description": "Cyklus načti–vyhodnoť–zapiš; RUN/STOP a provozní režimy.",
      "practice": "Systémové a uživatelské registry, retence a kontrola stavu při restartu.",
      "first": "Cyklus načti–vyhodnoť–zapiš; RUN/STOP a provozní režimy.",
      "second": "Systémové a uživatelské registry, retence a kontrola stavu při restartu.",
      "hours": 4,
      "slug": "08",
      "svpUnits": [
        5,
        16
      ],
      "svpOutcomes": [
        16,
        18,
        33,
        34
      ],
      "status": "outline"
    },
    {
      "number": 9,
      "id": "TÉMA 09",
      "group": "B",
      "title": "Vývojové prostředí PLC a logické instrukce",
      "description": "Projekt PLC, proměnné a instrukce AND, OR, NOT, XOR včetně negací.",
      "practice": "Ověření jednoduchého programu ve vývojovém prostředí a kontrola výstupů.",
      "first": "Projekt PLC, proměnné a instrukce AND, OR, NOT, XOR včetně negací.",
      "second": "Ověření jednoduchého programu ve vývojovém prostředí a kontrola výstupů.",
      "hours": 4,
      "slug": "09",
      "svpUnits": [
        6,
        7,
        16
      ],
      "svpOutcomes": [
        19,
        21,
        35,
        37
      ],
      "status": "outline"
    },
    {
      "number": 10,
      "id": "TÉMA 10",
      "group": "B",
      "title": "LAD, FBD a MNEMO: různé zápisy stejné logiky",
      "description": "Od pravdivostní tabulky k žebříčku a grafickým funkčním blokům.",
      "practice": "Přepis do dostupné mnemotechnické reprezentace, srovnání a test shody.",
      "first": "Od pravdivostní tabulky k žebříčku a grafickým funkčním blokům.",
      "second": "Přepis do dostupné mnemotechnické reprezentace, srovnání a test shody.",
      "hours": 4,
      "slug": "10",
      "svpUnits": [
        6,
        7,
        16
      ],
      "svpOutcomes": [
        19,
        20,
        21,
        37
      ],
      "status": "outline"
    },
    {
      "number": 11,
      "id": "TÉMA 11",
      "group": "B",
      "title": "START/STOP, blokování a provozní podmínky",
      "description": "Stavová logika, tlačítka a blokování protichůdných povelů.",
      "practice": "Samostatný návrh ovládání, test výpadku napájení a posouzení bezpečnosti.",
      "first": "Stavová logika, tlačítka a blokování protichůdných povelů.",
      "second": "Samostatný návrh ovládání, test výpadku napájení a posouzení bezpečnosti.",
      "hours": 4,
      "slug": "11",
      "svpUnits": [
        3,
        7,
        12
      ],
      "svpOutcomes": [
        10,
        20,
        22,
        28
      ],
      "status": "outline"
    },
    {
      "number": 12,
      "id": "TÉMA 12",
      "group": "B",
      "title": "Časovače PLC a řízení časových dějů",
      "description": "TON, TOF, impulsní funkce a časově závislé procesy.",
      "practice": "Naprogramování a test časové posloupnosti včetně přerušení a změny vstupu.",
      "first": "TON, TOF, impulsní funkce a časově závislé procesy.",
      "second": "Naprogramování a test časové posloupnosti včetně přerušení a změny vstupu.",
      "hours": 4,
      "slug": "12",
      "svpUnits": [
        8,
        15
      ],
      "svpOutcomes": [
        23,
        32
      ],
      "status": "outline"
    },
    {
      "number": 13,
      "id": "TÉMA 13",
      "group": "B",
      "title": "Čítače PLC a zákmit tlačítek",
      "description": "CTU/CTD, předvolba, hrany vstupu a reset čítače.",
      "practice": "Měření či simulace zákmitu, filtrace a počítání výrobků bez dvojího započtení.",
      "first": "CTU/CTD, předvolba, hrany vstupu a reset čítače.",
      "second": "Měření či simulace zákmitu, filtrace a počítání výrobků bez dvojího započtení.",
      "hours": 4,
      "slug": "13",
      "svpUnits": [
        11,
        12
      ],
      "svpOutcomes": [
        27,
        28
      ],
      "status": "outline"
    },
    {
      "number": 14,
      "id": "TÉMA 14",
      "group": "B",
      "title": "Registry, bitové masky a vektorové signály",
      "description": "Systémové a uživatelské registry, práce s bitovými poli a maskami.",
      "practice": "Sdružené logické operace nad vektory/kanály a ukázka vícerozměrných signálových dat.",
      "first": "Systémové a uživatelské registry, práce s bitovými poli a maskami.",
      "second": "Sdružené logické operace nad vektory/kanály a ukázka vícerozměrných signálových dat.",
      "hours": 4,
      "slug": "14",
      "svpUnits": [
        9,
        16
      ],
      "svpOutcomes": [
        24,
        25,
        34
      ],
      "status": "outline"
    },
    {
      "number": 15,
      "id": "TÉMA 15",
      "group": "B",
      "title": "Analogové a digitální vstupy/výstupy, AD a DA",
      "description": "Měření napětí, škálování analogového vstupu, rozlišení A/D a D/A převodu.",
      "practice": "Simulace vzorkování, kvantování a rekonstrukce, ověření chyby převodu.",
      "first": "Měření napětí, škálování analogového vstupu, rozlišení A/D a D/A převodu.",
      "second": "Simulace vzorkování, kvantování a rekonstrukce, ověření chyby převodu.",
      "hours": 4,
      "slug": "15",
      "svpUnits": [
        10,
        16
      ],
      "svpOutcomes": [
        26,
        34
      ],
      "status": "outline"
    },
    {
      "number": 16,
      "id": "TÉMA 16",
      "group": "B",
      "title": "PLC algoritmy a stavové automaty",
      "description": "Vývojový diagram, stavová sekvence a reakce na časové podmínky.",
      "practice": "Program středně složitého řízení se stavem, přechody a testy mezních stavů.",
      "first": "Vývojový diagram, stavová sekvence a reakce na časové podmínky.",
      "second": "Program středně složitého řízení se stavem, přechody a testy mezních stavů.",
      "hours": 4,
      "slug": "16",
      "svpUnits": [
        7,
        15,
        16
      ],
      "svpOutcomes": [
        20,
        22,
        32,
        36
      ],
      "status": "outline"
    },
    {
      "number": 17,
      "id": "TÉMA 17",
      "group": "B",
      "title": "Řízení technologického procesu v reálném čase",
      "description": "Model dopravníku, semaforu nebo výtahu; časování a vzájemné vazby.",
      "practice": "Programové ověření sekvence, poruchových stavů a chování při ztrátě signálu.",
      "first": "Model dopravníku, semaforu nebo výtahu; časování a vzájemné vazby.",
      "second": "Programové ověření sekvence, poruchových stavů a chování při ztrátě signálu.",
      "hours": 4,
      "slug": "17",
      "svpUnits": [
        7,
        15,
        16
      ],
      "svpOutcomes": [
        22,
        32,
        36
      ],
      "status": "outline"
    },
    {
      "number": 18,
      "id": "TÉMA 18",
      "group": "B",
      "title": "Ladění a spolehlivost PLC programu",
      "description": "Online diagnostika, režimy, sledování registrů, ladění projektu.",
      "practice": "Optimalizace, ošetření chyb a dokumentace ověřeného programu i bezpečných omezení.",
      "first": "Online diagnostika, režimy, sledování registrů, ladění projektu.",
      "second": "Optimalizace, ošetření chyb a dokumentace ověřeného programu i bezpečných omezení.",
      "hours": 4,
      "slug": "18",
      "svpUnits": [
        3,
        7,
        16
      ],
      "svpOutcomes": [
        10,
        21,
        22,
        33,
        35,
        37
      ],
      "status": "outline"
    },
    {
      "number": 19,
      "id": "TÉMA 19",
      "group": "C",
      "title": "Synchronní a asynchronní přenos dat",
      "description": "Rámec zprávy, taktování, přenosové chyby a interpretace dat.",
      "practice": "Praktický návrh přenosu hodnoty ze snímače do řídicí jednotky.",
      "first": "Rámec zprávy, taktování, přenosové chyby a interpretace dat.",
      "second": "Praktický návrh přenosu hodnoty ze snímače do řídicí jednotky.",
      "hours": 4,
      "slug": "19",
      "svpUnits": [
        13,
        14
      ],
      "svpOutcomes": [
        29,
        31
      ],
      "status": "outline"
    },
    {
      "number": 20,
      "id": "TÉMA 20",
      "group": "C",
      "title": "UART/USART a průmyslové sériové linky",
      "description": "UART a USART; rozdíly logické komunikace a RS-232, RS-422, RS-485.",
      "practice": "Nastavení rychlosti, rámce a diagnostika chyby při komunikaci dvou zařízení.",
      "first": "UART a USART; rozdíly logické komunikace a RS-232, RS-422, RS-485.",
      "second": "Nastavení rychlosti, rámce a diagnostika chyby při komunikaci dvou zařízení.",
      "hours": 4,
      "slug": "20",
      "svpUnits": [
        14
      ],
      "svpOutcomes": [
        29,
        31
      ],
      "status": "outline"
    },
    {
      "number": 21,
      "id": "TÉMA 21",
      "group": "C",
      "title": "I²C, SPI, Dallas a paralelní rozhraní",
      "description": "Porovnání I²C/TWI, SPI, Dallas/1-Wire a paralelních portů.",
      "practice": "Připojení nebo simulace periferie, kontrola adresování, hodin a dat.",
      "first": "Porovnání I²C/TWI, SPI, Dallas/1-Wire a paralelních portů.",
      "second": "Připojení nebo simulace periferie, kontrola adresování, hodin a dat.",
      "hours": 4,
      "slug": "21",
      "svpUnits": [
        5,
        14
      ],
      "svpOutcomes": [
        17,
        29,
        31
      ],
      "status": "outline"
    },
    {
      "number": 22,
      "id": "TÉMA 22",
      "group": "C",
      "title": "Zobrazování, HMI a komunikace s obsluhou",
      "description": "Displej, stavové prvky a přenos naměřených hodnot; synchronní/asynchronní zprávy.",
      "practice": "Aplikace zobrazení CHOD/STOP/PORUCHA, rozhraní obsluhy a diagnostika ztráty dat.",
      "first": "Displej, stavové prvky a přenos naměřených hodnot; synchronní/asynchronní zprávy.",
      "second": "Aplikace zobrazení CHOD/STOP/PORUCHA, rozhraní obsluhy a diagnostika ztráty dat.",
      "hours": 4,
      "slug": "22",
      "svpUnits": [
        1,
        13
      ],
      "svpOutcomes": [
        6,
        29,
        30
      ],
      "status": "outline"
    },
    {
      "number": 23,
      "id": "TÉMA 23",
      "group": "D",
      "title": "Signály v čase, derivace a integrál",
      "description": "Časové funkce, změna signálu, rychlost změny a souhrn v čase.",
      "practice": "Grafické a výpočtové příklady derivace/integrálu v řízení a práce s vektorem hodnot.",
      "first": "Časové funkce, změna signálu, rychlost změny a souhrn v čase.",
      "second": "Grafické a výpočtové příklady derivace/integrálu v řízení a práce s vektorem hodnot.",
      "hours": 4,
      "slug": "23",
      "svpUnits": [
        9,
        18
      ],
      "svpOutcomes": [
        25,
        42
      ],
      "status": "outline"
    },
    {
      "number": 24,
      "id": "TÉMA 24",
      "group": "D",
      "title": "Frekvenční oblast, Fourier a Laplace",
      "description": "Spektrum harmonického a složeného signálu; smysl Fourierovy transformace.",
      "practice": "Význam Laplaceovy transformace pro dynamický model; souvislost se vzorkováním a aliasingem.",
      "first": "Spektrum harmonického a složeného signálu; smysl Fourierovy transformace.",
      "second": "Význam Laplaceovy transformace pro dynamický model; souvislost se vzorkováním a aliasingem.",
      "hours": 4,
      "slug": "24",
      "svpUnits": [
        10,
        18
      ],
      "svpOutcomes": [
        26,
        42
      ],
      "status": "outline"
    },
    {
      "number": 25,
      "id": "TÉMA 25",
      "group": "D",
      "title": "Regulační smyčka, soustava a její parametry",
      "description": "Zpětná vazba, regulátor, regulovaná veličina, porucha a blokové schéma.",
      "practice": "Určení zesílení, časové konstanty a požadavků pro konkrétní model soustavy.",
      "first": "Zpětná vazba, regulátor, regulovaná veličina, porucha a blokové schéma.",
      "second": "Určení zesílení, časové konstanty a požadavků pro konkrétní model soustavy.",
      "hours": 4,
      "slug": "25",
      "svpUnits": [
        1,
        16
      ],
      "svpOutcomes": [
        4,
        5,
        38
      ],
      "status": "outline"
    },
    {
      "number": 26,
      "id": "TÉMA 26",
      "group": "D",
      "title": "Regulátory P, PI, PD a PID a jejich nastavování",
      "description": "Vliv P, I a D složek, ustálená chyba, překmit a rychlost odezvy.",
      "practice": "Návrh parametrů PID pro konkrétní jednoduchý proces a porovnání reakcí.",
      "first": "Vliv P, I a D složek, ustálená chyba, překmit a rychlost odezvy.",
      "second": "Návrh parametrů PID pro konkrétní jednoduchý proces a porovnání reakcí.",
      "hours": 4,
      "slug": "26",
      "svpUnits": [
        1,
        16
      ],
      "svpOutcomes": [
        5,
        38
      ],
      "status": "outline"
    },
    {
      "number": 27,
      "id": "TÉMA 27",
      "group": "D",
      "title": "Číslicová regulace a PLC v uzavřené smyčce",
      "description": "Vzorkovací perioda, analogová I/O, omezení aktuátoru a řízení v reálném čase.",
      "practice": "Implementace nebo simulace PID, ladění, test poruch a obhajoba nastavení.",
      "first": "Vzorkovací perioda, analogová I/O, omezení aktuátoru a řízení v reálném čase.",
      "second": "Implementace nebo simulace PID, ladění, test poruch a obhajoba nastavení.",
      "hours": 4,
      "slug": "27",
      "svpUnits": [
        10,
        13,
        16
      ],
      "svpOutcomes": [
        26,
        29,
        36,
        38
      ],
      "status": "outline"
    },
    {
      "number": 28,
      "id": "TÉMA 28",
      "group": "E",
      "title": "Robotika: druhy robotů, kinematika a použití",
      "description": "Průmyslový robot, manipulátor a autonomní systém; typy konstrukcí.",
      "practice": "Základní kinematika, pracovní prostor a volba robotického řešení pro úlohu.",
      "first": "Průmyslový robot, manipulátor a autonomní systém; typy konstrukcí.",
      "second": "Základní kinematika, pracovní prostor a volba robotického řešení pro úlohu.",
      "hours": 4,
      "slug": "28",
      "svpUnits": [
        17
      ],
      "svpOutcomes": [
        39,
        40
      ],
      "status": "outline"
    },
    {
      "number": 29,
      "id": "TÉMA 29",
      "group": "E",
      "title": "Chapadla, senzory a řízení robota",
      "description": "Koncové efektory, akční členy, vstupy/výstupy a zpětná vazba.",
      "practice": "Volba chapadla, snímačů a jednoduché řídicí architektury robota.",
      "first": "Koncové efektory, akční členy, vstupy/výstupy a zpětná vazba.",
      "second": "Volba chapadla, snímačů a jednoduché řídicí architektury robota.",
      "hours": 4,
      "slug": "29",
      "svpUnits": [
        4,
        17
      ],
      "svpOutcomes": [
        14,
        40,
        41
      ],
      "status": "outline"
    },
    {
      "number": 30,
      "id": "TÉMA 30",
      "group": "E",
      "title": "Grafické programování autonomního systému",
      "description": "Programovací bloky, algoritmus robota, stavy a rozhodování podle snímačů.",
      "practice": "Sestavení a základní oživení jednoduchého autonomního systému.",
      "first": "Programovací bloky, algoritmus robota, stavy a rozhodování podle snímačů.",
      "second": "Sestavení a základní oživení jednoduchého autonomního systému.",
      "hours": 4,
      "slug": "30",
      "svpUnits": [
        15,
        17
      ],
      "svpOutcomes": [
        32,
        39,
        41
      ],
      "status": "outline"
    },
    {
      "number": 31,
      "id": "TÉMA 31",
      "group": "E",
      "title": "Integrovaný autonomní projekt: realizace",
      "description": "Propojení snímačů, I/O, pohonů a programového řízení v jednom zařízení.",
      "practice": "Realizace, dokumentace a bezpečnostní kontrola autonomního systému.",
      "first": "Propojení snímačů, I/O, pohonů a programového řízení v jednom zařízení.",
      "second": "Realizace, dokumentace a bezpečnostní kontrola autonomního systému.",
      "hours": 4,
      "slug": "31",
      "svpUnits": [
        3,
        16,
        17
      ],
      "svpOutcomes": [
        10,
        36,
        41
      ],
      "status": "outline"
    },
    {
      "number": 32,
      "id": "TÉMA 32",
      "group": "E",
      "title": "Oživení, ladění a obhajoba autonomního projektu",
      "description": "Ověření hraničních situací, poruch, spolehlivosti a pohybu robota.",
      "practice": "Obhajoba projektu, shrnutí návaznosti na ŠVP a cílené maturitní opakování.",
      "first": "Ověření hraničních situací, poruch, spolehlivosti a pohybu robota.",
      "second": "Obhajoba projektu, shrnutí návaznosti na ŠVP a cílené maturitní opakování.",
      "hours": 4,
      "slug": "32",
      "svpUnits": [
        3,
        16,
        17
      ],
      "svpOutcomes": [
        10,
        36,
        41
      ],
      "status": "outline"
    }
  ]
};
