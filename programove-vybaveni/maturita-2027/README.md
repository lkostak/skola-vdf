# Maturita 2027 · předměty, otázky a knihovna zdrojů (pilot v0.4)

> **Výukový prototyp.** Nejde o oficiální školní úložiště, databázi ani prostředí pro sdílení souborů mezi studenty.

## Hlavní princip
**Předmět → maturitní otázky → přiřazené studijní zdroje.**

Předměty tvoří první úroveň navigace. Každý předmět má vlastní otázky, kterým můžeme přiřadit materiály z jediné společné knihovny. Zdroj lze i nadále spojit s více otázkami napříč předměty.

Maturitní otázka má být **rozcestníkem souvisejících zdrojů**, ne povinně vytvářenou osnovou ani jediným dlouhým výkladem. Osnova, studijní text a vlastní poznámky zůstávají volitelné.

## Jak používat
1. Otevři [webový prototyp](web/) a záložku **Předměty a otázky**. Nejprve vyber nebo vytvoř předmět a potom otevři či přidej jeho otázku.
2. **Nahrát soubor z disku** je nově výchozí volba. Klikni přímo na **Vybrat zdrojový soubor z počítače**. Název a typ zdroje se doplní automaticky. Alternativně přepni na **Přidat webový odkaz**. Podporujeme PDF/PPT/PPTX/DOC/DOCX/obrázky a další povolené formáty do 10 MB.
3. Vyplň název, typ, původ a stručný popis.
4. Přiřaď materiál k jedné nebo více otázkám. Přiřazení lze později upravit v kartě zdroje.
5. Otevři **Předměty a otázky** → vyber předmět → klikni na otázku. Uvidíš především seznam jejích zdrojů.
6. V případě potřeby rozbal **Osnovu**, **Studijní text** nebo **Moje poznámky**.
7. Vytvoř **Export úplné zálohy JSON** pro přenos mezi zařízeními.

### Ukázka
Ukázková otázka **Číselné soustavy** obsahuje odkazy na existující maturitní výklad a dvě interaktivní lekce školního webu. Výchozí krátký text je jen doplňkovým přehledem, nikoli oficiální úplnou studijní oporou.

## Datový model
- **Předmět**: samostatný objekt s trvalým ID a názvem (lze založit, přejmenovat a smazat, pokud je prázdný).
- **Otázka**: identifikátor, vazba na ID předmětu, název, volitelná osnova/text/poznámky, dva nezávislé stavy přípravy. Při změně předmětu si otázka zachovává všechny zdroje.
- **Zdroj**: identifikátor, název, typ, původ, popis, odkaz **nebo soubor**, množina ID navázaných otázek.
- **Úkol**: identifikátor, název, stav v Kanbanu.
- Soubor existuje v knihovně **jednou** a může být přiřazen k **více otázkám**.
- Odebrání vazby neodstraní materiál. Smazání zdroje z knihovny odstraní všechny jeho vazby.

## Uložení a technická omezení
- GitHub Pages je **statická webová služba**. **Neobsahuje serverové nahrávání, účty ani týmovou synchronizaci**.
- Metadata otázek, zdrojů a úkolů jsou uložena v **localStorage** aktuálního prohlížeče.
- Nahrané soubory se ukládají do **IndexedDB** téhož prohlížeče, **nikoli na GitHub**.
- Smazání dat webu/prohlížeče může soubory a katalog trvale zničit.
- **Úplná záloha JSON** zahrnuje i obsah místně nahraných souborů (Base64). Soubor zálohy může být velký. **Import** tato data obnoví.
- Jestliže soubor lokálně chybí, export úplné zálohy selže s vysvětlením místo vytvoření neúplné zálohy.
- Limit na nahraný soubor je 10 MB, limit souboru při importu 150 MB, s ohledem na limity prohlížeče. Nejde o řešení pro velká úložiště.
- Do veřejného GitHub repozitáře **neukládejte osobní data studentů**, neveřejné školní soubory ani autorsky chráněné materiály bez oprávnění.
- Starší JSON zálohy **verze 1 a 2** se automaticky převádějí na **verzi 3**: vzniknou samostatné předměty, otázky se k nim přiřadí podle názvu; existující zdroje, poznámky, úkoly i vazby se zachovají. Zálohy v1 navíc převádějí původní URL na samostatné zdroje: původní odkazy u otázek se stanou samostatnými zdroji, duplicitní URL se sloučí do jednoho zdroje s více vazbami.
- Aplikace načítá původní místní klíč \`maturita-2027-pilot-v1\`; nevyžaduje ruční smazání uložených dat.
- Pořád jde o prototyp bez serverové infrastruktury, nikoli oficiální nasazenou aplikaci školy.

## Výukové souvislosti
- **AS-IS**: odkud zdroje přicházejí a jak dnes probíhá jejich evidence.
- **TO-BE**: jednotná knihovna, metadata, vazby na témata a kontrola dostupnosti.
- **WBS / Kanban / Gantt**: práce potřebná ke zpracování zdrojů, její stav a termíny.
- **Use Case**: „Mám PDF, přidám ho do knihovny a přiřadím ke dvěma otázkám.“
- **Rizika**: ztráta dat prohlížeče, duplicity, autorská práva, neoprávněné sdílení, neaktuální informace.
- **Testování**: nahrání PDF, přiřazení ke dvěma otázkám, odebrání jedné vazby, export a import úplné zálohy.

## Další iterace
1. Skutečné společné školní úložiště a přihlášení (např. řízený backend nebo autorizovaná služba).
2. Uživatelská práva: učitel, student, soukromé vs. společné materiály.
3. Volitelná extrakce textu ze zdrojů, anotace, duplicity a až poté AI osnova/souhrn.
4. Oddělit univerzální projektovou šablonu od specifického obsahu Maturita 2027.

**Stav:** pilot v0.4 · hierarchie předmět → otázky → zdroje · prosinec 2026.
