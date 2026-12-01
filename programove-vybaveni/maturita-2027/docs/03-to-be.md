# 03 · TO-BE: Cílový stav

## Princip
Student otevře **jediný rozcestník** a okamžitě zjistí:
- jaké otázky existují a kde má jejich zdroje,
- které materiály chybí,
- co už zvládá a co musí opakovat,
- jaké projektové úkoly čekají na dokončení.

## Funkční požadavky
| ID | Požadavek | Priorita | Ověření |
|---|---|---|---|
| F01 | přidat otázku s předmětem | musí být | nová otázka se zobrazí |
| F02 | oddělit stav materiálů a učení | musí být | změna jednoho neovlivní druhý |
| F03 | připojit odkaz na zdroj | musí být | odkaz se otevře |
| F04 | filtrovat / vyhledat otázky | musí být | najdu otázku dle názvu |
| F05 | spravovat stav projektového úkolu | musí být | přesun K vyřízení → Hotovo |
| F06 | exportovat a obnovit data | musí být | opakovaný import odpovídá exportu |
| F07 | týmové sdílení a synchronizace | budoucí | není v pilotu |

## Nefunkční požadavky
- Rozhraní funguje na mobilu i PC.
- Bez registrace lze pracovat s fiktivním vzorkem.
- Citlivé údaje nejsou ukládány do veřejného repozitáře.
- Je jasně uvedeno, co systém neumí.

## Technické rozhodnutí (pilot)
Statický HTML/CSS/JavaScript a localStorage. GitHub uchovává a verzionuje zdrojové soubory a metodiku; **neukládá soukromé stavy studentů**. To je důležité omezení, které bude předmětem vyhodnocení.
