# Jednotná struktura webových lekcí · Mechatronika a robotika · 3. ročník

**Verze:** 2026-12-01 · **Stav:** pracovní standard pro všech 32 témat, pilotní implementace témat 01–05 v pěti pohledech **K REVIZI**.

Navazuje na [standard výuky](README.md), [šablonu](TEMPLATE.md), [kontrolu kvality](REVIEW.md) a [tematický plán](TP_3_ROCNIK_2026_27.md). Není náhradou za ŠVP ani důkazem odučení.

## Cíl

Každé téma má **stejnou navigační a pedagogickou osu**, ale přiměřený počet výkladových kapitol a různý druh ukázek. Výklad musí obstát na projektoru i při samostudiu. Praktické ukázky jsou vkládány **tam, kde se vysvětluje příslušný princip**, ne odsouvány do oddělené části.

## Pět propojených pohledů, stejně jako u maturity

1. **Výklad**: souvislé vysvětlení, přiměřený počet obsahových kapitol, průběžné ukázky a rozbalovací **Co musíš umět vysvětlit a předvést** (analogie maturitní Kostry otázky).
2. **Laboratoř**: znovu využívá modely z výkladu bez duplikace logiky, ale **musí přidat novou, náročnější aplikaci**, diagnostiku, měření, rozhodnutí nebo rozšířený model; předpovědi, scénáře, vysvětlení a reset.
3. **Studijní materiál**: samostatně čitelný text, příklady, tabulky, časté chyby a opakování; tisková úprava A4 a možnost **Uložit jako PDF** z prohlížeče.
4. **Pracovní list**: tisknutelné úlohy s místem pro odpověď, schémata a hodnoticí kritéria. Učitelské podklady neoznačovat za utajené, pokud jsou ve veřejném repozitáři.
5. **Test**: uzavřené otázky s vysvětlením a otevřené úlohy s kontrolními body; žádné ukládání ani odesílání výsledků.

Na rozdíl od maturity nepřidáváme samostatnou ústní maturitu nanečisto. Její funkci pro běžnou výuku přebírá přehled **Co musíš umět** a samostatná technická úloha. Počet kapitol a modelů se řídí tématem, nikoli pevnou šablonou.

## Společná osnova studentské stránky

| Pořadí | Povinný prvek | Co musí student najít |
|---|---|---|
| 1 | **Úvodní technický problém** | Konkrétní zařízení, závada, otázka nebo predikce |
| 2 | **Co se naučíš** | 3–5 ověřitelných cílů, předpoklady, časová dotace |
| 3 | **Výklad krok za krokem** | Souvislý text, schémata, popisky, vysvětlené příklady a krátké otázky |
| 4 | **Demonstrace uvnitř výkladu** | Smysluplná interakce, experiment nebo řešený příklad; vždy „předpověz → vyzkoušej → vysvětli“ |
| 5 | **Samostatné použití** | Nová situace, kritéria dokončení a nápověda nebo vzorové řešení |
| 6 | **Ověř si, že rozumíš** | Krátká kontrola, zpětná vazba, možnost opakování; bez sběru osobních dat |
| 7 | **Shrnutí a pokračování** | 3–5 klíčových myšlenek, přechod na další téma |

Nejde o sedm povinných velkých kapitol. Bod 4 je součástí bodu 3. Jednotná je orientace a didaktická logika, nikoli délka lekce.

## Didaktická hloubka: jedno téma = tři skutečné hodiny

**Pouhých pět hotových stránek ještě neznamená tři vyučovací hodiny.** Pro každé téma musí existovat tři navazující, samostatně smysluplné výukové oblouky po 45 minutách:

1. **Pochopit princip:** názorné technické schéma, výklad od známého k novému, alespoň jeden důkladně řešený příklad a krátká samostatná otázka.
2. **Vypočítat / ověřit / experimentovat:** nový problém, předpověď, měření nebo model, vysvětlení rozdílů mezi předpovědí a výsledkem; jasně pojmenované meze modelu.
3. **Samostatně navrhnout / diagnostikovat / obhájit:** technické zadání s omezeními, volba řešení, kontrola správnosti, možnost chyby a kritéria hodnocení.

Rozsah textu se nehodnotí samotným počtem slov. **Povinná je odborná gradace a důkaz činnosti studenta.** Zvlášť ověřit:

- Umí student vysvětlit, **proč** zařízení funguje, ne jen vyjmenovat součásti?
- Je na webu skutečné **schéma, průběh, tabulka nebo rozbor konkrétního zařízení**? Je odborně správný a má popisky?
- Jsou alespoň některé výpočty a rozhodnutí **odvozeny krok za krokem** včetně jednotek, omezení a chyb?
- Má laboratoř vlastní obtížnější problém, nebo pouze opakuje výklad a přepisuje odpovědi?
- Obsahuje třetí hodina **nezávislé zadání**, jehož řešení není hned vedle vypsané v tabulce?
- Má učitel konkrétní rozvrh 3×45 minut, průběžné kontrolní otázky, variantu bez vybavení a kritéria dokončení?
- Jsou reálné přístroje, jejich dokumentace, bezpečnost a meze simulace jasně oddělené?
- Testuje závěrečné ověření **aplikaci a diagnostiku**, nikoli jen rozpoznání definic?

**Referenční hloubka:** téma 05 po přepracování: tři hodinové bloky, schéma Wheatstoneova můstku, dvouvodičové smyčky, číselné příklady offsetu a napěťové rezervy, neideální model v laboratoři, servisní případy a obhajoba výběru převodníku. Neznamená to, že každé téma musí obsahovat můstek nebo stejné množství obrázků; principy přizpůsobit příslušnému ŠVP.

## Technická pravidla

- Zachovat stabilní URL `mechatronika/vyuka/3-rocnik/NN/`, navigaci a sdílený vzhled `course.css`.
- Pro společné části plných lekcí používat třídu `lesson-standard` a komponenty `lesson-meta`, `lesson-goals`, `lesson-predict`, `lesson-criterion`, `lesson-check`, `lesson-quiz`; pro pět pohledů `lesson-tabs` a `resource.css`.
- Specifické výkladové vizuály, diagramy a modely mohou mít vlastní CSS a JS. Neměnit užitečný model jen kvůli jednotnému vzhledu.
- Ovládání klávesnicí, čitelné popisky, přístupná zpětná vazba, reset, bez závislosti na barvě a bez nutnosti připojení k externím skriptům.
- **Nevydávat osnova/placeholder za hotovou lekci.** Statusy `outline`, `draft`, `review`, `ready` musí odpovídat skutečnosti. Zvlášť evidovat odučení.
- Nezobrazovat interní identifikátory ŠVP studentům, ale evidovat je v učitelské přípravě a auditní matici.
- Úloha nesmí pouze opakovat text: student musí skutečně vysvětlit, vybrat, nakreslit, naprogramovat, změřit nebo obhájit postup.
- U modelů explicitně označit idealizace a meze platnosti. U hardwaru uvést bezpečnost a podmínky práce.

## Pilot: téma 01 · po revizi hloubky (3 × 45 min)

**URL:** `/mechatronika/vyuka/3-rocnik/01/`.

- **Hodina 1 · pochopit:** pět funkcí systému, samostatné technické schéma informační a energetické cesty, výpočet příkonu motoru 24 V × 2 A = 48 W, otázka proč výstup PLC s limitem 0,2 A nemůže přímo napájet motor 2 A.
- **Hodina 2 · ověřit:** původní model třídicího dopravníku a časovače/termostatu zachován; nový časový rozpočet 0,8 m při 0,4 m/s, zpoždění 0,32 s, porucha snímače, schéma zpětné vazby a vysvětlení hystereze.
- **Hodina 3 · navrhnout:** modelový ekonomický příklad 40 týdnů návratnosti, stavová tabulka parkovací závory, bezpečnostní podmínky, samostatná technická obhajoba.
- **Laboratoř:** původní sdílené modely A–C beze změny; nový nezávislý časový model D a interaktivní stavový model závory E s překážkou a poruchou. Výukové modely nejsou skutečným bezpečnostním řízením.
- **Studijní materiál:** osm základních oddílů a čtyři rozsáhlejší doplňky (energie/výkon, časování/poruchy, regulace/hystereze, automatizace/bezpečnost), řešené příklady a kontrolní otázky; tisk A4 / uložit jako PDF.
- **Pracovní list:** 10 úloh / 50 bodů rozšířených o výpočty a stavové rozhodování; navíc laboratorní protokol.
- **Test:** sedm uzavřených otázek s vysvětlením a dvě náročnější otevřené úlohy (časování a stavový návrh).
- **Výstupy ŠVP:** MER3-U01 a dílčí MER3-U04; MER3-V001–V004 a částečně V015. Výstupy nelze označit za zvládnuté bez práce studentů.
- **Stav:** K REVIZI; odborná a pedagogická pilotáž, kontrola na projektoru/mobilu a ověření skutečné časové náročnosti stále zbývají.
- Učitelský scénář a kontrolní výpočty: [VY_3_01_2026_27.md](VY_3_01_2026_27.md).

## Druhý pilot: téma 02 · po revizi hloubky (3 × 45 min)

**URL:** `/mechatronika/vyuka/3-rocnik/02/`.

- **Hodina 1 · robot a manipulátor:** jednoúčelový podavač versus víceosý robot, osy a pracovní prostor, technický diagram, výpočet 4,5 s/cyklus, 800 teoretických kusů/h a 600 kusů/h při 75% využití, rozhodnutí podle úkolu.
- **Hodina 2 · CNC:** program a fyzický pohyb, absolutní G90 versus přírůstkové G91, trajektorie (0;0) → (20;0) → (20;15) → (15;25), 46,18 mm a geometrický čas 9,24 s při F300, zpětná vazba a polohová odchylka.
- **Hodina 3 · ABS a návrh:** princip opakované korekce brzdného tlaku, výukový prokluz λ=(v−rω)/v, příklady 10 % a 70 %, rozdíl mezi elektrickým signálem a hydraulickým výkonem, obhajoba balicí stanice pro 500 kusů/h.
- **Výklad:** původních sedm kapitol a sedm rozbalovacích bodů zachováno, tři nové přístupné technické diagramy, postupné příklady a kontrolní otázky; původní dva sdílené modely beze změny.
- **Laboratoř:** původní modely A–C; nové interaktivní modely D (takt manipulátoru), E (G90/G91 v pracovní rovině) a F (prokluz ABS), včetně předpovědí a kontrolních bodů.
- **Studijní materiál:** devět základních oddílů a čtyři rozsáhlejší samostudijní bloky, řešené příklady a kontrolní otázky; tisk A4 / uložit jako PDF.
- **Pracovní list:** deset úloh / 50 bodů rozšířených o výpočty a vlastní rozhodování, doplňkový laboratorní protokol.
- **Test:** sedm uzavřených otázek s vysvětlením a dvě náročnější otevřené úlohy (CNC/ABS, takt a návrh).
- **Omezení:** prokluzový model používá čistě výukovou hranici 20 %, není algoritmem skutečného ABS ani výpočtem brzdné dráhy; CNC je pouze 2D geometrie, nikoli spustitelný obráběcí program; takt je idealizovaný.
- **Vazby na ŠVP:** dílčí MER3-V004, V005, V015 a V039. Robotika zůstává didaktickým příkladem, nikoli samostatným blokem ŠVP.
- **Stav:** K REVIZI; odborná a pedagogická pilotáž, kontrola na projektoru/mobilu a ověření skutečné časové náročnosti stále zbývají.
- Učitelský scénář a kontrolní výpočty: [VY_3_02_2026_27.md](VY_3_02_2026_27.md).

## Třetí pilot: téma 03 · po revizi hloubky (3 × 45 min)

**URL:** `/mechatronika/vyuka/3-rocnik/03/`.

- **Hodina 1 · elektrika:** dvě větve řídicí informace a výkonu, funkční diagram PLC–stykač–motor, stejnosměrný příklad P=UI: cívka 2,4 W, motor 48 W, modelový mechanický výkon 36 W při účinnosti 75 %, rozdíl mezi běžným STOP a bezpečným zastavením.
- **Hodina 2 · pneumatika:** kompresor, úprava vzduchu, 3/2 a 5/2 rozváděč, přepínání P/A/B/odfuk, dvojčinný válec, pístnice a účinná plocha; při 6 bar, d32 mm a pístnici 12 mm F_ven ≈ 483 N a F_zpět ≈ 415 N.
- **Hodina 3 · hydraulika:** čerpadlo dodává průtok, tlak závisí na zatížení a odporu; F=pA, v=Q/A, P=pQ. Při 80 bar, 4 l/min a d32 mm: F ≈ 6 434 N, v ≈ 82,9 mm/s, čas zdvihu 200 mm ≈ 2,41 s a výkon ≈ 533 W. Výběr pohonu podle úkolu.
- **Výklad:** původních sedm kapitol a sedm rozbalovacích bodů zachováno, tři nové přístupné technické diagramy, postupné příklady, předpovědi a kontrolní otázky; původní dva sdílené modely beze změny.
- **Laboratoř:** původní experimenty A–C; nové interaktivní modely D (elektrický příkon a provozní logika), E (5/2 a síly obou směrů) a F (hydraulický tlak, průtok, síla, rychlost, čas zdvihu a výkon).
- **Studijní materiál:** devět základních oddílů a čtyři rozsáhlejší samostudijní bloky s řešenými příklady a kontrolou porozumění; tisk A4 / uložit jako PDF.
- **Pracovní list:** deset úloh / 50 bodů rozšířených o výpočty a vlastní rozhodování, doplňkový laboratorní protokol D–F.
- **Test:** sedm uzavřených otázek s vysvětlením a dvě náročnější otevřené úlohy s výpočty všech tří médií a technickou volbou.
- **Omezení:** výpočty jsou idealizované; elektrický příklad je DC, pneumatický model nezaručuje bezpečné odtlakování, hydraulický model není skutečný návrh čerpadla a bezpečné nosnosti. Značky a diagramy jsou výukové, nikoli normové výkresy.
- **Vazby na ŠVP:** MER3-U02 / MER3-V005. Podrobnější snímače, zesilovače a akční členy následují v tématech 04–06.
- **Stav:** K REVIZI; nezávislá odborná a pedagogická kontrola, zobrazení na projektoru/mobilu a ověření skutečné časové náročnosti stále zbývají.
- Učitelský scénář a kontrolní výpočty: [VY_3_03_2026_27.md](VY_3_03_2026_27.md).

## Čtvrtý pilot: téma 04

**URL:** `/mechatronika/vyuka/3-rocnik/04/`.

- Úvodní problém: Proč indukční snímač na dopravníku rozpozná ocelový díl, ale přehlédne plastový?
- Cíle: rozlišit veličinu a signál; vybrat snímače teploty, tlaku, vlhkosti, průtoku, pH, polohy, úhlu a otáček; vypočítat otáčky z impulzů; posoudit spolehlivost.
- Výklad: sedm kapitol a sedm rozbalovacích bodů; dvě interaktivní ukázky (detekce materiálu a vzdálenosti, měření otáček z impulzů).
- Laboratoř: stejné modely a vykreslování jako ve výkladu; tři experimenty včetně volby snímačů pro další veličiny.
- Studijní materiál: devět oddílů, přehled principů a tabulka snímačů, řešený příklad n = 60N/(Pt), tisk A4 / uložit jako PDF.
- Pracovní list: deset úloh / 50 orientačních bodů.
- Test: sedm uzavřených otázek s vysvětlením a dvě otevřené úlohy.
- Omezení: model detekce používá **výukové, nikoli katalogové dosahy**; model otáček zjednodušuje celočíselné počítání impulzů a ignoruje šum i zrychlování.
- Vazby na ŠVP: U02 / V006. Zesilovače a zpracování signálů V007 následují v tématu 05.
- Učitelský scénář a stav revize: [VY_3_04_2026_27.md](VY_3_04_2026_27.md).

## Pátý pilot: téma 05

**URL:** `/mechatronika/vyuka/3-rocnik/05/`.

- Úvodní problém: Tenzometrický můstek vytváří milivolty, ale PLC očekává signál 0–10 V. Jak zajistit správnou cestu informace?
- Cíle: rozlišit typy signálů; vypočítat zesílení G; poznat saturaci; přepočítat 4–20 mA na napětí a A/D kód; vybrat zesilovač a napájení.
- Výklad: tři výukové oblouky po 45 minutách, sedm základních kapitol a sedm rozbalovacích bodů; schémata Wheatstoneova můstku a dvouvodičové smyčky, příklady diferenčního napětí, offsetu a napěťové rezervy; dvě interaktivní ukázky (zesílení s omezením 0–10 V, proudová smyčka 4–20 mA).
- Laboratoř: sdílené modely A/B z výkladu, samostatný výběr měřicí cesty C, nový neideální model D (offset, šum, saturace) a servisní rozhodování E.
- Studijní materiál: devět základních oddílů a tři hlubší rozšíření (most a CMRR; 4–20mA smyčka a napěťová rezerva; diagnostika), tisk A4 / uložit jako PDF.
- Pracovní list: deset úloh / 50 orientačních bodů a doplňkový laboratorní protokol pro třetí hodinu.
- Test: sedm uzavřených otázek s vysvětlením a dvě otevřené úlohy s katalogovou citlivostí a diagnostikou škálování.
- Omezení: model zesilovače je idealizovaný a má umělé omezení 0–10 V; model 4–20 mA má ideální lineární charakteristiku, odpor 250 Ω a 12bitový A/D jsou příklad, ne univerzální zapojení PLC.
- Vazby na ŠVP: U02 / V007. Akční členy a ovládací obvody následují v tématu 06.
- Učitelský scénář a stav revize: [VY_3_05_2026_27.md](VY_3_05_2026_27.md).

## Postup pro témata 06–32

1. Převzít pět propojených pohledů i pedagogickou osu, nikoli slepě kopírovat obsah tématu 01.
2. U každé lekce zkontrolovat doslovné výstupy a učivo ŠVP v [registru](../kurikulum/VYSTUPY_3_ROCNIK.md).
3. Vybrat **jednu nosnou technickou situaci**, na ní vysvětlovat a procvičovat.
4. Připravit 3×45 minut včetně náhradní varianty bez vybavení a variant pro rozdílné tempo.
5. Odborně zrevidovat příklady, modely a úlohy, doplnit testy a teprve pak měnit stav na `ready`.
6. Udržovat odděleně: **plánováno / obsah vytvořen / materiál ověřen / odučeno / znalost ověřena**.

**Zásada:** Jeden dobře vysvětlený princip, který student dokáže použít, je hodnotnější než deset efektních, ale pasivních obrazovek.
