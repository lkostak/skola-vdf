# Maturitní otázka 07 · Konstrukce mikropočítačového systému, základní architektury a pojmy

**Školní web:** `mechatronika/maturita/07-konstrukce-mikropocitace/`

## Základ a hranice

- ŠVP Elektrotechnika – Mechatronika 2024, kap. 6.22, s. 477: struktura mikroprocesoru, architektura mikropočítače, registry, paměť, takt a synchronizace, I/O, komunikace a stavební moduly.
- ŠVP s. 480: struktury, vlastnosti a použití mikroprocesorů, vývojová prostředí a výběr vhodného procesoru pro úlohu.
- Pracovní pedagogické rozpracování: `Mapa_maturitnich_temat_Mechatronika_a_robotika.docx`, otázka 7. Pojmy ALU, PC, zásobník, von Neumann/Harvard a konkrétní simulace jsou rozpracování vhodné pro výuku, nikoli doslovné podotázky ze ŠVP.
- **Nepřekrývat nadměrně**: otázka 08 (paměti, čítače a časovače), 09–10 (algoritmizace a programování), 18–20 (snímače a pohony).

## Výuková architektura

Stejný model jako finální otázka 06: **srozumitelné vysvětlení → funkční ukázka → jedna dobrovolná kontrolní otázka → okamžité vysvětlení → rozbalitelné odborné podrobnosti.** Student může krok přeskočit, otázka nebrání pokračování a nic se během výkladu neznámkuje.

Po výkladu následuje **5 tematických oblastí ústní odpovědi** s odkazy do souvisejících kroků a **15 nových závěrečných aplikačních otázek**, nikoli identických s minikontrolami. Průchodem studenta provází jeden příklad: snímač teploty, mikropočítač, výkonový budič a ventilátor.

## Obsah patnácti kroků

1. Kde se vlastně skrývá počítač?
2. Z čeho se mikropočítač skládá?
3. Mikroprocesor, mikrořadič a mikropočítač: jaký je rozdíl?
4. Co se nachází uvnitř CPU?
5. Jak procesor vykoná jeden příkaz?
6. Jak CPU ví, který příkaz má vykonat dál?
7. Kde je uložen program a kde pracovní data?
8. Jak procesor najde a přečte správná data?
9. Proč existují různé architektury počítačů?
10. Proč mikropočítač potřebuje hodiny a RESET?
11. Jak se údaj ze snímače dostane do CPU?
12. Jak spolu komunikují dvě zařízení?
13. Jak CPU pozná, že se stalo něco důležitého?
14. Jak spolupracují všechny části v jednom zařízení?
15. Jak vybrat vhodný mikropočítač pro konkrétní úlohu?

## Implementace a ověření

- `index.html`: samostatná výuková stránka, interaktivní výklad, ústní osnova, závěrečný test, informace o zdrojích, navigace.
- `data.js`: všech 15 čtyřvrstvých lekcí a odlišná banka 15 otázek, rovnoměrné rozložení správných odpovědí.
- `app.js`: 15 konkrétních demonstrací, zpětná vazba bez blokování postupu, ústní odkazy, závěrečné vyhodnocení, lokální uložení naposledy otevřeného kroku.
- `lesson.css`: styl navazující na otázku 06, mobilní uspořádání, přístupné ovládání.
- `tests/mer07-course.test.js`, `.github/workflows/mer07-tests.yml`: automatické ověření všech kroků, simulací, testu a napojení na rozcestník.

## Co ověřit pedagogicky

- Umí student vysvětlit blokové schéma CPU ↔ paměť ↔ I/O?
- Rozlišuje čip mikrořadiče od desky a celého systému?
- Nezaměňuje programový čítač PC s čítačem kusů?
- Vysvětlí pořadí **fetch → decode → execute**?
- Dokáže srozumitelně odlišit adresovou/datovou/řídicí cestu a takt od vykonané instrukce?
- Umí pro konkrétní úlohu zdůvodnit základní volbu platformy?

**Poznámka:** Web je výukový materiál určený k pedagogické revizi. Vyplnění závěrečných otázek samo o sobě neprokazuje plnou připravenost na ústní maturitu.
