# Maturita 2027 · projektové prostředí (pilot)

> **Výukový prototyp**, nikoli oficiální seznam maturitních otázek ani hotový školní informační systém.

## Co ověřujeme
Zda dokážeme na jednom skutečném úkolu propojit analýzu procesů, projektové plánování, práci s informacemi, dokumentaci a digitální nástroje. **Maturita 2027 je první použití univerzálního postupu, nikoli jeho jediný účel.**

[Otevřít funkční demonstrátor](web/) · [Zadání projektu](docs/01-zadani.md) · [Průvodce první hodinou](docs/07-prvni-hodina.md)

## Tři vrstvy
1. **Metodika:** problém → AS-IS → TO-BE → WBS → plán → realizace → kontrola.
2. **Projektová data:** otázky, zdroje, úkoly, rizika, milníky a jejich stav.
3. **Aplikace:** GitHub pro verze a dokumentaci; webový demonstrátor pro každodenní orientaci; diagrams.net pro procesy; GanttProject pro harmonogram.

## Co dnes funguje
- Přehled otázek s **odděleným stavem materiálů a stavem naučení**.
- Zakládání a úpravy otázek, odkazy na zdroje; filtrované zobrazení.
- Projektové úkoly v jednoduché tabuli Kanban s posouváním stavů.
- Souhrn pokroku, ukázka metodiky a projektová dokumentace.
- Export a import JSON, uložení změn jen v prohlížeči přes localStorage.

## Co ještě nefunguje (záměrně)
- Není přihlášení, serverová databáze, synchronizace zařízení, sdílený týmový stav ani propojení s GitHub Issues / Projects.
- Údaje zůstávají **jen v daném prohlížeči**; pro přenos je nutné exportovat JSON.
- Ukázkové otázky a termíny jsou **fiktivní**, nikoli převzaté z oficiálního maturitního zadání.
- Nezadávejte osobní údaje studentů ani jiné citlivé materiály do veřejného repozitáře.

## Struktura
- `docs/`: vyplněné ukázky projektové metodiky, včetně procesního schématu a rizik.
- `web/`: funkční jednoduchá aplikace bez backendu a bez externích knihoven.
- `data/`: ukázkový inventář (neoficiální).
- `tests/`: testovací scénáře a kontrolní kritéria.

## Jak začít s třídou
1. Otevřete `web/` a vyzkoušejte změnu stavu ukázkové otázky.
2. Přidejte jednu vlastní **necitlivou** otázku a jeden projektový úkol.
3. Exportujte data a ověřte, že je umíte obnovit.
4. Porovnejte [AS-IS](docs/02-as-is.md) a [TO-BE](docs/03-to-be.md).
5. Rozhodněte, co patří do **obecné šablony** a co jen do maturitního projektu.

## Další iterace
- Převést pilot do vlastního repozitáře, který půjde použít jako GitHub Template.
- Rozpracovat skutečné zadání a katalog na základě ověřených maturitních okruhů.
- Vyzkoušet GitHub Issues, Projects, milníky a Pull Request jako týmový proces.
- Ověřit přenositelnost šablony na jiný projekt (např. školní exkurzi).

**Stav:** pilot v0.1 · učitelský test · prosinec 2026.
