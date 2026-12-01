# 04 · WBS a plán projektu

## Work Breakdown Structure (WBS)
1. **Zadání**: problém, cíle, rozsah, měřítka úspěchu.
2. **Analýza**: audit zdrojů, AS-IS, uživatelé a rizika.
3. **Návrh**: TO-BE, požadavky, model dat, procesní diagramy.
4. **Plán**: úkoly, odpovědnosti, milníky, kapacity, závislosti.
5. **Realizace**: katalog otázek, přehled, tabule úkolů, export/import.
6. **Kontrola**: uživatelské testy, revize, vyhodnocení.
7. **Předání**: návod, struktura a další rozvoj.

## Ukázkové milníky (bez pevných dat)
| Milník | Podmínka dokončení | Závisí na |
|---|---|---|
| M1 Zadání schváleno | zapsané cíle a rozsah | — |
| M2 Analýza hotová | skutečný audit pěti otázek | M1 |
| M3 Návrh odsouhlasen | TO-BE + požadavky | M2 |
| M4 Funkční pilot | 6 testů prošlo | M3 |
| M5 Vyhodnocení | doporučení pro v1 | M4 |

## Mini Gantt (ilustrace, ne rozvrh)
| Činnost | Blok 1 | Blok 2 | Blok 3 | Blok 4 |
|---|:---:|:---:|:---:|:---:|
| Zadání a AS-IS | █ | | | |
| TO-BE a plán | | █ | | |
| Realizace | | █ | █ | |
| Test a předání | | | | █ |

**Rozdíl:** WBS popisuje *co* dodat, Gantt *kdy*, Kanban *v jakém stavu* práce je.
