# Mechatronika a robotika · 4. ročník · 5 oblastí, 64 dvojhodin

**Verze:** 3. prosince 2026 · **Stav: NÁVRH TEMATICKÉHO PLÁNU K REVIZI.** Tento dokument je návrhem rozvržení učiva pro školní rok 2026/27. Není úředně schváleným školním tematickým plánem, výkazem odučených hodin ani dokladem zvládnutí ŠVP.

## Princip

Navazujeme na koncepci [3. ročníku](TP_3_ROCNIK_2026_27.md): **skutečný technický problém → pochopení principu → vlastní návrh/program → ověření → vysvětlení výsledku**. Ve 4. ročníku se přechází od izolovaných prvků ke složitějším řízeným zařízením. Pět oblastí vytváří cestu **mechatronické rozhraní a pohony → PLC a řídicí programy → komunikace a zobrazování → regulace → robotika a autonomní systém**.

- **Primární podklad:** [ŠVP Elektrotechnika – Mechatronika 2024](https://www.skolavdf.cz/file/1942y5b91jst1qyxttb3iglh5n47w2by/svp-ele-2024.pdf?v=251017013451), předmět Mechatronika a robotika, **4. ročník, 128 vyučovacích hodin**, PDF str. 479–482. Původní škola/obor/verze viz [evidence ŠVP](../kurikulum/README.md).
- **Úplný inventář:** [42 doslovných výstupů a 18 tematických bloků](../kurikulum/VYSTUPY_4_ROCNIK.md). ID `MER4-Vxxx` a `MER4-Uxx` jsou naše interní identifikátory, nikoli oficiální čísla ŠVP.
- **Rozvrhové zadání:** **2 × 2 vyučovací hodiny týdně**, tj. 4 × 45 minut týdně. Nominalizujeme **64 dvouhodin × 2 vyučovací hodiny = 128 vyučovacích hodin**. Dvě sousední dvojhodiny tvoří jedno ze 32 čtyřhodinových výukových témat a každé téma má dvě části (90 + 90 minut, s přestávkami podle rozvrhu).
- **Kalendář maturity:** 32 čtyřhodinových bloků je plánovací rozdělení roční hodinové dotace ŠVP, nikoli ověření, že ve školním roce 2026/27 bude před ukončením výuky maturantů skutečně 32 plně odučitelných týdnů. Přesná data, praxe, svátky, akce školy a termín poslední výuky je nutné doplnit z rozvrhu a školního kalendáře; nelze slibovat uskutečnění 128 hodin bez jejich kontroly.
- **Návaznost na maturitu:** [pracovní matice výuka–ŠVP–maturita](../kurikulum/PLAN_NAVAZNOSTI.md). Pracovní čísla maturitních okruhů v matici nejsou náhradou oficiálních maturitních zadání. Maturitní přípravu nezařazujeme na úkor předepsaného učiva.
- **Výuka a dostupné prostředky:** PLC, mikrořadiče, elektronické pohony a robotické stavebnice jsou možnými prostředky; konkrétní platformu (např. LOGO!, S7, Mosaic, Arduino a školní robotické sestavy) určujeme při tvorbě jednotlivé lekce podle dostupného vybavení. Žádné téma nezávisí pouze na jedné značce nebo modelu.

## Tematické oblasti

| Oblast | Čtyřhodinová témata | Dvojhodiny (2 × 45 min) | Rozsah |
|---|---|---|---:|
| **A. Mechatronická zařízení, snímače a pohony** | 01–06 | 01–12 | 24 h |
| **B. PLC, programování a řízení procesů** | 07–18 | 13–36 | 48 h |
| **C. Komunikace, rozhraní a vizualizace** | 19–22 | 37–44 | 16 h |
| **D. Signály a regulace** | 23–27 | 45–54 | 20 h |
| **E. Robotika a autonomní systémy** | 28–32 | 55–64 | 20 h |
| **Celkem** | **01–32** | **01–64** | **128 h** |

## Rozpis po oblastech a jednotlivých dvojhodinách

**Plánovací jednotka:** jedna dvojhodina = 2 × 45 min = 90 minut. Číslo **D01–D64** označuje pořadí vyučovacích dvojhodin v roce; číslo **T01–T32** je původní čtyřhodinové výukové téma (dva navazující bloky). Každá dvojhodina má vlastní obsah převzatý z původního plánu. Vazby `Uxx` a `Vxxx` se vztahují **k celému tématu T**, nikoli automaticky k prokázanému splnění výstupu v každé jeho polovině.

Školní rozvrh uvádí **2 dvojhodiny týdně**, ale zde uvedená pořadová čísla nejsou závazné kalendářní termíny. Návaznost na konkrétní týdny je třeba ověřit vzhledem k maturitám, praxím, svátkům a akcím školy.

### Oblast A · Mechatronická zařízení, snímače a pohony (12 dvojhodin, 24 h)

| Dvojhodina | Výukové téma | Část | Obsah 2 × 45 min | ŠVP vazby celého tématu |
|---|---|:---:|---|---|
| **D01** | [T01 · Řídicí systém jako celek a provozní stavy](../../mechatronika/vyuka/4-rocnik/01/) | 1/2 | Výrobní zařízení: informace, energie, akční člen, čidlo, řídicí jednotka. | U01, U03, V001, V006, V010 |
| **D02** | [T01 · Řídicí systém jako celek a provozní stavy](../../mechatronika/vyuka/4-rocnik/01/) | 2/2 | Provozní stavy, signalizace a první rozbor rizik; blokové schéma konkrétního stroje. | U01, U03, V001, V006, V010 |
| **D03** | [T02 · Snímače elektrických a neelektrických veličin](../../mechatronika/vyuka/4-rocnik/02/) | 1/2 | Principy čidel proudu, napětí, teploty, tlaku, polohy a pohybu. | U04, V011, V012, V013 |
| **D04** | [T02 · Snímače elektrických a neelektrických veličin](../../mechatronika/vyuka/4-rocnik/02/) | 2/2 | Porovnání analogového a digitálního výstupu, mezí měření a výběr snímače pro aplikaci. | U04, V011, V012, V013 |
| **D05** | [T03 · Inteligentní snímače a převodníky](../../mechatronika/vyuka/4-rocnik/03/) | 1/2 | Inteligentní senzor, kalibrace, fyzikální omezení a přepočet signálu. | U04, V013, V014 |
| **D06** | [T03 · Inteligentní snímače a převodníky](../../mechatronika/vyuka/4-rocnik/03/) | 2/2 | Praktická volba snímače s diagnostikou, zapojením a odůvodněním výběru. | U04, V013, V014 |
| **D07** | [T04 · Spínací prvky, rozhraní a ochrana procesoru](../../mechatronika/vyuka/4-rocnik/04/) | 1/2 | Relé, tranzistorové a polovodičové spínače; oddělení řízení od výkonu. | U01, U03, V001, V002, V010 |
| **D08** | [T04 · Spínací prvky, rozhraní a ochrana procesoru](../../mechatronika/vyuka/4-rocnik/04/) | 2/2 | Přechodné děje indukční zátěže, potlačení rušení a bezpečný koncept výstupního rozhraní. | U01, U03, V001, V002, V010 |
| **D09** | [T05 · Elektrické pohony: reverzace, otáčky a signalizace](../../mechatronika/vyuka/4-rocnik/05/) | 1/2 | Rozdíly řízení DC, krokových a dalších motorů; řízení směru a rychlosti. | U01, V001, V003, V006 |
| **D10** | [T05 · Elektrické pohony: reverzace, otáčky a signalizace](../../mechatronika/vyuka/4-rocnik/05/) | 2/2 | Programový návrh pohonu, kontrola blokování a zobrazení stavů CHOD, STOP, PORUCHA. | U01, V001, V003, V006 |
| **D11** | [T06 · Pokročilé mikrořadiče a bezpečný návrh](../../mechatronika/vyuka/4-rocnik/06/) | 1/2 | Architektura a typové řady procesorů/MCU; porovnání I/O, paměti, časování. | U02, U03, V007, V008, V009, V010 |
| **D12** | [T06 · Pokročilé mikrořadiče a bezpečný návrh](../../mechatronika/vyuka/4-rocnik/06/) | 2/2 | Výběr vhodného procesoru a vývojového prostředí; bezpečnost SW/HW, testovací scénář. | U02, U03, V007, V008, V009, V010 |

### Oblast B · PLC, programování a řízení procesů (24 dvojhodin, 48 h)

| Dvojhodina | Výukové téma | Část | Obsah 2 × 45 min | ŠVP vazby celého tématu |
|---|---|:---:|---|---|
| **D13** | [T07 · Programovatelný automat: architektura a I/O](../../mechatronika/vyuka/4-rocnik/07/) | 1/2 | Typy PLC, procesor, napájení, vstupní a výstupní jednotky. | U05, V015, V017 |
| **D14** | [T07 · Programovatelný automat: architektura a I/O](../../mechatronika/vyuka/4-rocnik/07/) | 2/2 | Blokové schéma PLC a návrh mapy vstupů a výstupů modelového stroje. | U05, V015, V017 |
| **D15** | [T08 · Pracovní cyklus, režimy a paměti PLC](../../mechatronika/vyuka/4-rocnik/08/) | 1/2 | Cyklus načti–vyhodnoť–zapiš; RUN/STOP a provozní režimy. | U05, U16, V016, V018, V033, V034 |
| **D16** | [T08 · Pracovní cyklus, režimy a paměti PLC](../../mechatronika/vyuka/4-rocnik/08/) | 2/2 | Systémové a uživatelské registry, retence a kontrola stavu při restartu. | U05, U16, V016, V018, V033, V034 |
| **D17** | [T09 · Vývojové prostředí PLC a logické instrukce](../../mechatronika/vyuka/4-rocnik/09/) | 1/2 | Projekt PLC, proměnné a instrukce AND, OR, NOT, XOR včetně negací. | U06, U07, U16, V019, V021, V035, V037 |
| **D18** | [T09 · Vývojové prostředí PLC a logické instrukce](../../mechatronika/vyuka/4-rocnik/09/) | 2/2 | Ověření jednoduchého programu ve vývojovém prostředí a kontrola výstupů. | U06, U07, U16, V019, V021, V035, V037 |
| **D19** | [T10 · LAD, FBD a MNEMO: různé zápisy stejné logiky](../../mechatronika/vyuka/4-rocnik/10/) | 1/2 | Od pravdivostní tabulky k žebříčku a grafickým funkčním blokům. | U06, U07, U16, V019, V020, V021, V037 |
| **D20** | [T10 · LAD, FBD a MNEMO: různé zápisy stejné logiky](../../mechatronika/vyuka/4-rocnik/10/) | 2/2 | Přepis do dostupné mnemotechnické reprezentace, srovnání a test shody. | U06, U07, U16, V019, V020, V021, V037 |
| **D21** | [T11 · START/STOP, blokování a provozní podmínky](../../mechatronika/vyuka/4-rocnik/11/) | 1/2 | Stavová logika, tlačítka a blokování protichůdných povelů. | U03, U07, U12, V010, V020, V022, V028 |
| **D22** | [T11 · START/STOP, blokování a provozní podmínky](../../mechatronika/vyuka/4-rocnik/11/) | 2/2 | Samostatný návrh ovládání, test výpadku napájení a posouzení bezpečnosti. | U03, U07, U12, V010, V020, V022, V028 |
| **D23** | [T12 · Časovače PLC a řízení časových dějů](../../mechatronika/vyuka/4-rocnik/12/) | 1/2 | TON, TOF, impulsní funkce a časově závislé procesy. | U08, U15, V023, V032 |
| **D24** | [T12 · Časovače PLC a řízení časových dějů](../../mechatronika/vyuka/4-rocnik/12/) | 2/2 | Naprogramování a test časové posloupnosti včetně přerušení a změny vstupu. | U08, U15, V023, V032 |
| **D25** | [T13 · Čítače PLC a zákmit tlačítek](../../mechatronika/vyuka/4-rocnik/13/) | 1/2 | CTU/CTD, předvolba, hrany vstupu a reset čítače. | U11, U12, V027, V028 |
| **D26** | [T13 · Čítače PLC a zákmit tlačítek](../../mechatronika/vyuka/4-rocnik/13/) | 2/2 | Měření či simulace zákmitu, filtrace a počítání výrobků bez dvojího započtení. | U11, U12, V027, V028 |
| **D27** | [T14 · Registry, bitové masky a vektorové signály](../../mechatronika/vyuka/4-rocnik/14/) | 1/2 | Systémové a uživatelské registry, práce s bitovými poli a maskami. | U09, U16, V024, V025, V034 |
| **D28** | [T14 · Registry, bitové masky a vektorové signály](../../mechatronika/vyuka/4-rocnik/14/) | 2/2 | Sdružené logické operace nad vektory/kanály a ukázka vícerozměrných signálových dat. | U09, U16, V024, V025, V034 |
| **D29** | [T15 · Analogové a digitální vstupy/výstupy, AD a DA](../../mechatronika/vyuka/4-rocnik/15/) | 1/2 | Měření napětí, škálování analogového vstupu, rozlišení A/D a D/A převodu. | U10, U16, V026, V034 |
| **D30** | [T15 · Analogové a digitální vstupy/výstupy, AD a DA](../../mechatronika/vyuka/4-rocnik/15/) | 2/2 | Simulace vzorkování, kvantování a rekonstrukce, ověření chyby převodu. | U10, U16, V026, V034 |
| **D31** | [T16 · PLC algoritmy a stavové automaty](../../mechatronika/vyuka/4-rocnik/16/) | 1/2 | Vývojový diagram, stavová sekvence a reakce na časové podmínky. | U07, U15, U16, V020, V022, V032, V036 |
| **D32** | [T16 · PLC algoritmy a stavové automaty](../../mechatronika/vyuka/4-rocnik/16/) | 2/2 | Program středně složitého řízení se stavem, přechody a testy mezních stavů. | U07, U15, U16, V020, V022, V032, V036 |
| **D33** | [T17 · Řízení technologického procesu v reálném čase](../../mechatronika/vyuka/4-rocnik/17/) | 1/2 | Model dopravníku, semaforu nebo výtahu; časování a vzájemné vazby. | U07, U15, U16, V022, V032, V036 |
| **D34** | [T17 · Řízení technologického procesu v reálném čase](../../mechatronika/vyuka/4-rocnik/17/) | 2/2 | Programové ověření sekvence, poruchových stavů a chování při ztrátě signálu. | U07, U15, U16, V022, V032, V036 |
| **D35** | [T18 · Ladění a spolehlivost PLC programu](../../mechatronika/vyuka/4-rocnik/18/) | 1/2 | Online diagnostika, režimy, sledování registrů, ladění projektu. | U03, U07, U16, V010, V021, V022, V033, V035, V037 |
| **D36** | [T18 · Ladění a spolehlivost PLC programu](../../mechatronika/vyuka/4-rocnik/18/) | 2/2 | Optimalizace, ošetření chyb a dokumentace ověřeného programu i bezpečných omezení. | U03, U07, U16, V010, V021, V022, V033, V035, V037 |

### Oblast C · Komunikace, rozhraní a vizualizace (8 dvojhodin, 16 h)

| Dvojhodina | Výukové téma | Část | Obsah 2 × 45 min | ŠVP vazby celého tématu |
|---|---|:---:|---|---|
| **D37** | [T19 · Synchronní a asynchronní přenos dat](../../mechatronika/vyuka/4-rocnik/19/) | 1/2 | Rámec zprávy, taktování, přenosové chyby a interpretace dat. | U13, U14, V029, V031 |
| **D38** | [T19 · Synchronní a asynchronní přenos dat](../../mechatronika/vyuka/4-rocnik/19/) | 2/2 | Praktický návrh přenosu hodnoty ze snímače do řídicí jednotky. | U13, U14, V029, V031 |
| **D39** | [T20 · UART/USART a průmyslové sériové linky](../../mechatronika/vyuka/4-rocnik/20/) | 1/2 | UART a USART; rozdíly logické komunikace a RS-232, RS-422, RS-485. | U14, V029, V031 |
| **D40** | [T20 · UART/USART a průmyslové sériové linky](../../mechatronika/vyuka/4-rocnik/20/) | 2/2 | Nastavení rychlosti, rámce a diagnostika chyby při komunikaci dvou zařízení. | U14, V029, V031 |
| **D41** | [T21 · I²C, SPI, Dallas a paralelní rozhraní](../../mechatronika/vyuka/4-rocnik/21/) | 1/2 | Porovnání I²C/TWI, SPI, Dallas/1-Wire a paralelních portů. | U05, U14, V017, V029, V031 |
| **D42** | [T21 · I²C, SPI, Dallas a paralelní rozhraní](../../mechatronika/vyuka/4-rocnik/21/) | 2/2 | Připojení nebo simulace periferie, kontrola adresování, hodin a dat. | U05, U14, V017, V029, V031 |
| **D43** | [T22 · Zobrazování, HMI a komunikace s obsluhou](../../mechatronika/vyuka/4-rocnik/22/) | 1/2 | Displej, stavové prvky a přenos naměřených hodnot; synchronní/asynchronní zprávy. | U01, U13, V006, V029, V030 |
| **D44** | [T22 · Zobrazování, HMI a komunikace s obsluhou](../../mechatronika/vyuka/4-rocnik/22/) | 2/2 | Aplikace zobrazení CHOD/STOP/PORUCHA, rozhraní obsluhy a diagnostika ztráty dat. | U01, U13, V006, V029, V030 |

### Oblast D · Signály a regulace (10 dvojhodin, 20 h)

| Dvojhodina | Výukové téma | Část | Obsah 2 × 45 min | ŠVP vazby celého tématu |
|---|---|:---:|---|---|
| **D45** | [T23 · Signály v čase, derivace a integrál](../../mechatronika/vyuka/4-rocnik/23/) | 1/2 | Časové funkce, změna signálu, rychlost změny a souhrn v čase. | U09, U18, V025, V042 |
| **D46** | [T23 · Signály v čase, derivace a integrál](../../mechatronika/vyuka/4-rocnik/23/) | 2/2 | Grafické a výpočtové příklady derivace/integrálu v řízení a práce s vektorem hodnot. | U09, U18, V025, V042 |
| **D47** | [T24 · Frekvenční oblast, Fourier a Laplace](../../mechatronika/vyuka/4-rocnik/24/) | 1/2 | Spektrum harmonického a složeného signálu; smysl Fourierovy transformace. | U10, U18, V026, V042 |
| **D48** | [T24 · Frekvenční oblast, Fourier a Laplace](../../mechatronika/vyuka/4-rocnik/24/) | 2/2 | Význam Laplaceovy transformace pro dynamický model; souvislost se vzorkováním a aliasingem. | U10, U18, V026, V042 |
| **D49** | [T25 · Regulační smyčka, soustava a její parametry](../../mechatronika/vyuka/4-rocnik/25/) | 1/2 | Zpětná vazba, regulátor, regulovaná veličina, porucha a blokové schéma. | U01, U16, V004, V005, V038 |
| **D50** | [T25 · Regulační smyčka, soustava a její parametry](../../mechatronika/vyuka/4-rocnik/25/) | 2/2 | Určení zesílení, časové konstanty a požadavků pro konkrétní model soustavy. | U01, U16, V004, V005, V038 |
| **D51** | [T26 · Regulátory P, PI, PD a PID a jejich nastavování](../../mechatronika/vyuka/4-rocnik/26/) | 1/2 | Vliv P, I a D složek, ustálená chyba, překmit a rychlost odezvy. | U01, U16, V005, V038 |
| **D52** | [T26 · Regulátory P, PI, PD a PID a jejich nastavování](../../mechatronika/vyuka/4-rocnik/26/) | 2/2 | Návrh parametrů PID pro konkrétní jednoduchý proces a porovnání reakcí. | U01, U16, V005, V038 |
| **D53** | [T27 · Číslicová regulace a PLC v uzavřené smyčce](../../mechatronika/vyuka/4-rocnik/27/) | 1/2 | Vzorkovací perioda, analogová I/O, omezení aktuátoru a řízení v reálném čase. | U10, U13, U16, V026, V029, V036, V038 |
| **D54** | [T27 · Číslicová regulace a PLC v uzavřené smyčce](../../mechatronika/vyuka/4-rocnik/27/) | 2/2 | Implementace nebo simulace PID, ladění, test poruch a obhajoba nastavení. | U10, U13, U16, V026, V029, V036, V038 |

### Oblast E · Robotika a autonomní systémy (10 dvojhodin, 20 h)

| Dvojhodina | Výukové téma | Část | Obsah 2 × 45 min | ŠVP vazby celého tématu |
|---|---|:---:|---|---|
| **D55** | [T28 · Robotika: druhy robotů, kinematika a použití](../../mechatronika/vyuka/4-rocnik/28/) | 1/2 | Průmyslový robot, manipulátor a autonomní systém; typy konstrukcí. | U17, V039, V040 |
| **D56** | [T28 · Robotika: druhy robotů, kinematika a použití](../../mechatronika/vyuka/4-rocnik/28/) | 2/2 | Základní kinematika, pracovní prostor a volba robotického řešení pro úlohu. | U17, V039, V040 |
| **D57** | [T29 · Chapadla, senzory a řízení robota](../../mechatronika/vyuka/4-rocnik/29/) | 1/2 | Koncové efektory, akční členy, vstupy/výstupy a zpětná vazba. | U04, U17, V014, V040, V041 |
| **D58** | [T29 · Chapadla, senzory a řízení robota](../../mechatronika/vyuka/4-rocnik/29/) | 2/2 | Volba chapadla, snímačů a jednoduché řídicí architektury robota. | U04, U17, V014, V040, V041 |
| **D59** | [T30 · Grafické programování autonomního systému](../../mechatronika/vyuka/4-rocnik/30/) | 1/2 | Programovací bloky, algoritmus robota, stavy a rozhodování podle snímačů. | U15, U17, V032, V039, V041 |
| **D60** | [T30 · Grafické programování autonomního systému](../../mechatronika/vyuka/4-rocnik/30/) | 2/2 | Sestavení a základní oživení jednoduchého autonomního systému. | U15, U17, V032, V039, V041 |
| **D61** | [T31 · Integrovaný autonomní projekt: realizace](../../mechatronika/vyuka/4-rocnik/31/) | 1/2 | Propojení snímačů, I/O, pohonů a programového řízení v jednom zařízení. | U03, U16, U17, V010, V036, V041 |
| **D62** | [T31 · Integrovaný autonomní projekt: realizace](../../mechatronika/vyuka/4-rocnik/31/) | 2/2 | Realizace, dokumentace a bezpečnostní kontrola autonomního systému. | U03, U16, U17, V010, V036, V041 |
| **D63** | [T32 · Oživení, ladění a obhajoba autonomního projektu](../../mechatronika/vyuka/4-rocnik/32/) | 1/2 | Ověření hraničních situací, poruch, spolehlivosti a pohybu robota. | U03, U16, U17, V010, V036, V041 |
| **D64** | [T32 · Oživení, ladění a obhajoba autonomního projektu](../../mechatronika/vyuka/4-rocnik/32/) | 2/2 | Obhajoba projektu, shrnutí návaznosti na ŠVP a cílené maturitní opakování. | U03, U16, U17, V010, V036, V041 |


## Příloha: všech 32 čtyřhodinových výukových témat

*Převodní tabulka zachovává původní členění **32 čtyřhodinových témat**, takže katalog výukových lekcí T01–T32 zůstává beze změny. Pro konkrétní plánování dvouhodinových setkání slouží **primární rozpis D01–D64 výše**. Jednotlivý řádek tabulky níže = dvě navazující dvojhodiny (90 + 90 min). Číselné vazby na ŠVP jsou předběžnou tematickou mapou, **nikoli důkazem vyučování či ověření dovedností**.*

| Č. | Oblast | Téma | Obsah obou dvojhodin | Vazby na ŠVP (předběžné) |
|---:|:---:|---|---|---|
| 01 | A | **Řídicí systém jako celek a provozní stavy** | **1. dvojhodina:** Výrobní zařízení: informace, energie, akční člen, čidlo, řídicí jednotka. **2. dvojhodina:** Provozní stavy, signalizace a první rozbor rizik; blokové schéma konkrétního stroje. | U01, U03, V001, V006, V010 |
| 02 | A | **Snímače elektrických a neelektrických veličin** | **1. dvojhodina:** Principy čidel proudu, napětí, teploty, tlaku, polohy a pohybu. **2. dvojhodina:** Porovnání analogového a digitálního výstupu, mezí měření a výběr snímače pro aplikaci. | U04, V011, V012, V013 |
| 03 | A | **Inteligentní snímače a převodníky** | **1. dvojhodina:** Inteligentní senzor, kalibrace, fyzikální omezení a přepočet signálu. **2. dvojhodina:** Praktická volba snímače s diagnostikou, zapojením a odůvodněním výběru. | U04, V013, V014 |
| 04 | A | **Spínací prvky, rozhraní a ochrana procesoru** | **1. dvojhodina:** Relé, tranzistorové a polovodičové spínače; oddělení řízení od výkonu. **2. dvojhodina:** Přechodné děje indukční zátěže, potlačení rušení a bezpečný koncept výstupního rozhraní. | U01, U03, V001, V002, V010 |
| 05 | A | **Elektrické pohony: reverzace, otáčky a signalizace** | **1. dvojhodina:** Rozdíly řízení DC, krokových a dalších motorů; řízení směru a rychlosti. **2. dvojhodina:** Programový návrh pohonu, kontrola blokování a zobrazení stavů CHOD, STOP, PORUCHA. | U01, V001, V003, V006 |
| 06 | A | **Pokročilé mikrořadiče a bezpečný návrh** | **1. dvojhodina:** Architektura a typové řady procesorů/MCU; porovnání I/O, paměti, časování. **2. dvojhodina:** Výběr vhodného procesoru a vývojového prostředí; bezpečnost SW/HW, testovací scénář. | U02, U03, V007, V008, V009, V010 |
| 07 | B | **Programovatelný automat: architektura a I/O** | **1. dvojhodina:** Typy PLC, procesor, napájení, vstupní a výstupní jednotky. **2. dvojhodina:** Blokové schéma PLC a návrh mapy vstupů a výstupů modelového stroje. | U05, V015, V017 |
| 08 | B | **Pracovní cyklus, režimy a paměti PLC** | **1. dvojhodina:** Cyklus načti–vyhodnoť–zapiš; RUN/STOP a provozní režimy. **2. dvojhodina:** Systémové a uživatelské registry, retence a kontrola stavu při restartu. | U05, U16, V016, V018, V033, V034 |
| 09 | B | **Vývojové prostředí PLC a logické instrukce** | **1. dvojhodina:** Projekt PLC, proměnné a instrukce AND, OR, NOT, XOR včetně negací. **2. dvojhodina:** Ověření jednoduchého programu ve vývojovém prostředí a kontrola výstupů. | U06, U07, U16, V019, V021, V035, V037 |
| 10 | B | **LAD, FBD a MNEMO: různé zápisy stejné logiky** | **1. dvojhodina:** Od pravdivostní tabulky k žebříčku a grafickým funkčním blokům. **2. dvojhodina:** Přepis do dostupné mnemotechnické reprezentace, srovnání a test shody. | U06, U07, U16, V019, V020, V021, V037 |
| 11 | B | **START/STOP, blokování a provozní podmínky** | **1. dvojhodina:** Stavová logika, tlačítka a blokování protichůdných povelů. **2. dvojhodina:** Samostatný návrh ovládání, test výpadku napájení a posouzení bezpečnosti. | U03, U07, U12, V010, V020, V022, V028 |
| 12 | B | **Časovače PLC a řízení časových dějů** | **1. dvojhodina:** TON, TOF, impulsní funkce a časově závislé procesy. **2. dvojhodina:** Naprogramování a test časové posloupnosti včetně přerušení a změny vstupu. | U08, U15, V023, V032 |
| 13 | B | **Čítače PLC a zákmit tlačítek** | **1. dvojhodina:** CTU/CTD, předvolba, hrany vstupu a reset čítače. **2. dvojhodina:** Měření či simulace zákmitu, filtrace a počítání výrobků bez dvojího započtení. | U11, U12, V027, V028 |
| 14 | B | **Registry, bitové masky a vektorové signály** | **1. dvojhodina:** Systémové a uživatelské registry, práce s bitovými poli a maskami. **2. dvojhodina:** Sdružené logické operace nad vektory/kanály a ukázka vícerozměrných signálových dat. | U09, U16, V024, V025, V034 |
| 15 | B | **Analogové a digitální vstupy/výstupy, AD a DA** | **1. dvojhodina:** Měření napětí, škálování analogového vstupu, rozlišení A/D a D/A převodu. **2. dvojhodina:** Simulace vzorkování, kvantování a rekonstrukce, ověření chyby převodu. | U10, U16, V026, V034 |
| 16 | B | **PLC algoritmy a stavové automaty** | **1. dvojhodina:** Vývojový diagram, stavová sekvence a reakce na časové podmínky. **2. dvojhodina:** Program středně složitého řízení se stavem, přechody a testy mezních stavů. | U07, U15, U16, V020, V022, V032, V036 |
| 17 | B | **Řízení technologického procesu v reálném čase** | **1. dvojhodina:** Model dopravníku, semaforu nebo výtahu; časování a vzájemné vazby. **2. dvojhodina:** Programové ověření sekvence, poruchových stavů a chování při ztrátě signálu. | U07, U15, U16, V022, V032, V036 |
| 18 | B | **Ladění a spolehlivost PLC programu** | **1. dvojhodina:** Online diagnostika, režimy, sledování registrů, ladění projektu. **2. dvojhodina:** Optimalizace, ošetření chyb a dokumentace ověřeného programu i bezpečných omezení. | U03, U07, U16, V010, V021, V022, V033, V035, V037 |
| 19 | C | **Synchronní a asynchronní přenos dat** | **1. dvojhodina:** Rámec zprávy, taktování, přenosové chyby a interpretace dat. **2. dvojhodina:** Praktický návrh přenosu hodnoty ze snímače do řídicí jednotky. | U13, U14, V029, V031 |
| 20 | C | **UART/USART a průmyslové sériové linky** | **1. dvojhodina:** UART a USART; rozdíly logické komunikace a RS-232, RS-422, RS-485. **2. dvojhodina:** Nastavení rychlosti, rámce a diagnostika chyby při komunikaci dvou zařízení. | U14, V029, V031 |
| 21 | C | **I²C, SPI, Dallas a paralelní rozhraní** | **1. dvojhodina:** Porovnání I²C/TWI, SPI, Dallas/1-Wire a paralelních portů. **2. dvojhodina:** Připojení nebo simulace periferie, kontrola adresování, hodin a dat. | U05, U14, V017, V029, V031 |
| 22 | C | **Zobrazování, HMI a komunikace s obsluhou** | **1. dvojhodina:** Displej, stavové prvky a přenos naměřených hodnot; synchronní/asynchronní zprávy. **2. dvojhodina:** Aplikace zobrazení CHOD/STOP/PORUCHA, rozhraní obsluhy a diagnostika ztráty dat. | U01, U13, V006, V029, V030 |
| 23 | D | **Signály v čase, derivace a integrál** | **1. dvojhodina:** Časové funkce, změna signálu, rychlost změny a souhrn v čase. **2. dvojhodina:** Grafické a výpočtové příklady derivace/integrálu v řízení a práce s vektorem hodnot. | U09, U18, V025, V042 |
| 24 | D | **Frekvenční oblast, Fourier a Laplace** | **1. dvojhodina:** Spektrum harmonického a složeného signálu; smysl Fourierovy transformace. **2. dvojhodina:** Význam Laplaceovy transformace pro dynamický model; souvislost se vzorkováním a aliasingem. | U10, U18, V026, V042 |
| 25 | D | **Regulační smyčka, soustava a její parametry** | **1. dvojhodina:** Zpětná vazba, regulátor, regulovaná veličina, porucha a blokové schéma. **2. dvojhodina:** Určení zesílení, časové konstanty a požadavků pro konkrétní model soustavy. | U01, U16, V004, V005, V038 |
| 26 | D | **Regulátory P, PI, PD a PID a jejich nastavování** | **1. dvojhodina:** Vliv P, I a D složek, ustálená chyba, překmit a rychlost odezvy. **2. dvojhodina:** Návrh parametrů PID pro konkrétní jednoduchý proces a porovnání reakcí. | U01, U16, V005, V038 |
| 27 | D | **Číslicová regulace a PLC v uzavřené smyčce** | **1. dvojhodina:** Vzorkovací perioda, analogová I/O, omezení aktuátoru a řízení v reálném čase. **2. dvojhodina:** Implementace nebo simulace PID, ladění, test poruch a obhajoba nastavení. | U10, U13, U16, V026, V029, V036, V038 |
| 28 | E | **Robotika: druhy robotů, kinematika a použití** | **1. dvojhodina:** Průmyslový robot, manipulátor a autonomní systém; typy konstrukcí. **2. dvojhodina:** Základní kinematika, pracovní prostor a volba robotického řešení pro úlohu. | U17, V039, V040 |
| 29 | E | **Chapadla, senzory a řízení robota** | **1. dvojhodina:** Koncové efektory, akční členy, vstupy/výstupy a zpětná vazba. **2. dvojhodina:** Volba chapadla, snímačů a jednoduché řídicí architektury robota. | U04, U17, V014, V040, V041 |
| 30 | E | **Grafické programování autonomního systému** | **1. dvojhodina:** Programovací bloky, algoritmus robota, stavy a rozhodování podle snímačů. **2. dvojhodina:** Sestavení a základní oživení jednoduchého autonomního systému. | U15, U17, V032, V039, V041 |
| 31 | E | **Integrovaný autonomní projekt: realizace** | **1. dvojhodina:** Propojení snímačů, I/O, pohonů a programového řízení v jednom zařízení. **2. dvojhodina:** Realizace, dokumentace a bezpečnostní kontrola autonomního systému. | U03, U16, U17, V010, V036, V041 |
| 32 | E | **Oživení, ladění a obhajoba autonomního projektu** | **1. dvojhodina:** Ověření hraničních situací, poruch, spolehlivosti a pohybu robota. **2. dvojhodina:** Obhajoba projektu, shrnutí návaznosti na ŠVP a cílené maturitní opakování. | U03, U16, U17, V010, V036, V041 |

## Metodika jedné čtyřhodinové lekce

Každý čtyřhodinový blok je **jedno didaktické téma rozložené do dvou samostatných 90minutových setkání**, nikoli jeden 180minutový monolog. Konkrétní hodinový scénář zpracujeme až při tvorbě lekce, stejně jako ve 3. ročníku.

- **1. dvojhodina (2 × 45 min):** výchozí technický problém, vstupní znalosti z 3. ročníku, přesně vymezený princip, názorný diagram a vedený příklad. Student musí předem formulovat vlastní předpověď, nakreslit nebo vypočítat mezikrok.
- **2. dvojhodina (2 × 45 min):** náročnější aplikace na PLC, snímači, pohonu, robotu či simulátoru; samostatný návrh nebo programování, test krajních stavů, diagnostika a krátká obhajoba. U výstupů vyžadujících práci se zařízením nestačí samotné sledování simulace.
- **Výstupy každého tématu:** stručná kostra toho, co student musí vysvětlit, alespoň jedna srozumitelná demonstrace, ověřitelný samostatný úkol, odpovídající studijní materiál a krátký test. Pozdější webová podoba může zachovat pět pohledů (Výklad, Laboratoř, Studijní materiál, Pracovní list, Test), jako u 3. ročníku.
- **Návaznost na 3. ročník:** zopakovat jen skutečně potřebné předpoklady (hradla, paměť, řízení, senzory, základní MCU a regulace). 4. ročník má přinést vyšší úroveň vlastního návrhu, ladění, měření a integrace.
- **Vlastní projekty:** témata 16–18 obsahují průběžný PLC projekt, témata 27 a 30–32 uzavírají regulační a autonomní aplikaci. Práce na projektu není automatickým náhradním plněním všech tematických výstupů, pokud student nepředvede konkrétní požadovanou dovednost.

## Kontrola ŠVP a otevřené odborné body

- **Předběžná matice pokrývá všech 42 jednotlivě evidovaných výstupů MER4-V001–V042 a všech 18 bloků učiva MER4-U01–U18** alespoň jedním tematickým přiřazením. To je úplnost **identifikátorů**, ne ověření časové hloubky ani jednotlivých položek učiva.
- **U01, V004–V005:** parametry regulátorů a regulovaných soustav jsou kvůli didaktické návaznosti přiřazeny k tématům 25–27, ač původní blok U01 současně zahrnuje pohony.
- **U09, V025:** „vícerozměrové signálové prostory“ nesmějí být bez odborného zdůvodnění zredukovány pouze na binární masky; v tématu 14 musí být skutečná práce s vektorovými či vícekanálovými signály a v tématu 23 s jejich časovým průběhem.
- **U10 a U18:** vzorkovací věta a aliasing patří do propojení témat 15 a 24; Fourierova a Laplaceova transformace, význam derivace a integrálu nemají zůstat jen u jmen, ale musí být procvičeny na konkrétních signálech. Rozsah formálních výpočtů má potvrdit garant předmětu.
- **U14:** témata 19–21 musí explicitně rozlišit UART/USART, RS-232, RS-422, RS-485, I²C/TWI, Dallas/1-Wire, SPI a paralelní přenos, včetně jejich odlišné role a vhodnosti. Nelze zaměňovat komunikační protokol a elektrickou fyzickou vrstvu.
- **U16, V038:** samotné vysvětlení PID není dost; studenti musí podle požadavku ŠVP navrhnout **parametry PID pro konkrétní aplikaci** a obhájit volbu na výsledné odezvě.
- **U17, V041:** žák musí **sestavit jednoduchý autonomní systém**. Téma 30 zavádí první funkční sestavu, bloky 31–32 poskytují prostor pro oživení a ověření; pouhý referát o robotech nestačí.
- **Duplicitní výstupy ŠVP:** práce s prostředím, registry, režimy PLC a real-time algoritmy jsou v inventáři zapsány opakovaně v různých blocích. V mapě jsou zachovány jako různá ID a mají dostat konkrétní ověření.
- **BOZP a bezpečnost řízení:** učební PLC a robotické programy musí rozlišovat provozní STOP od bezpečného zastavení; pro fyzická zařízení jsou nutné školní bezpečnostní postupy, vhodné ochrany, dohled a kontrola rizik.
- **Maturitní harmonogram:** poslední témata zahrnují integraci, oživení a opakování, nikoli úplně nové izolované tematické bloky ŠVP. Je-li dostupných týdnů méně než 32, upraví se organizace a návazné projekty, ale **nepřepisuje se mlčky roční dotace 128 hodin** ani se povinné učivo tiše nevynechává.

## Historie a stav rozhodnutí

- Tato první verze vznikla přímo z [úplného registru 4. ročníku](../kurikulum/VYSTUPY_4_ROCNIK.md) a byla rozvržena do 32 × 4 vyučovacích hodin podle rozvrhového zadání 2 × 2 h týdně.
- Jde o **nově sestavený návrh**. Nejde o přepis staršího tematického plánu, o hotové výukové stránky ani o oficiální schválený rozvrh pro maturitní ročník.
- Navazující krok po pedagogické revizi: jednotný katalog témat 4. ročníku, potom scénáře výuky a webové materiály podle ověřené struktury 3. ročníku. V této fázi žádné výukové stránky 4. ročníku automaticky nezakládáme.
