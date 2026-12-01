# Jednotná struktura webových lekcí · Mechatronika a robotika · 3. ročník

**Verze:** 2026-12-01 · **Stav:** pracovní standard pro všech 32 témat, pilotní implementace téma 01 **K REVIZI**.

Navazuje na [standard výuky](README.md), [šablonu](TEMPLATE.md), [kontrolu kvality](REVIEW.md) a [tematický plán](TP_3_ROCNIK_2026_27.md). Není náhradou za ŠVP ani důkazem odučení.

## Cíl

Každé téma má **stejnou navigační a pedagogickou osu**, ale přiměřený počet výkladových kapitol a různý druh ukázek. Výklad musí obstát na projektoru i při samostudiu. Praktické ukázky jsou vkládány **tam, kde se vysvětluje příslušný princip**, ne odsouvány do oddělené části.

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

## Technická pravidla

- Zachovat stabilní URL `mechatronika/vyuka/3-rocnik/NN/`, navigaci a sdílený vzhled `course.css`.
- Pro společné části plných lekcí používat třídu `lesson-standard` a komponenty `lesson-meta`, `lesson-goals`, `lesson-predict`, `lesson-criterion`, `lesson-check`, `lesson-quiz`.
- Specifické výkladové vizuály, diagramy a modely mohou mít vlastní CSS a JS. Neměnit užitečný model jen kvůli jednotnému vzhledu.
- Ovládání klávesnicí, čitelné popisky, přístupná zpětná vazba, reset, bez závislosti na barvě a bez nutnosti připojení k externím skriptům.
- **Nevydávat osnova/placeholder za hotovou lekci.** Statusy `outline`, `draft`, `review`, `ready` musí odpovídat skutečnosti. Zvlášť evidovat odučení.
- Nezobrazovat interní identifikátory ŠVP studentům, ale evidovat je v učitelské přípravě a auditní matici.
- Úloha nesmí pouze opakovat text: student musí skutečně vysvětlit, vybrat, nakreslit, naprogramovat, změřit nebo obhájit postup.
- U modelů explicitně označit idealizace a meze platnosti. U hardwaru uvést bezpečnost a podmínky práce.

## Pilot: téma 01

**URL:** `/mechatronika/vyuka/3-rocnik/01/`.

- Úvodní problém: třídění kovového dílu na dopravníku.
- Cíle: pět funkcí systému; tok informace a energie; ovládání versus regulace; přínosy a podmínky automatizace.
- Výklad: sedm stávajících kapitol, schémata a dva interaktivní modely zachovány.
- Předpovědi: porucha snímače a volba časovač/termostat.
- Samostatná aplikace: parkovací závora, pět částí + bezpečnostní opatření.
- Ověření: čtyři otázky s vysvětlením a možností opakování, bez ukládání výsledků.
- Učitelský scénář a stav revize: [VY_3_01_2026_27.md](VY_3_01_2026_27.md).

## Postup pro témata 02–32

1. Převzít tuto strukturu, nikoli slepě kopírovat obsah tématu 01.
2. U každé lekce zkontrolovat doslovné výstupy a učivo ŠVP v [registru](../kurikulum/VYSTUPY_3_ROCNIK.md).
3. Vybrat **jednu nosnou technickou situaci**, na ní vysvětlovat a procvičovat.
4. Připravit 3×45 minut včetně náhradní varianty bez vybavení a variant pro rozdílné tempo.
5. Odborně zrevidovat příklady, modely a úlohy, doplnit testy a teprve pak měnit stav na `ready`.
6. Udržovat odděleně: **plánováno / obsah vytvořen / materiál ověřen / odučeno / znalost ověřena**.

**Zásada:** Jeden dobře vysvětlený princip, který student dokáže použít, je hodnotnější než deset efektních, ale pasivních obrazovek.
