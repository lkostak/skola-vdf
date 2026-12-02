# Jednotná struktura webových lekcí · Mechatronika a robotika · 3. ročník

**Verze:** 2026-12-02 (komplexní didaktický audit a učebnicová integrace) · **Stav:** pracovní standard pro 32 témat; webové lekce 01–13, 16–19 a 24–25 mají pět pohledů, vše **K REVIZI**, ostatní témata zůstávají osnovami.

Navazuje na [standard výuky](README.md), [šablonu](TEMPLATE.md), [kontrolu kvality](REVIEW.md), [tematický plán](TP_3_ROCNIK_2026_27.md) a [průběžný registr pokrytí učebnice *Automatizace a automatizační technika*](UCEBNICE_AUTOMATIZACE_REGISTR_POKRYTI.md). Není náhradou za ŠVP ani důkazem odučení.

**Pravidlo pro nové učebnicové podklady:** nejprve zapsat stránky, pojmy, schémata, příklady, vazbu na ŠVP a na skutečně vytvořenou lekci do registru. `P` znamená pokrytí ve výukovém materiálu, **nikoli** osvojení studentem; `V` je pouze plánovaná lekce, `D` nepovinný doplněk. Až po souhrnném posouzení dané kapitoly navrhovat úpravy. Nedoplňovat původně nenavštívené strany ani nepřepisovat lekce pouhým převzetím posloupnosti učebnice.

## Cíl

Každé téma má **stejnou navigační a pedagogickou osu**, ale přiměřený počet výkladových kapitol a různý druh ukázek. Výklad musí obstát na projektoru i při samostudiu. Praktické ukázky jsou vkládány **tam, kde se vysvětluje příslušný princip**, ne odsouvány do oddělené části.

## Pět propojených pohledů, stejně jako u maturity

1. **Výklad**: souvislé vysvětlení, přiměřený počet obsahových kapitol, průběžné ukázky a rozbalovací **Co musíš umět vysvětlit a předvést** (analogie maturitní Kostry otázky).
2. **Laboratoř**: znovu využívá modely z výkladu bez duplikace logiky, ale **musí přidat novou, náročnější aplikaci**, diagnostiku, měření, rozhodnutí nebo rozšířený model; předpovědi, scénáře, vysvětlení a reset.
3. **Studijní materiál**: samostatně čitelný text, příklady, tabulky, časté chyby a opakování; tisková úprava A4 a možnost **Uložit jako PDF** z prohlížeče.
4. **Pracovní list**: tisknutelné úlohy s místem pro odpověď, schémata a hodnoticí kritéria. Učitelské podklady neoznačovat za utajené, pokud jsou ve veřejném repozitáři.
5. **Test**: uzavřené otázky s vysvětlením a otevřené úlohy s kontrolními body; žádné ukládání ani odesílání výsledků.

Na rozdíl od maturity nepřidáváme samostatnou ústní maturitu nanečisto. Její funkci pro běžnou výuku přebírá přehled **Co musíš umět** a samostatná technická úloha. Počet kapitol a modelů se řídí tématem, nikoli pevnou šablonou.

## Komplexní didaktický audit · závazné pravidlo od tématu 12 (2026-12-02)

**Audit je povinný před didaktickým přepracováním každého tématu, nejen při kontrole hotových slidů.** Nezaměňovat materiálový audit, automatický test a empirické ověření účinku ve třídě. Všechny tři stavy zaznamenat zvlášť.

### A. Osm auditních hledisek a důkazy

| Hledisko | Co konkrétně posoudit | Jaký důkaz vznikne |
|---|---|---|
| 1. Kurikulární validita a návaznost | ŠVP, předchozí znalosti, co je v sousedních tématech; co už je zvládnuté a co nové | Mapa cíle → konkrétní žákovský výkon |
| 2. Odborná přesnost a přenos | Jednotky, funkční princip, meze modelu, podmínky platnosti, omyly mezi simulátorem a praxí | Ověřené krajní příklady, nezávislé technické reference |
| 3. Kognitivní zátěž | Kolik nových pojmů, čísel a symbolů se učí zároveň; zda je každý krok vysvětlen a je čas jej procvičit | Seznam nutných pojmů/hodinu a plán postupného odkrývání |
| 4. Typické miskoncepce | Alespoň 3 konkrétní předvídatelné žákovské chyby a čím je odhalíme | Diagnostická otázka → chybná odpověď → vysvětlení → opravný úkol |
| 5. Kvalita vysvětlení a modelování | Od známého k novému, schéma před zkratkami, předvedení jednoho řešeného kroku, pak vlastní práce; více reprezentací téhož | Srozumitelné schéma, číselný příklad, přechod od slov k modelu |
| 6. Aktivní učení a transfer | Předpověď před řešením, vlastní kresba/výpočet, pokus s atypickým vstupem, přenos do jiné situace | Samostatný artefakt, zdůvodnění a protipříklad, nikoli jen kliknutí |
| 7. Formativní ověřování a zpětná vazba | Kontrola předpokladů, miniotázky v průběhu, exit ticket každou hodinu, kritéria správnosti a nápravná větev | Co přesně učitel sleduje a co udělá při chybě; samostatný test přenosu |
| 8. Reálné tempo a diferenciace | 3×45 minut včetně technických prodlev, času na výklad, experiment, kresbu, diskusi; základ/pomoc/rozšíření | Časový rozpis se součtem 45/45/45, zkrácená větev, plán pro pomalejší/rychlejší |

**Hodnocení před vydáním:** u každého hlediska uvést **0 = chybí, 1 = slabé, 2 = použitelné, 3 = důkladně doložené** a jednověté odůvodnění navázané na konkrétní soubor/úlohu. Zapsat *před změnami* i *po změnách*, nikoli zpětně upravovat výchozí skóre. Číselné skóre je expertní posouzení materiálu, **není to změřený vzdělávací účinek ani známka studenta**.

### B. Povinné didaktické brzdy (publikační blokery)

- Student má v každé hodině **pozorovatelný výstup** odpovídající cíli ŠVP, nikoli pouhý seznam definic.
- Před odhalením výsledku proběhne **konkrétní individuální předpověď, schéma, výpočet nebo vysvětlení**. Kontrolní řešení může být v `<details>`, v příloze PPT či až za samostatným snímkem. Vyřešený příklad pro nácvik smí předcházet **jiné, nezávislé** úloze.
- Při více než 3–4 současně nových a vzájemně matoucích pojmech je rozdělit do navazujících kroků a pro každý uvést jeden zřejmý rozdíl. Student nemá při jediné demonstraci držet všechny nové údaje v pracovní paměti.
- Každá povinná laboratorní aktivita má **předpověď → měření/pozorování → vysvětlení rozdílu → změnu podmínky**. Interaktivní prvky musí fungovat i se zobrazením uvnitř `<details>` a udržet správné výstupy.
- V hlavní návrhové/diagnostické úloze zpravidla rezervovat **nejméně 12–16 minut nerušené samostatné práce**, doplnit čas na zpětnou vazbu. Pokud povaha tématu neumožňuje návrh, zvolit stejně průkaznou diagnostiku či výpočet.
- Nepřetížit poslední hodinu nepovinnými technickými odbočkami. Základ, standard a rozšíření jasně odlišit; student s pomalejším tempem dostane *oporu bez prozrazení výsledku*.
- V každé hodině exit ticket, v závěrečném ověření alespoň jeden **transferový úkol** s jinými hodnotami nebo závadou, než měl řešený příklad.
- Technický nebo bezpečnostní klam je blokující chyba: přesně uvést idealizace, nepravdivé intuitivní interpretace a co model **nedokazuje**.

### C. Dvoufázové ověřování a pilotáž

1. **Před hodinou (materiálový audit):** provést expertní bodování 0–3, nezávislý výpočet/zdroje, automatické regresní testy, kontrolu zobrazení projektor/mobil, kontrolu časového rozpočtu a kritérií práce. Výsledek `K REVIZI / MATERIÁLOVĚ OVĚŘENO`, nikdy ne `ODUČENO`.
2. **Po skutečné hodině (empirický audit):** zaznamenat plán vs. realitu minut, počet žáků s dokončeným výstupem, u tří reprezentativních anonymizovaných odpovědí typ chyby (základ / běžná chyba / pokročilá), výsledky exit ticketu a jednu prioritní změnu pro další vyučování. **Nepublikovat osobní údaje studentů.**

### D. Jednotný auditní záznam v učitelské přípravě

Každá revidovaná příprava má obsahovat: **výchozí audit (8× 0–3), návrhové úpravy, výsledný audit (8× 0–3), 3–5 miskoncepcí s diagnostickými otázkami, 3×45 min, kritéria minimálního zvládnutí, variantu s oporou, transferovou úlohu, blokery a evidenci dosud neprovedené/uskutečněné pilotáže**. Výchozí hodnocení je transparentní expertní úsudek, nikoli empirické měření.

Pokud není dostupná žákovská práce, **neprohlašovat, že student učivo zvládl**. Skutečné zvládnutí lze potvrdit jen vyhodnocenou samostatnou odpovědí nebo provedením úkolu. Pro vlastní kontrolu každého tématu používat také [REVIEW.md](REVIEW.md).

## Didaktické pořadí od revize tématu 06

Všechna nově vytvářená i významně revidovaná témata mají nejprve **učitelský scénář tří samostatných 45minutových hodin**. Ten určuje, kdy student samostatně přemýšlí, co si ověří v modelu a jak prokáže zvládnutí učiva. Výklad, laboratoř, pracovní list, test a PowerPoint z tohoto scénáře vycházejí, nikoli naopak.

**Pravidlo pořadí:** skutečný technický problém → předpověď / vlastní náčrt → společné odvození → experiment → interpretace → samostatná aplikace a obhajoba. Vzorová odpověď se nesmí na snímku nebo v bezprostředně viditelném obsahu ukázat dříve, než studenti dostanou přiměřený čas na svůj pokus. Pro web je vhodné použít přístupné rozbalení `<details>`; v PPT má mít řešení pozdější snímek nebo přílohu.

**Povinná didaktická kontrola před zveřejněním:**
- Neobsahuje každý výukový blok jen definice a hotové příklady? Student musí mít vlastní konkrétní činnost, výstup a čas.
- Připravuje prezentace laboratoř přímo u vysvětlovaného jevu? Část školního času rezervovat na experiment, ne jen na jeho zadání.
- Zůstává alespoň 12–15 minut pro hlavní návrhovou úlohu, vyžaduje-li schéma, výpočty a argumentaci?
- Neprozrazuje žádný snímek odpověď na otázku, která se právě pokládá?
- Jsou pojmenované všechny ovladače modelu (START, STOP, reset, povolení) a lze ověřit i nepříjemné krajní stavy?
- Dokládají webová laboratoř a PPT stejné předpoklady? Je označeno, kde výukový model zjednodušuje realitu?
- Končí každá hodina krátkým ověřitelným exit ticketem a lze časovou osu reálně dodržet?
- Studijní materiál zůstává odborně plnohodnotný i tehdy, když se společný výklad ve třídě zkrátí.
- U provozních a bezpečnostně významných situací je explicitně řečeno, že model nenahrazuje bezpečnostní funkci.

**Podoba výstupů:** učitelský scénář je řídícím dokumentem; web je zdrojem výkladu i modelů; prezentace je osnovou živého vyučování; pracovní list nese samostatné důkazy práce; studijní materiál je úplnou oporou pro samostudium. Přesná minutáž a funkce tlačítek musí být mezi těmito pohledy shodná.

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

## Čtvrtý pilot: téma 04 · po revizi hloubky (3 × 45 min)

**URL:** `/mechatronika/vyuka/3-rocnik/04/`.

- **Hodina 1 · fyzikální veličiny a Pt100:** snímač versus elektrický signál, teplota (Pt100, NTC, termočlánek), tlak, relativní vlhkost, průtok a pH. Technický diagram dvou- a čtyřvodičového měření Pt100; při 60 °C R≈123,10 Ω, s přívody 2 Ω na každý vodič R≈127,10 Ω a indikovaná T≈70,39 °C (chyba +10,39 °C). Tlak F/A = 300 kPa = 3 bar, průtok 12 l/30 s = 24 l/min.
- **Hodina 2 · detekce a pohyb:** indukční, kapacitní, optický, Hallův a mechanický princip; třívodičový PNP výstup a kompatibilní vstup PLC; výuková hystereze ON ≤8 mm a OFF ≥10 mm; enkodér n=60N/(Pt), při n=150, P=20 a t=0,2 s N=10, krok 15 ot/min, při t=2 s N=100, krok 1,5 ot/min.
- **Hodina 3 · spolehlivost a návrh:** systematické chyby, rozlišení versus přesnost, servisní případy LED ON/PLC OFF, špatný princip, nevhodná vzdálenost, chyba vedení a impulzů; samostatný návrh třídicí linky (ocel/plast, 25 mm, 150 ot/min, Pt100/2 Ω) včetně diagnostiky a bezpečnosti.
- **Výklad:** původních sedm kapitol a sedm rozbalovacích bodů zachováno, tři nové přístupné technické diagramy, řešené příklady a otázky; původní dva sdílené modely beze změny.
- **Laboratoř:** původní experimenty A–C; nové interaktivní modely D (Pt100/odpor přívodů), E (stavová hystereze), F (fáze, ztracené a falešné impulzy).
- **Studijní materiál:** devět základních oddílů + pět rozšířených samostudijních bloků, příklady a kontrolní otázky; tisk A4 / uložit jako PDF.
- **Pracovní list:** deset úloh / 50 bodů rozšířených o výpočty a vlastní rozhodování, doplňkový laboratorní protokol D–F.
- **Test:** sedm uzavřených otázek s vysvětlením a dvě náročnější otevřené úlohy (PNP/enkodér, Pt100/stanice).
- **Omezení:** Pt100 lineární aproximace 0–100 °C; čtyřvodičové měření ideálně kompenzuje vedení, ne všechny chyby; prahy hystereze 8/10 mm jsou výukové; model impulzů nepředstavuje reálný elektrický šum. PNP schéma není montážní návod ani bezpečnostní zapojení.
- **Vazby na ŠVP:** MER3-U02 / MER3-V006. Digitální simulace sama neprokazuje plné splnění V006; skutečné bezpečné měření doplnit podle vybavení. Zesílení slabých signálů V007 následuje v tématu 05.
- **Stav:** K REVIZI; nezávislá odborná a pedagogická kontrola, zobrazení na projektoru/mobilu a ověření skutečné časové náročnosti stále zbývají.
- Učitelský scénář a kontrolní výpočty: [VY_3_04_2026_27.md](VY_3_04_2026_27.md).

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

## Šestý pilot: téma 06

- Tři hodiny: výběr akčního členu a výpočet proudu, liniové schéma a samodržení, diagnostika podavače s vnějším povolením.
- Pět pohledů zahrnuje sdílený model START/STOP, rozšířený diagnostický model a samostatný návrh.
- Výstupy: MER3-V008–V010 / U03, dílčí MER3-V039 / U12.
- **Stav:** K REVIZI. [Učitelský scénář](VY_3_06_2026_27.md).

## Sedmý pilot: téma 07 · Jak počítač pracuje s informacemi

**URL:** `/mechatronika/vyuka/3-rocnik/07/`.

- **Hodina 1 (0–45):** od fyzického signálu snímače k bitu 0/1, význam dle dokumentace, bit a bajt, 2ⁿ kombinací, přehled MSB/LSB/nibble; stejný vzor `0101` jako neznaménkové číslo 5 a jako čtyři nezávislé stavové příznaky.
- **Hodina 2 (45–90):** poziční dvojková soustava a váhy, převody 1101₂ = 13₁₀, 10110₂ = 22₁₀, 19₁₀ = 10011₂; postup dělením dvěma, hranice 4 a 8 bitů, model A číslo ↔ osmibitový zápis a model B přepínání jednotlivých bitů.
- **Hodina 3 (90–135):** základy Booleovy algebry, pravdivostní tabulky AND, OR, NOT, význam závorek; model C operace, model D rozhodnutí podavače P∧K∧S, výuková diagnostika nesprávného vstupu snímače.
- **Výklad:** tři učební oblouky, sedm hlavních kapitol, sedm rozbalovacích bodů, schéma osmibitových vah, postupné řešené příklady a čtyři interaktivní modely uvnitř výkladu.
- **Laboratoř:** šest experimentů A–F, sdílené modely převodu, bitů a logiky, nová úloha E na čtení příznaku pomocí bitové masky a nová úloha F na chybné snímání při správném algoritmu.
- **Studijní materiál:** deset samostatných celků a tři rozšíření, vlastní tabulky a příklady, tisk A4 / uložit jako PDF.
- **Pracovní list:** deset úloh / 50 bodů a laboratorní protokol.
- **Test:** sedm uzavřených otázek s vysvětlením a dvě otevřené úlohy s převody, přetečením a diagnostikou.
- **Omezení:** hlavní modely pracují s neznaménkovými čísly; 0/1 bez dokumentace neznamená pevné napětí ani automaticky fyzický účinek; simulace není bezpečnostní řízení.
- **Vazby na ŠVP:** MER3-U04 / MER3-V011, základní pojmy a úvod do zobrazení informace, soustav a Booleovy algebry. Následující obvody patří do témat 08–10.
- **Stav:** K REVIZI. [Učitelský scénář](VY_3_07_2026_27.md).

## Osmý pilot: téma 08 · Logická hradla a obvody

**URL:** `/mechatronika/vyuka/3-rocnik/08/`.

- **Hodina 1 (0–45):** vstupy, funkční značky a výstupy hradel; AND, OR a NOT s pravdivostními tabulkami. Úvodní reálný problém chybné OR místo AND u podavače.
- **Hodina 2 (45–90):** odvození NAND a NOR, XOR/XNOR a rozdíl mezi nesouladem a shodou; dvoustupňová schémata (A∧B)∨C a A∧(B∨C), mezivýsledky a konkrétní protipříklad; úvod do De Morganových pravidel.
- **Hodina 3 (90–135):** návrh podavače Y=E∧((A∧P)∨M) a jeho funkční schéma. Ověření kritických kombinací, porovnání chybně uzávorkované varianty a diagnostika nesprávného vstupu snímače.
- **Výklad:** tři hodinové oblouky, sedm hlavních kapitol, sedm rozbalovacích bodů, zjednodušené přístupné SVG funkčních značek a schémat, čtyři názorné interaktivní modely.
- **Laboratoř:** šest experimentů A–F, čtyři sdílené modely, nový model F pro poruchu schématu či snímače; vstupní předpovědi a vysvětlení výsledků.
- **Studijní materiál:** deset samostatných kapitol, tři rozšířené části, pravdivostní tabulky, samostatné technické příklady; tisk A4 / PDF z prohlížeče.
- **Pracovní list:** deset úloh / 50 bodů a protokol šesti experimentů.
- **Test:** sedm uzavřených otázek s vysvětlením + dvě samostatné návrhové a diagnostické úlohy.
- **Výstupy ŠVP:** MER3-U03 / U04, V009 a V011, dílčí kombinatorická část V012. Skutečné zvládnutí se musí ověřit prací studenta; pokročilé kombinační obvody náležejí k tématu 09 a sekvenční k tématu 10.
- **Omezení:** idealizovaná 0/1 logika, zjednodušené funkční značky a provozní podmínky, nikoli výkres elektroinstalace nebo bezpečnostní funkce; fyzické hodnoty integrovaného obvodu vyžadují katalogové údaje.
- **Stav:** K REVIZI. [Učitelský scénář](VY_3_08_2026_27.md).

## Devátý pilot: téma 09 · Kombinační logické obvody

**URL:** `/mechatronika/vyuka/3-rocnik/09/`.

- **Hodina 1 (0–45):** kombinační logika jako funkce současných vstupů; technické zadání P/Q/R, osm řádků tabulky, jediný jedničkový řádek 110, funkce Y=P∧Q∧¬R, schéma z AND a NOT. Pro rychlejší zjednodušení mintermů 100+110 → P∧¬R.
- **Hodina 2 (45–90):** polosčítačka S=A XOR B a C=A AND B; úplná sčítačka S=A XOR B XOR Cin a Cout=(A∧B)∨(Cin∧(A XOR B)), převody 1+1=10₂, 1+1+1=11₂, dvoubitové 01₂+11₂=100₂.
- **Hodina 3 (90–135):** dekodér 2→4 s aktivně vysokými výstupy a povolením E; AB=00/01/10/11 vybírá D0–D3, E=0 všechny výstupy deaktivuje. Vlastní návrh a diagnostika chybných vstupních bitů.
- **Výklad:** tři hodinové oblouky, sedm hlavních kapitol, čtyři rozšiřující oddíly, sedm rozbalovacích bodů, funkční schéma a čtyři interaktivní modely (třídicí logika, polosčítačka, úplná sčítačka, dekodér).
- **Laboratoř:** šest experimentů A–F, čtyři sdílené modely, nový dvoubitový komparátor a poruchový model dekodéru. Nejprve předpověď, potom simulace, kontrola a vysvětlení.
- **Studijní materiál:** deset samostatných kapitol, tři rozšířené části a závěrečné úlohy s kontrolou; tisk A4/PDF z prohlížeče.
- **Pracovní list:** deset úloh za 50 bodů a protokol všech šesti experimentů.
- **Test:** sedm uzavřených otázek s vysvětlením a dvě samostatné konstrukční úlohy.
- **Vazby na ŠVP:** MER3-U04 / MER3-V012, dílčí kombinatorická část. Sekvenční obvody a paměť zůstávají pro téma 10, úplné splnění V012 není tvrzeno před ověřením práce studenta.
- **Omezení:** idealizovaná ustálená logika, neznaménkové binární vstupy, aktivně vysoký dekodér, bez elektrického časování nebo zatěžovacích limitů a bez bezpečnostních funkcí. Logický povel neprokazuje mechanický pohyb.
- **Stav:** K REVIZI. [Učitelský scénář](VY_3_09_2026_27.md).

## Desátý pilot: téma 10 · Sekvenční obvody a paměť

**URL:** `/mechatronika/vyuka/3-rocnik/10/`.

- **Hodina 1 (0–45):** od kombinačního chování k uloženému Q, zpětná vazba a základní RS z NOR s aktivně vysokými vstupy; SET, RESET, držení, nepřípustné S=R=1. Důraz na tabulku se starým a novým stavem.
- **Hodina 2 (45–90):** hodiny CLK a náběžná hrana, hranově řízený D flip-flop, přechodová tabulka JK včetně překlápění při J=K=1, paralelní čtyřbitový registr zapisovaný společnou hranou. Rozlišení D latch a D flip-flop.
- **Hodina 3 (90–135):** tříbitový čítač modulo 8, povolení E a RESET, přetečení 111→000; dělení pamětí registr/SRAM/DRAM/flash/ROM podle těkavosti a dalších vlastností; návrh START/STOP s prioritou STOP a zkoumání nežádoucího restartu.
- **Výklad:** tři hodinové oblouky, sedm hlavních kapitol, čtyři hlubší oddíly, sedm rozbalovacích bodů, funkční schéma se zpětnou vazbou a čtyři interaktivní modely (RS, D, registr, čítač).
- **Laboratoř:** šest experimentů A–F, čtyři sdílené modely, nový model JK a samostatná tlačítka START a STOP se zřejmou prioritou STOP. Model provozního povolení E učí, proč Y=E∧Q bez dalšího řízení restartu může být nebezpečné.
- **Studijní materiál:** deset samostatných kapitol, tři hlubší části, řešené příklady a kontrolní otázky; tisk A4/PDF z prohlížeče.
- **Pracovní list:** deset úloh / 50 bodů a laboratorní protokol šesti experimentů.
- **Test:** sedm uzavřených otázek s vysvětlením + dvě samostatné konstrukční úlohy.
- **Vazby na ŠVP:** MER3-U04 / MER3-V012 (sekvenční část) a MER3-V013 (dělení pamětí). Skutečné dosažení výstupu musí ověřit samostatná práce studenta. Téma 11 naváže na mikroprocesory a mikrořadiče.
- **Omezení:** idealizovaná 0/1 logika a ručně vyvolané hodiny bez setup/hold, metastability, zákmitu kontaktů a fyzických výstupů. Základní NOR RS při S=R=1 je jiná funkce než STOP-prioritní provozní model. Žádné zdejší ovládání není bezpečnostní funkce.
- **Stav:** K REVIZI. [Učitelský scénář](VY_3_10_2026_27.md).

## Jedenáctý pilot: téma 11 · Mikroprocesory a mikrořadiče

**URL:** `/mechatronika/vyuka/3-rocnik/11/`.

- **Hodina 1 (0–45):** CPU, ALU, registry, řídicí jednotka a podpůrné obvody; typy procesor/MCU/vývojová deska/SBC; vývoj a využití staršího i současného hardware; interaktivní srovnání Uno Rev3, Pico RP2040 a SBC s Linuxem.
- **Hodina 2 (45–90):** princip fetch–decode–execute a PC; krokování čtyř didaktických pseudoinstrukcí READ, TEST, WRITE a JUMP 0, registr ACC a příznak FLAG; rozdíl RAM a programové Flash, základní periferie.
- **Hodina 3 (90–135):** analogové a digitální signály, 10bitový ADC v modelu Uno, pracovní cyklus PWM, polling vs IRQ/timer/capture, volba hardware podle požadavků a diagnostika chybných údajů snímače či výstupního driveru.
- **Výklad:** tři hodinové oblouky, sedm hlavních kapitol, čtyři rozšiřující oddíly, sedm rozbalovacích bodů, funkční schéma CPU/periferií a čtyři interaktivní modely (pseudoprocesor, platformy, ADC/PWM, polling vs IRQ).
- **Laboratoř:** šest experimentů A–F, čtyři stejné modely a dva nové (paměťový buffer, diagnostika signálů). Vlastní předpověď, vysvětlení a protokol.
- **Studijní materiál:** deset samostatných kapitol, tři rozšířené části a závěrečné úlohy s kontrolou; tisk A4/PDF.
- **Pracovní list:** deset úloh / 50 bodů a laboratorní protokol.
- **Test:** sedm uzavřených otázek s vysvětlením a dvě samostatné konstrukční úlohy.
- **Výstupy ŠVP:** MER3-U04 / MER3-V014 a V015, MER3-U05 / MER3-V016. Téma 12 naváže hlubší architekturou mikropočítače a registrovými sadami (V017+). Dosažená znalost se ověřuje samostatnou prací studenta, ne klikáním.
- **Omezení:** idealizované pseudoinstrukce nejsou skutečná ISA AVR/Arm; 10bitové ADC a 5V reference platí pouze pro uvedený model Uno; RP2040 má programovou Flash externě na desce Pico, GPIO 3,3V; polling a IRQ modely neprokazují reálnou detekci všech impulsů. Žádné zdejší ovládání není bezpečnostní funkce.
- **Stav:** K REVIZI. [Učitelský scénář](VY_3_11_2026_27.md).

## Dvanáctý pilot: téma 12 · Jak funguje mikropočítač

**URL:** `/mechatronika/vyuka/3-rocnik/12/`.

- **Hodina 1 (0–45):** blokové schéma CPU/program/RAM/I/O, oddělení a sdílení programového/datového adresního prostoru (Harvard/von Neumann), rozdíl adresové, datové a řídicí cesty. Model 4bitové adresy, osmibitového přenosu a operace READ/WRITE.
- **Hodina 2 (45–90):** obecné role PC, IR, ACC, MAR, MDR, FLAGS, SP a jejich odlišnost od fyzických registrů AVR/Cortex-M. Mikrokrokový model FETCH/DECODE/EXECUTE symbolického programu LOAD 12, ADD 13, STORE 14, HALT; přenos výsledku z ACC do RAM[14].
- **Hodina 3 (90–135):** osmibitové ALU, příznaky C/Z, modulo 256; paměťová mapa a I/O, zásobník LIFO se SP, diagnostika chybně vybrané adresy a chybných datových bitů.
- **Výklad:** tři hodinové oblouky, sedm hlavních kapitol, čtyři rozšiřující oddíly, sedm rozbalovacích bodů, blokové schéma a čtyři interaktivní modely (architektura, sběrnice, fáze CPU, ALU).
- **Laboratoř:** šest experimentů A–F, čtyři doslova stejné modely a dvě nové simulace (čtyřmístný zásobník SP, chyba adresy/dat). Předpověď, měření modelu, vysvětlení a protokol.
- **Studijní materiál:** deset samostatných kapitol, tři hlubší oddíly, řešené příklady a kontrolní otázky; tisk A4/PDF.
- **Pracovní list:** deset úloh / 50 bodů a protokol všech šesti experimentů.
- **Test:** sedm uzavřených otázek s vysvětlením a dvě samostatné konstrukční úlohy.
- **Vazby na ŠVP:** MER3-U04 / MER3-V014 (návaznost na 11), MER3-U06 / MER3-V017, V018; V019 a V020 se budou věnovat tématu 13. Skutečné osvojení dokládá samostatná práce studenta.
- **Omezení:** symbolické učební instrukce nejsou AVR/Arm ISA; model s jedním symbolickým paměťovým prostorem je výukový von Neumannův přístup; skutečné AVR používají harvardskou organizaci. Fáze CPU nejsou skutečné hodinové takty; MAR/MDR představují didaktické role; osmibitová ALU a čtyřmístný stack nejsou reálný hardware ani bezpečnostní řízení.
- **Stav:** K REVIZI. [Učitelský scénář](VY_3_12_2026_27.md).

## Třináctý pilot: téma 13 · Hodiny, vstupy a výstupy

**URL:** `/mechatronika/vyuka/3-rocnik/13/`.

- **Hodina 1 (0–45):** zdroj hodin (interní RC, krystal, externí clock), příklad tolerancí v ppm a driftu, prescaler a timer CTC s TOP+1; 16MHz/64/TOP249 pro 1 ms; hardwarové omezení osmibitového vs 16bitového čítače.
- **Hodina 2 (45–90):** běžné registrové role klasikých megaAVR DDRx/PORTx/PINx, dvoubitový model P0 tlačítko proti GND s pull-up a P1 LED výstup, rozlišení PORT latche a čteného PIN, plovoucí vstup a elektrická omezení GPIO.
- **Hodina 3 (90–135):** mechanický zákmit, debounce se třemi shodnými 1ms vzorky, rozdíl oproti metastabilitě/synchronizátoru, polling vs IRQ/capture a diagnostika hodin, vstupu i směru LED.
- **Výklad:** tři hodinové oblouky, sedm hlavních kapitol, čtyři rozšiřující oddíly, sedm rozbalovacích bodů, funkční schéma a čtyři interaktivní modely (clock a ppm, CTC timer, GPIO DDR/PORT/PIN, debounce).
- **Laboratoř:** šest experimentů A–F, čtyři doslova stejné modely a dvě nové simulace (polling/edge capture, diagnostika hodin, pull-up a chyby směru LED).
- **Studijní materiál:** deset samostatných kapitol, tři hlubší oddíly, řešené příklady a kontrolní otázky; tisk A4/PDF.
- **Pracovní list:** deset úloh / 50 bodů a laboratorní protokol šesti experimentů.
- **Test:** sedm uzavřených otázek s vysvětlením a dvě samostatné konstrukční úlohy.
- **Vazby na ŠVP:** MER3-U06 / MER3-V018, V019, V020. Programování a další režimy I/O naváže U07/téma 14+. Skutečné osvojení dokládá nezávislý výkon studenta.
- **Omezení:** uvedené ppm jsou pouze hypotetické modely konstantní odchylky, nikoliv datasheetové záruky; model CTC nereprezentuje ISR latenci; DDRx/PORTx/PINx jsou jména klasických megaAVR, nikoli všech MCU; plovoucí PIN je neurčitý; debounce není fyzický synchronizátor; ideální IRQ/capture není univerzální záruka; žádný model není fyzické ani bezpečnostní řízení.
- **Stav:** K REVIZI. [Učitelský scénář](VY_3_13_2026_27.md).

## Učebnicová integrace dostupných stran 11–61 (2026-12-02)

Učebnice *Automatizace a automatizační technika* je ve veřejném webovém portálu už nejen evidována: [aktuální mapa realizace](UCEBNICE_AUTOMATIZACE_REGISTR_POKRYTI.md#0-realizace-na-webu--revize-2026-12-02) popisuje změněné lekce. **Zahrnuje pouze poskytnutý text**, nikoli nedodanou stranu 24 a stránky 62+.

**Aktivní praxe:** v 01/02/05/06 je vysvětlen doplněk a dovednost v pracovním listu; v bloku 07–09 jsou Booleova algebra, De Morganovy transformace, SOP/POS a Karnaughovy mapy přeneseny z informativních zmínek do hlavních hodnocených úloh. Dříve hotové sčítačky a dekodér zůstávají. Téma 10 má formalizovaný stavový přechod a kontrast polarit NAND/NOR. [Sbírka úloh](../../mechatronika/vyuka/3-rocnik/cviceni-logika/) vytváří diferencovaný nácvik mimo 135 minut jádra.

**Nová tvorba:** témata 16–19 a 24–25 již nejsou pouhými osnovami: každé má výklad 3×45 minut, laboratoř s předpovědí a změnou vstupu, studijní materiál, pracovní list (50 bodů) a test. Každé má vlastní [učitelskou přípravu](VY_3_16_2026_27.md) a 8dílný audit; využívají společný renderer a explicitně označené zdrojové soubory. **JavaScriptové vykreslení není důkaz empirické úspěšnosti**, jednotlivé výukové stránky je třeba ještě vizuálně prověřit na projektoru/mobilu a ověřit ve třídě.

**Kurikulární hranice:** 96 hodin zůstává beze změny. Povinné dovednosti ŠVP odděluj od rozšiřujících úloh (např. složité čtyřproměnné K-mapy, 2bitová násobička, 4bitový komparátor). Nové fyzické laboratorní testy neslibovat bez odpovídajícího vybavení. Provozní START/STOP není certifikovaná bezpečnostní funkce.

## Postup pro témata bez kompletního pětipohledového zpracování (14–15, 20–23, 26–32)

1. Převzít pět propojených pohledů i pedagogickou osu, nikoli slepě kopírovat obsah tématu 01.
2. U každé lekce zkontrolovat doslovné výstupy a učivo ŠVP v [registru](../kurikulum/VYSTUPY_3_ROCNIK.md).
3. Vybrat **jednu nosnou technickou situaci**, na ní vysvětlovat a procvičovat.
4. Připravit 3×45 minut včetně náhradní varianty bez vybavení a variant pro rozdílné tempo.
5. Odborně zrevidovat příklady, modely a úlohy, doplnit testy a teprve pak měnit stav na `ready`.
6. Udržovat odděleně: **plánováno / obsah vytvořen / materiál ověřen / odučeno / znalost ověřena**.

**Zásada:** Jeden dobře vysvětlený princip, který student dokáže použít, je hodnotnější než deset efektních, ale pasivních obrazovek.
