# 05 · Procesy, Use Case a diagramy

## Use Case: Aktualizovat maturitní otázku
**Aktér:** student.  
**Předpoklad:** existuje otázka v katalogu.  
**Hlavní scénář:**
1. Student vyhledá otázku.
2. Připojí nebo upraví odkaz na podklad.
3. Změní **stav materiálů**.
4. Samostatně vyhodnotí **stav naučení**.
5. Zkontroluje nový přehled pokroku.

**Alternativa:** chybí zdroj → otázka zůstává „Materiály chybí“ a vznikne úkol k doplnění.

## Jednoduché procesní schéma
```mermaid
flowchart TD
  A[Vybrat maturitní otázku] --> B{Jsou materiály dostupné?}
  B -- Ne --> C[Vytvořit úkol: doplnit podklady]
  C --> D[Shromáždit a ověřit zdroje]
  B -- Ano --> D
  D --> E[Označit stav materiálů]
  E --> F[Studovat a procvičit otázku]
  F --> G{Dokážu ji samostatně vysvětlit?}
  G -- Ne --> F
  G -- Ano --> H[Označit stav: Umím]
```

**Pozor:** jde o procesní *flowchart*, nikoli o formálně přesný BPMN diagram. Při pozdějším tématu BPMN jej studenti převedou na události, činnosti, brány a toky.

## Co porovnat s UML
UML Use Case diagram modeluje, **co uživatel chce dělat**, nikoliv časový harmonogram projektu. UML diagram aktivit může také popsat průběh procesu, ale má vlastní notaci a pravidla.
