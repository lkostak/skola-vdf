/* Učebnicové moduly 3. ročníku. Vlastní výukové zpracování z poskytnutých stran 11–61. */
window.MER3_BOOK_UNIT_DATA={
  "16": {
    "title": "Časování programu",
    "area": "D · Mikroprocesory a programování",
    "ref": "K2-36 až K2-39 · učebnice str. 49–52",
    "lead": "Čas není počet opakování smyčky. Jak odlišit zpoždění programu, hardwarové hodiny a časovač PLC?",
    "goal": [
      "Odlišíš softwarové čekání, hardwarový timer a PLC funkční blok",
      "Z časového průběhu správně odvodíš TON, TOF a TP",
      "Na novém časovém zadání spočítáš periodu, předvolbu a odhalíš chybu restartu"
    ],
    "chapters": [
      {
        "title": "Hodina 1 · Zpoždění, perioda a fyzikální čas",
        "html": "<p>Program může čekat ve smyčce, ale tím obvykle přestane obsluhovat jiné úkoly. <strong>Hardwarový timer</strong> počítá impulzy ze známé časové základny; výstup či přerušení vyvolá v určeném okamžiku. Doba <code>T=N·Δt</code>, např. 50 kroků po 20 ms = 1 s. Nepředpokládej, že počty cyklů procesoru mají bez znalosti frekvence a instrukcí jednoznačný čas.</p><p><strong>Pozor:</strong> hodinový signál v logice a skutečný časový údaj nejsou totéž. Časovač má časovou základnu, předděličku a stavový čítač.</p>",
        "task": "Bez kalkulačky: časová základna 10 ms a hodnota 125. Jak dlouho musí trvat událost? Vysvětli rozdíl mezi čekací smyčkou a hardwarovým časovačem.",
        "answer": "125×10 ms=1250 ms=1,25 s. Hardwarový časovač může běžet i během vykonávání jiných instrukcí; blokující čekání obvykle zdržuje kód."
      },
      {
        "title": "Hodina 2 · TON, TOF a TP: tři odlišné funkce",
        "html": "<p><strong>TON</strong> zapne výstup Q až po době PT, po kterou zůstává IN aktivní. <strong>TOF</strong> po deaktivaci IN drží Q ještě PT. <strong>TP</strong> vytvoří impuls s délkou PT od spouštěcí události podle konkrétního funkčního bloku. U TON a TOF nejprve zvlášť kresli IN a teprve potom Q.</p><p>Problém: vstup TON je v 1 jen 0,7 s při PT=1 s. Nedojde k zapnutí, protože souvislá doba není dostatečná. U PLC se řiď dokumentací konkrétní implementace při opakovaném triggeru.</p>",
        "task": "Pro PT=1 s načrtni IN=1 od t=0 do 2 s a pak IN=0. Nakresli zvlášť Q pro TON a TOF. Kolik sekund po vypnutí vstupu zůstane aktivní TOF?",
        "answer": "TON=1 od t=1 s do t=2 s. TOF je při IN=1 aktivní a vypne se přibližně v t=3 s, tedy 1 s po pádu IN (ideální model bez skenovacího zpoždění)."
      },
      {
        "title": "Hodina 3 · Naplánuj správné časování zařízení",
        "html": "<p>Spouštěcí událost, doba impulzu, blokování opakování a náhlá ztráta povolení jsou čtyři různé požadavky. V konkrétním řídicím programu rozhodni, zda postačí TON/TOF/TP nebo je třeba sekvenční automat. <strong>Bezpečný stop zařízení nelze odvodit jen z volby časovače.</strong></p><p>Model průběhu musí zahrnout i krátký impuls, delší než PT, a opakovaný stisk během běhu.</p>",
        "task": "Na lince je třeba po příjezdu dílu zapnout kontrolní světlo na přesně 1 s, i když snímač rychle spadne. Navrhni typ časového bloku, vstup, výstup a způsob testování.",
        "answer": "Pro impulz pevné délky je vhodný TP (dle konkrétního PLC). Na časové ose otestuj krátký a dlouhý vstup a opakovaný impuls; chování retriggeru záleží na bloku."
      }
    ],
    "labs": [
      {
        "title": "A · Odvoď čas z časové základny",
        "prediction": "Předem vypočti T=PT×časová jednotka pro 100 kroků po 10 ms.",
        "method": "Nastav ve cvičném modelu požadované hodnoty. Zapiš výsledek, porovnej s výpočtem a změň jednotku na 20 ms.",
        "check": "1 s, potom 2 s. Změnu času způsobí i změna časové základny, ne jen číslo PT."
      },
      {
        "title": "B · Jediný vstup, tři různé výstupy",
        "prediction": "Nakresli ON a OFF dvousekundového vstupu a PT=1 s. Co udělá TON, TOF a TP?",
        "method": "U každého bloku vyznač t=0, 1, 2, 3 s, poté porovnej se vzorovým výkladem. Přidej kratší impuls 0,5 s.",
        "check": "TON při krátkém pulzu nedosáhne předvolby; TOF prodlouží výstup po konci; TP vytvoří pevnou délku dle implementace."
      },
      {
        "title": "C · Diagnostika ztráty vstupu",
        "prediction": "Jak se změní Q, když TON ztratí IN těsně před PT?",
        "method": "Vysvětli chybu, oprav předpoklad a navrhni alternativní reakci, pokud má zařízení při poruše zůstat vypnuté.",
        "check": "Standardní neretentivní TON zruší nedokončené časování; pro jinou reakci potřebujeme zvolenou funkci a samostatný návrh."
      }
    ],
    "study": [
      {
        "title": "Doba není počet iterací",
        "text": "Časová základna Δt, předvolba PT a doba výstupu T jsou odlišné veličiny. Timer v MCU může běžet podle taktovacího zdroje, PLC časový blok podle běhu řídicího systému. Výsledek ve výukovém modelu neprokazuje přesnost fyzického zařízení."
      },
      {
        "title": "Čtení časové osy",
        "text": "Pro TON čti nejprve náběh IN, pak dobu nepřerušovaného stavu 1 a až potom Q. U TOF počítej od sestupné hrany, u TP od spouštěcí události. U některých PLC může chování při opakovaném spuštění vyžadovat zvláštní blok nebo parametr."
      },
      {
        "title": "Miskoncepce",
        "text": "TON není zpožděné vypnutí; TOF není časovač, který vždy čeká se zapnutím; TP nemá pro všechna PLC totožné retrigger chování. Blokující smyčka není robustním real-time řešením."
      }
    ],
    "worksheet": [
      {
        "q": "Časová základna 5 ms, předvolba 240. Spočítej čas a jednotku.",
        "points": 8
      },
      {
        "q": "Nakresli časový průběh TON pro PT=1,5 s a vstup trvající 1 s.",
        "points": 8
      },
      {
        "q": "Nakresli TOF pro vstup aktivní do t=3 s a PT=2 s.",
        "points": 8
      },
      {
        "q": "Rozliš, zda pro přesně vymezený 0,8s impulz po náběhu vstupu vybereš TON, TOF nebo TP. Zdůvodni.",
        "points": 8
      },
      {
        "q": "Popiš dva důvody, proč samotná smyčka delay není pro všechny úkoly vhodná.",
        "points": 9
      },
      {
        "q": "Vymysli poruchový scénář opakovaného triggeru a napiš, co musíš ověřit v dokumentaci.",
        "points": 9
      }
    ],
    "quiz": [
      {
        "q": "Co znamená PT=100 při základně 10 ms?",
        "o": [
          "100 ms",
          "1 s",
          "10 s"
        ],
        "a": 1,
        "why": "100×10ms = 1000ms."
      },
      {
        "q": "Co dělá TON při IN aktivním kratší dobu než PT?",
        "o": [
          "Nezapne Q",
          "Zapne Q okamžitě",
          "Prodlouží Q po pádu IN"
        ],
        "a": 0,
        "why": "Souvislý aktivní vstup nedosáhl předvolby."
      },
      {
        "q": "Který blok prodlužuje stav Q po sestupné hraně IN?",
        "o": [
          "TON",
          "TP",
          "TOF"
        ],
        "a": 2,
        "why": "TOF zpožďuje vypnutí."
      },
      {
        "q": "Který blok je určen pro impulz předepsané délky?",
        "o": [
          "TP",
          "TOF",
          "Čítač CTU"
        ],
        "a": 0,
        "why": "TP je pulzní časovač."
      },
      {
        "q": "Proč se chování opakovaného spuštění musí ověřit v dokumentaci?",
        "o": [
          "Všechny PLC mají jinou logiku 1",
          "Retrigger a reset se liší implementací",
          "PT nemusí mít jednotky"
        ],
        "a": 1,
        "why": "Detaily záleží na konkrétním bloku a výrobci."
      }
    ],
    "open": [
      {
        "q": "Z jediné časové osy vyjádři TON/TOF/TP pro vstup vysoký 2 s a PT=1 s.",
        "answer": "TON aktivní přibližně od t=1 do 2 s; TOF od t=0 do 3 s; TP standardně od spouštěcí události přibližně 0–1 s, zvláštní situace vyžadují dokumentaci."
      },
      {
        "q": "Návrh blikání má zpřesnit periodu. Proč nestačí změnit délku delay?",
        "answer": "Zátěž, ostatní úkoly a synchronizace mohou změnit průběh; využij HW timer nebo stavové plánování času."
      }
    ]
  },
  "17": {
    "title": "PLC a žebříčkové diagramy",
    "area": "D · Mikroprocesory a programování",
    "ref": "K2-08, K2-33, K2-45, K2-56 · str. 31, 47–48, 54–61",
    "lead": "PLC čte vstupy, počítá logiku a nastavuje výstupy. Jak se ze sériových kontaktů stane skutečná podmínka?",
    "goal": [
      "Čteš a kreslíš ladder s kontakty NO, NC a cívkou",
      "Odvodíš výraz z ladder schématu a opačně",
      "Navrhneš provozní START/STOP se zvolenou prioritou a otestuješ kritické kombinace"
    ],
    "chapters": [
      {
        "title": "Hodina 1 · Sériový AND a paralelní OR v ladderu",
        "html": "<p>PLC typicky vykonává cyklus: načíst vstupy, zpracovat program, nastavit výstupy. V ladder schématu se <strong>sériové kontakty</strong> chovají jako AND a <strong>paralelní větve</strong> jako OR. Kontakt označený NO/NC popisuje logickou podmínku nad vstupním bitem, nikoli nutně mechanickou konstrukci skutečného snímače. Cívka Q nastaví logickou hodnotu výstupu.</p><p>Pro Y=(A+B)·¬C nakreslíme paralelní A/B a za ně sériově negovanou podmínku C. Výsledek musí souhlasit se všemi osmi řádky tabulky.</p>",
        "task": "Bez nápovědy načrtni ladder Y=(A+B)·¬C. Pro které trojice ABC je Q=1?",
        "answer": "ABC=010,100,110. C musí být 0 a alespoň jeden z A,B roven 1. Platí jen při deklarované polaritě vstupů."
      },
      {
        "title": "Hodina 2 · Proč samodržení potřebuje stav",
        "html": "<p>Pokud má motor běžet po uvolnění START, musíme uchovat provozní požadavek Q. K běžnému modelu s prioritou STOP patří stavová rovnice <code>Q⁺=¬T·(S+Q)</code>, kde S=START, T=STOP. Je možné ji realizovat paralelní samodržnou větví a sériovou blokovací podmínkou T, nebo použít blok RS s resetovou prioritou.</p><p>Pokud jsou START a STOP současně stisknuté, musí být priorita výslovně zadána. Set-dominantní řešení je jiné zadání a není vhodným výchozím řešením ochranné funkce.</p>",
        "task": "Vytvoř čtyři kombinace ST pro Q=0 a Q=1. Jaký má být další stav při S=T=1 a proč?",
        "answer": "STOP=1 dává Q⁺=0 pro oba staré stavy a všechny S. Nejde ale o doklad skutečného bezpečného zastavení pohonu."
      },
      {
        "title": "Hodina 3 · Od modelu k diagnostice",
        "html": "<p>Odlišuj stav výstupního bitu PLC, přítomnost napětí na cívce stykače a potvrzený pohyb stroje. Vstup může být zapojen inverzně, kontakt přilepený nebo snímač chybný. Simulace ladderu umožní ověřit pravdivostní tabulku, ale reálné napěťové prahy a dobu vypnutí musíme měřit.</p><p><strong>Rozhraní bezpečnosti:</strong> STOP v učebnicovém příkladu je provozní zastavení, nikoli automaticky obvod nouzového zastavení dle bezpečnostních požadavků.</p>",
        "task": "Diagnostikuj: PLC Q=1, ale motor stojí. Navrhni tři měřené veličiny a rozlišení možné příčiny.",
        "answer": "Zkontrolovat signál na výstupu PLC, napětí/proud na cívce stykače a zpětnou vazbu/pohyb. Samotné Q=1 není důkaz otáčení."
      }
    ],
    "labs": [
      {
        "title": "A · Čti schéma od výstupu zpět",
        "prediction": "Jakou rovnicí popíšeš paralelní A/B a sériový negovaný C?",
        "method": "Zapiš vlastní výraz, pak jej ověř na všech osmi ABC v simulátoru; změň C z 0 na 1.",
        "check": "Y=(A+B)¬C; výstup musí být při C=1 vždy 0."
      },
      {
        "title": "B · Samodržení se STOP předností",
        "prediction": "Při S=1,T=1 a Q=1 předem stanov Q⁺.",
        "method": "V modelu nastav staré Q, START a STOP, zkontroluj výsledek a změň jednu vstupní hodnotu.",
        "check": "Při T=1 je Q⁺=0 vždy. Po uvolnění STOP se stav sám nemá obnovit bez nového START podle návrhu."
      },
      {
        "title": "C · Jeden vadný vstup",
        "prediction": "Jak se projevuje chybně invertovaný kontakt C?",
        "method": "Zapiš očekávaný výstup pro ABC=110, pak zaměň NC za NO a porovnej.",
        "check": "Původně Y=1, při použití C místo ¬C pro C=0 bude výstup 0. Chybná polarita vytváří nečekané chování."
      }
    ],
    "study": [
      {
        "title": "PLC scan a význam vstupu",
        "text": "PLC neměří všechny signály ve stejném ideálním okamžiku. Typický cyklus zahrnuje načtení vstupního obrazu, výpočet a aktualizaci výstupů, ale konkrétní režim závisí na platformě. Čtení ladderu vždy začíná s definovanými signály."
      },
      {
        "title": "Kontakt není cívka",
        "text": "NO/NC jsou podmínky pravdivosti nad bitem, cívka zapisuje výsledek. Sériový proudový model je analogie, nikoli náhradní elektrické schéma napájení či funkční bezpečnosti."
      },
      {
        "title": "Samodržení a priorita",
        "text": "Q⁺=¬T(S+Q) uchovává Q při 00 a vynuluje při 01 i 11. V některých PLC jsou bloky SR a RS odlišné prioritou, proto se řiď jejich dokumentací."
      }
    ],
    "worksheet": [
      {
        "q": "Nakresli ladder pro Y=A·B a pro Y=A+B. Označ fyzické vstupy a výstup.",
        "points": 8
      },
      {
        "q": "Nakresli Y=(A+B)·¬C, sestav všech 8 řádků.",
        "points": 8
      },
      {
        "q": "Z poskytnutého dvouvětvého kontaktního schématu odvoď logický výraz, nejprve po větvích.",
        "points": 8
      },
      {
        "q": "Zapiš pro START, STOP a Q rovnice a 8 řádků přechodové tabulky.",
        "points": 8
      },
      {
        "q": "Vyhodnoť případ S=1,T=1,Q=1 a obhaj prioritu.",
        "points": 9
      },
      {
        "q": "PLC Q=1, ale stykač necvakne. Navrhni bezpečnou posloupnost diagnostických ověření.",
        "points": 9
      }
    ],
    "quiz": [
      {
        "q": "Co realizují dva NO kontakty zapojené sériově?",
        "o": [
          "OR",
          "AND",
          "XOR"
        ],
        "a": 1,
        "why": "Obě podmínky musejí být splněné současně."
      },
      {
        "q": "Co realizují dvě paralelní větve?",
        "o": [
          "OR",
          "NOT",
          "AND"
        ],
        "a": 0,
        "why": "Stačí alespoň jedna uzavřená větev."
      },
      {
        "q": "Jaký je výsledek Y=(A+B)·¬C pro ABC=110?",
        "o": [
          "0",
          "Neurčeno",
          "1"
        ],
        "a": 2,
        "why": "A+B=1 a C=0, takže ¬C=1."
      },
      {
        "q": "Jaká je stop-prioritní hodnota Q⁺ pro S=T=1?",
        "o": [
          "Q",
          "0",
          "1"
        ],
        "a": 1,
        "why": "STOP vynutí 0."
      },
      {
        "q": "Znamená výstup PLC Q=1 potvrzený fyzický pohyb?",
        "o": [
          "Ne",
          "Ano",
          "Jen pokud jsou dvě tlačítka"
        ],
        "a": 0,
        "why": "Bez snímače pohybu je to jen povel."
      }
    ],
    "open": [
      {
        "q": "Navrhni provozní START/STOP s resetovou prioritou a stavovou tabulkou.",
        "answer": "Q⁺=¬T(S+Q), hold na 00, set 10, reset 01/11. Nezaměnit se safety stop."
      },
      {
        "q": "Z cizího schématu paralelních A,B a série ¬C napiš výraz a navrhni diagnostiku.",
        "answer": "Y=(A+B)¬C; porovnat logické vstupy, fyzické kontakty a skutečnou výstupní energii."
      }
    ]
  },
  "18": {
    "title": "Programování funkčních bloků",
    "area": "D · Mikroprocesory a programování",
    "ref": "K2-37 až K2-39 · str. 51–52",
    "lead": "FBD propojuje funkční bloky místo dlouhých vět. Jak udržet správné stavy časovačů, čítačů a řídicí logiky?",
    "goal": [
      "Přečteš FBD tok signálů zleva doprava",
      "Navrhneš blok CTU a rozdíl proti CTD/CTUD",
      "Správně odlišíš TON, TOF a TP na časové ose včetně předvoleb a resetu"
    ],
    "chapters": [
      {
        "title": "Hodina 1 · Hradla a signály ve FBD",
        "html": "<p>FBD (Function Block Diagram) propojuje vstupy a výstupy funkčních bloků. Každý blok má význam, parametry a svůj případný vnitřní stav. U logické funkce <code>Y=E·(A+B)</code> vede nejprve A/B do OR, výsledek a E do AND. Rozlišuj pořadí vyhodnocování datové závislosti a časové chování skutečného PLC.</p><p>FBD je grafická reprezentace programu, nikoli jen malovaný elektrický obvod. Bloky se stavem musejí být při každém cyklu vyhodnocovány podle pravidel příslušného prostředí.</p>",
        "task": "Nakresli dva bloky pro Y=E·(A+B). Co se stane při E=0?",
        "answer": "OR(A,B) → AND s E. Při E=0 je Y=0 bez ohledu na A a B."
      },
      {
        "title": "Hodina 2 · Čítače CTU, CTD a CTUD",
        "html": "<p><strong>CTU</strong> čítá události nahoru, <strong>CTD</strong> dolů, <strong>CTUD</strong> zvládá oba směry. Důležité jsou vstupy počítání (často náběžné hrany), reset/předvolba, čítačová hodnota CV a příznak dosažení hodnoty. Jeden dlouze držený vstup nesmí být bez úmyslu zaměněn za mnoho impulzů.</p><p>Pro čítač kusů je třeba určit, jestli se počítá hrana, nebo logická úroveň a co se stane při resetu a překročení limitu.</p>",
        "task": "CTU začíná na 0, na vstupu přicházejí tři jednotlivé náběžné hrany, PV=3. Jaké bude CV a příznak dosažení předvolby?",
        "answer": "CV=3; odpovídající příznak dosažení předvolby je aktivní dle konkrétního bloku, když CV ≥ PV. Nejde o modulo čítač bez další logiky."
      },
      {
        "title": "Hodina 3 · Časovače a stavové propojení bloků",
        "html": "<p><strong>TON</strong> vyžaduje souvisle aktivní IN po dobu PT. <strong>TOF</strong> drží výstup ještě po pádu IN. <strong>TP</strong> vytváří časově definovaný impulz. FBD program může například po dosažení pěti kusů CTU spustit TON, ale musíme ujasnit, zda jde o krátkou událost nebo trvale aktivní podmínku.</p><p>Provozní stop, restart po ztrátě napájení a bezpečnostní omezení vyžadují zvláštní návrh; samostatný FBD blok nestačí k certifikaci.</p>",
        "task": "Kdy se rozsvítí kontrolka přes TON s PT=2 s, jestliže signál dosažení počtu drží jen 1 s?",
        "answer": "Nerozsvítí se, protože 1 s nedosáhne PT. Nutno změnit zadání, trvání nebo funkci, nikoli jen kresbu."
      }
    ],
    "labs": [
      {
        "title": "A · Hradla FBD",
        "prediction": "Pro E=0,A=B=1 předpověz Y.",
        "method": "Spoj OR a AND a vyzkoušej všechny varianty E, A a B. Zapiš, který vstup má rozhodující blokovací roli.",
        "check": "Y=0 při E=0. Při E=1 je Y=A+B."
      },
      {
        "title": "B · Pulzy čítače",
        "prediction": "Co se stane, když se vstup CU drží na 1 po více skenů?",
        "method": "Porovnej tři samostatné náběžné hrany s jedním dlouhým impulzem, zaznamenej CV.",
        "check": "Typický CTU sleduje náběžné hrany; jeden dlouhý impuls se nemá počítat opakovaně."
      },
      {
        "title": "C · Časovač po dosažení počtu",
        "prediction": "TON PT=1s dostane signál IN pouze 0,5s: jaký je Q?",
        "method": "Vytvoř časovou stopu, navrhni dvě změny, které umožní Q=1, a zhodnoť restart.",
        "check": "Q zůstane 0; prodloužit IN nebo změnit vhodně blok/strategii. Restart a výpadky otestovat samostatně."
      }
    ],
    "study": [
      {
        "title": "Bloky s pamětí a bez ní",
        "text": "AND/OR počítají jen ze současných vstupů, CTU a časovače uchovávají vnitřní stav (CV, uplynulý čas). Hodnotu výstupu je třeba číst společně s vnitřním stavem a pravidly obnovy."
      },
      {
        "title": "Vstupy a parametry",
        "text": "CU/CD, R, PV a CV nejsou totéž. Funkce CTUD může definovat souběžné vstupy zvláštním způsobem; při školní implementaci ověř konkrétního dodavatele a specifikaci."
      },
      {
        "title": "Časování a jednotky",
        "text": "PT=100 s krokem 10 ms znamená 1 s, nikoliv 100 s. Některé moderní PLC používají přímo časový typ místo násobení číselnou jednotkou."
      }
    ],
    "worksheet": [
      {
        "q": "Z výrazu Y=E(A+B) nakresli FBD a šest kontrastních vstupních kombinací.",
        "points": 8
      },
      {
        "q": "CTU: CV=0, PV=4. Vypiš stav po pěti jednotlivých hranách a označ okamžik dosažení PV.",
        "points": 8
      },
      {
        "q": "Uveď rozdíl mezi CTU, CTD a CTUD i roli resetu/předvolby.",
        "points": 8
      },
      {
        "q": "Nakresli TON, TOF, TP pro IN 2s a PT=1s, vyznač přechodové časy.",
        "points": 8
      },
      {
        "q": "Navrhni FBD pro alarm po třech kusech a souvislém překročení času 2s.",
        "points": 9
      },
      {
        "q": "Diagnostikuj, proč držené CU nezapočte třikrát, a oprav chybnou domněnku.",
        "points": 9
      }
    ],
    "quiz": [
      {
        "q": "Který blok běžně uchovává stav?",
        "o": [
          "OR",
          "AND",
          "CTU"
        ],
        "a": 2,
        "why": "Čítač drží CV mezi cykly."
      },
      {
        "q": "Jaký je důsledek E=0 u Y=E(A+B)?",
        "o": [
          "Y=0",
          "Y=A+B",
          "Y=1"
        ],
        "a": 0,
        "why": "E blokuje výsledný součin."
      },
      {
        "q": "Co obvykle počítá vstup CU u CTU?",
        "o": [
          "Každý sken s úrovní 1",
          "Náběžné hrany",
          "Jednotky času"
        ],
        "a": 1,
        "why": "Standardní CTU pracuje s událostí hrany."
      },
      {
        "q": "Který blok prodlužuje Q po pádu IN?",
        "o": [
          "TOF",
          "TON",
          "CTD"
        ],
        "a": 0,
        "why": "TOF je zpožděné vypnutí."
      },
      {
        "q": "CTU dosáhne PV. Je tím garantován bezpečný stop?",
        "o": [
          "Ano",
          "Ne",
          "Jen při PV=1"
        ],
        "a": 1,
        "why": "Provozní funkční blok není bezpečnostní certifikace."
      }
    ],
    "open": [
      {
        "q": "Zkonstruuj pomocí FBD Y=E(A+B) a zdůvodni pořadí vyhodnocení.",
        "answer": "OR(A,B) a AND s E; chování ověř všech osm vstupů."
      },
      {
        "q": "Po třech kusech má alarm sepnout až po 1s trvání výstrahy. Navrhni bloky a časovou stopu.",
        "answer": "CTU s PV=3 generuje trvalý signál dosažení; tento vstup přivádí na TON PT=1s, reset definovat zvlášť."
      }
    ]
  },
  "19": {
    "title": "Řízení postupných činností",
    "area": "D · Mikroprocesory a programování",
    "ref": "K2-28 až K2-29, K2-52 · str. 44–45, 59–60",
    "lead": "Už nestačí současné vstupy. Stroj má kroky, paměť a události, které určují, co smí dělat dál.",
    "goal": [
      "Sestavíš stavový diagram a přechodovou tabulku",
      "Nakreslíš jednoduchý Grafcet se stavy, podmínkami a akcemi",
      "Odhalíš chybějící přechod, neošetřený reset a možný hazard"
    ],
    "chapters": [
      {
        "title": "Hodina 1 · Od samodržení k automatu",
        "html": "<p>Stavový automat má <strong>konečnou množinu stavů</strong>, přechodové podmínky a akce. Stejná kombinace fyzických vstupů může při jiném uloženém stavu vyvolat jiný výstup. Přechodový graf kreslí uzly/stavy a šipky/podmínky, tabulka starý stav + vstup → nový stav umožňuje kontrolu všech variant.</p><p>Na jednoduchém START/STOP máme stavy Q=0 a Q=1. Z nich lze postavit složitější zařízení, například robotický vozík.</p>",
        "task": "Nakresli stavy Q0 a Q1 se STOP předností. Která událost vyvolá 0→1 a která 1→0?",
        "answer": "Při S=1,T=0 přejde Q0→Q1; při T=1 přejde Q1→Q0. Zbytek držení tvoří smyčky."
      },
      {
        "title": "Hodina 2 · Grafcet: krok, přechod, akce",
        "html": "<p><strong>Grafcet</strong> popisuje posloupnost aktivních kroků a přechodových podmínek. V modelu vozíku: S0 = výchozí/čeká, S1 = pohyb doprava, S2 = pohyb doleva. Po START přejde S0→S1; po pravém koncovém spínači P přejde S1→S2; po levém L přejde S2→S0.</p><p>Akce pohonu jsou vázané na aktivní krok. Do zadání patří také výchozí stav a požadavek vzájemného vyloučení směru; nejedná se o bezpečnostně úplný stroj.</p>",
        "task": "Nakresli 3 kroky Grafcetu a zapiš po jednom spouštěči pro každou šipku. Co se stane, když P nikdy nereaguje?",
        "answer": "Sekvence se bez zvláštní ochrany může zablokovat v S1; v reálném návrhu je třeba hlídat limit, časovou ochranu a fyzické bezpečné zastavení."
      },
      {
        "title": "Hodina 3 · Nápojový automat jako projekt",
        "html": "<p>Zadání nápojového automatu lze rozdělit na <strong>kombinační rozhodnutí</strong> (mince správná, vybrán nápoj, zásoba dostupná) a <strong>sekvenční proces</strong> (čekání → výběr → dávkování → návrat). Časovač vymezuje dobu vydávání, stavový automat pamatuje, že mince již byla přijata.</p><p>Ošetři neplatnou volbu, prázdnou surovinu, opakovaný stisk a výpadek napájení. Žádné dávkování nesmí pokračovat jen proto, že tlačítko zůstalo stisknuté.</p>",
        "task": "Navrhni minimálně čtyři stavy automatu a podmínky mezi nimi. Ve kterém kroku se používá časovač TP nebo jiný přesně určený časový model?",
        "answer": "S0 čeká, S1 ověřuje volbu, S2 dávkuje, S3 dokončuje/vrací se. Dávkování běží pod kontrolou času a stavu, ne jen kombinací držených vstupů."
      }
    ],
    "labs": [
      {
        "title": "A · Stavový diagram START/STOP",
        "prediction": "Jaký další stav bude při S=1,T=1, jestliže STOP má prioritu?",
        "method": "Doplň tabulku, zvol Q0/Q1 a ověř každou šipku; změň prioritu na START a porovnej rozdíl.",
        "check": "Reset-dominantní: Q⁺=0; set-dominantní odlišné zadání může dát 1."
      },
      {
        "title": "B · Vozík se dvěma koncovými spínači",
        "prediction": "Z výchozího S0 po START a po P/L předpověz postup stavů.",
        "method": "Sleduj S0→S1→S2→S0 a zablokuj pravý spínač P; zapiš neošetřenou situaci.",
        "check": "Bez P automat zůstane v S1; vyžaduje timeout a bezpečnostní analýzu."
      },
      {
        "title": "C · Nápojový automat",
        "prediction": "Co se stane, když zvolený sirup není k dispozici?",
        "method": "Navrhni zamítnutí volby a návrat do vhodného stavu, porovnej s chybně stálým výstupem ventilu.",
        "check": "Nespustit dávkování; stav musí čekat na novou volbu, případně provést definované vrácení mince."
      }
    ],
    "study": [
      {
        "title": "Stav není výstup",
        "text": "Stav Q či S0/S1 je uložená informace o postupu zařízení. Výstupní ventil nebo motor je akce odvozená ze stavu a někdy i aktuálních vstupů."
      },
      {
        "title": "Grafcet versus libovolný obrázek šipek",
        "text": "Grafcet vyžaduje definované kroky, přechody a podmínky. Jeho použití pro PLC musí respektovat implementační pravidla a scan."
      },
      {
        "title": "Hraniční stavy a bezpečnost",
        "text": "Chybějící koncový spínač, souběh příkazů, ztráta napájení a nekonečný čekací stav musí mít navrženou reakci. Školní stavový model sám není kompletní bezpečnostní řízení."
      }
    ],
    "worksheet": [
      {
        "q": "Nakresli stavový graf START/STOP s resetovou prioritou.",
        "points": 8
      },
      {
        "q": "Vyplň přechodovou tabulku dvou stavů Q0/Q1 pro všechny ST.",
        "points": 8
      },
      {
        "q": "Nakresli tříkrokový Grafcet vozíku s START, P, L.",
        "points": 8
      },
      {
        "q": "Předpověz stav po posloupnosti START, P, L a uveď akce v každém kroku.",
        "points": 8
      },
      {
        "q": "Doplň diagnostiku: P nefunguje. Navrhni bezpečnou reakci na chybu bez konstrukčních detailů.",
        "points": 9
      },
      {
        "q": "Navrhni 4–5 stavů nápojového automatu s nepřítomnou surovinou a časovým dávkováním.",
        "points": 9
      }
    ],
    "quiz": [
      {
        "q": "Co odlišuje sekvenční řízení od kombinačního?",
        "o": [
          "Barva vodičů",
          "Uložený stav",
          "Počet hradel"
        ],
        "a": 1,
        "why": "Výsledek závisí na historii."
      },
      {
        "q": "Co znamená uzel ve stavovém diagramu?",
        "o": [
          "Vstupní vodič",
          "Fyzický snímač",
          "Vnitřní stav"
        ],
        "a": 2,
        "why": "Uzly reprezentují stavy."
      },
      {
        "q": "Co musí mít přechod Grafcetu?",
        "o": [
          "Podmínku události",
          "Vždy motor",
          "Jediný analogový výstup"
        ],
        "a": 0,
        "why": "Krok se změní, je-li splněna přechodová podmínka."
      },
      {
        "q": "Co má dělat automat, pokud pravý spínač nikdy nereaguje?",
        "o": [
          "Navždy jet doprava",
          "Mít definovanou poruchovou reakci",
          "Ignorovat vstup"
        ],
        "a": 1,
        "why": "Skutečný systém potřebuje detekci selhání a ochranu."
      },
      {
        "q": "Stačí ke správnému časovanému dávkování jen Y=mince·volba?",
        "o": [
          "Ano",
          "Pouze s AND",
          "Ne, chybí historie a čas"
        ],
        "a": 2,
        "why": "Dávkování je sekvenční proces."
      }
    ],
    "open": [
      {
        "q": "Nakresli Grafcet S0→S1→S2→S0 a připiš akce a koncové podmínky.",
        "answer": "START, pravý P a levý L vyvolávají přechody; akce pohon doprava/doleva dle aktivního kroku."
      },
      {
        "q": "Vyjmenuj čtyři hraniční stavy, které musíš ověřit u nápojového automatu.",
        "answer": "Např. chybějící mince, nedostupná surovina, opakovaný stisk, přerušení napájení nebo zablokovaný ventil."
      }
    ]
  },
  "24": {
    "title": "Proč potřebujeme zpětnou vazbu?",
    "area": "E · Regulace a inteligentní řízení",
    "ref": "K1-12 až K1-21 · učebnice str. 14–22",
    "lead": "Když stroj dostane povel, ještě nevíme, zda se stal požadovaný výsledek. Jak mu vrátit informaci o skutečnosti?",
    "goal": [
      "Rozlišíš ovládání v otevřené smyčce od regulace",
      "Nakreslíš informační zpětnou vazbu a oddělíš ji od toku energie",
      "Změříš na modelu reakci na poruchu a vysvětlíš mez modelu"
    ],
    "chapters": [
      {
        "title": "Hodina 1 · Povel není důkaz výsledku",
        "html": "<p>Otevřené ovládání vyšle příkaz bez průběžného vyhodnocování výsledku. Ventilátor může mít přikázáno běžet, ale být zablokovaný. <strong>Regulace</strong> využívá informaci o skutečném stavu a vyhodnocuje rozdíl proti požadované hodnotě.</p><p>Historické mechanické regulátory u mlýnů a Wattova odstředivého regulátoru ukazují, že zpětná vazba existovala dlouho před elektronickými PLC.</p>",
        "task": "Nakresli dva diagramy: ventilátor se spínačem a ventilátor udržující požadovanou teplotu. Kde se vrací informace?",
        "answer": "Regulační varianta obsahuje snímač teploty, porovnání a zásah ventilátoru; otevřená varianta bez automatického měření výsledku."
      },
      {
        "title": "Hodina 2 · Požadavek, skutečnost, odchylka",
        "html": "<p>Nejprve stanov veličiny: <strong>w</strong> požadovaná hodnota, <strong>y</strong> skutečná měřená hodnota, <strong>e=w−y</strong> regulační odchylka v běžné konvenci. Pokud chceme 23 °C a naměříme 20 °C, e=+3 °C. Jiná konvence může změnit znaménko; musí být výslovná.</p><p>Regulátor používá odchylku, ale zvolený akční zásah musí působit správným směrem. Jinak může kladná zpětná vazba odchylku zvětšovat.</p>",
        "task": "Pro w=23 °C napiš e při y=20,23,26 °C a odpovídající požadovaný směr působení topení.",
        "answer": "e=+3,0,−3 °C; při nižší teplotě má topení zvýšit výkon, při vyšší snížit."
      },
      {
        "title": "Hodina 3 · Porucha a omezení modelu",
        "html": "<p>V reálné soustavě mění výsledek nejen řízený zásah, ale i <strong>poruchová veličina</strong>, například otevřené okno, změna zátěže či kolísání tlaku. Zpětná vazba umožňuje průběžně kompenzovat část poruch, nezaručuje však automaticky stabilitu.</p><p>Srovnej model, kde změna výkonu působí okamžitě, se skutečnou soustavou se zpožděním a tepelnou setrvačností.</p>",
        "task": "Snímač hlásí stabilních 23 °C, ale okno se otevře. Popiš očekávaný první účinek a následnou regulaci. Co musí model obsahovat, aby byl věrohodnější?",
        "answer": "Teplota začne klesat a regulátor zvýší topení; model by měl zahrnout tepelnou kapacitu, přenos tepla a zpoždění měření i zásahu."
      }
    ],
    "labs": [
      {
        "title": "A · Bez zpětné vazby",
        "prediction": "Změň tepelné ztráty při nezměněném výkonu. Co udělá teplota?",
        "method": "Ve výukovém modelu nastav pevný výkon a posuň poruchu, zapiš původní a novou hodnotu.",
        "check": "Pevný zásah nemusí udržet původní teplotu při změně podmínek."
      },
      {
        "title": "B · Uzavřená smyčka",
        "prediction": "Při y menším než w rozhodni o směru zvýšení topení.",
        "method": "Změň žádanou hodnotu a ověř znaménko e i zásah; porovnej s otevřenou smyčkou.",
        "check": "V běžné konvenci e=w−y, při y<w vychází kladné e a topení má reagovat kladně."
      },
      {
        "title": "C · Snímač s chybou",
        "prediction": "Co se stane, když měřená teplota má chybu +4 °C?",
        "method": "V modelu uvažuj skutečně 19 °C, snímač ukazuje 23 °C; rozhodni, co udělá regulátor.",
        "check": "Chybná informace může vyvolat nesprávný nebo žádný zásah; zpětná vazba není dokonalá."
      }
    ],
    "study": [
      {
        "title": "Ovládání není regulace",
        "text": "Při ovládání může člověk podle zkušenosti opravovat povely, ale automatický obvod bez měření výstupu zůstává otevřený. Automatická regulace využívá měření regulované veličiny."
      },
      {
        "title": "Informační a energetické toky",
        "text": "Signál snímače vrací informaci o teplotě; výkon topení je fyzikální energie. Nevyměňuj je při kreslení bloků."
      },
      {
        "title": "Kybernetická černá skříňka",
        "text": "Při modelování sleduj vazbu vstup–výstup bez předstírání, že jednoduchý model zachytí všechny vlivy. Přítomnost zpětné vazby sama nezaručuje stabilní provoz."
      }
    ],
    "worksheet": [
      {
        "q": "Nakresli otevřenou smyčku ventilátoru a popiš vstup/výstup.",
        "points": 8
      },
      {
        "q": "Nakresli uzavřenou regulační smyčku teploty a označ měření.",
        "points": 8
      },
      {
        "q": "Při w=22°C, y=19°C, y=22°C a y=25°C vypočti e.",
        "points": 8
      },
      {
        "q": "Vysvětli, proč PLC Q=1 není důkaz pohybu motoru.",
        "points": 8
      },
      {
        "q": "Otevřené okno je porucha. Popiš reakci otevřeného a uzavřeného systému.",
        "points": 9
      },
      {
        "q": "Vymysli chybný snímač a uveď meze jednoduchého modelu.",
        "points": 9
      }
    ],
    "quiz": [
      {
        "q": "Která smyčka používá měření výsledku k úpravě zásahu?",
        "o": [
          "Otevřená",
          "Uzavřená",
          "Žádná"
        ],
        "a": 1,
        "why": "Regulace používá zpětnou vazbu."
      },
      {
        "q": "Co je e při w=23°C a y=20°C?",
        "o": [
          "+3°C",
          "−3°C",
          "0°C"
        ],
        "a": 0,
        "why": "e=w−y=3°C."
      },
      {
        "q": "Co je poruchová veličina?",
        "o": [
          "Vždy jen chyba senzoru",
          "Vliv okolí na řízený proces",
          "Vždy hodnota w"
        ],
        "a": 1,
        "why": "Poruchy mohou měnit výsledek i bez změny povelu."
      },
      {
        "q": "Dokazuje Q=1 fyzický pohyb?",
        "o": [
          "Ano",
          "Jen při 24V",
          "Ne"
        ],
        "a": 2,
        "why": "Povel není měření výsledku."
      },
      {
        "q": "Zaručuje samotná přítomnost zpětné vazby stabilitu?",
        "o": [
          "Ano",
          "Ne",
          "Pouze u vody"
        ],
        "a": 1,
        "why": "Nesprávné znaménko, zpoždění a parametry mohou způsobit nestabilitu."
      }
    ],
    "open": [
      {
        "q": "Nakresli přenos informace a energie v systému udržování teploty.",
        "answer": "Informace: y→snímač→regulátor, energie: zdroj→topení→místnost."
      },
      {
        "q": "Porovnej otevřený a uzavřený systém při stejné změně tepelné ztráty.",
        "answer": "Otevřený nemá automatické kompenzační vyhodnocení výsledku, uzavřený upraví akční zásah podle e."
      }
    ]
  },
  "25": {
    "title": "Regulační smyčka a její schéma",
    "area": "E · Regulace a inteligentní řízení",
    "ref": "K1-12 až K1-21 · učebnice str. 14–22",
    "lead": "Jedna smyčka, několik zcela různých veličin. Umíš poznat, co je požadavek, měření, řízení a porucha?",
    "goal": [
      "Správně popíšeš w, e, u, y a d ve schématu",
      "Odlišíš regulátor, snímač, akční člen a řízenou soustavu",
      "Na konkrétní poruše vysvětlíš zápornou zpětnou vazbu a její meze"
    ],
    "chapters": [
      {
        "title": "Hodina 1 · Bloky a veličiny",
        "html": "<p>Standardní schéma: žádaná hodnota <strong>w</strong> → porovnání → regulační odchylka <strong>e</strong> → regulátor → akční zásah <strong>u</strong> → soustava → výstup <strong>y</strong>. Měření vrací y do záporného vstupu porovnávacího členu. Poruchová veličina <strong>d</strong> ovlivňuje soustavu nezávisle na u.</p><p>Záporná zpětná vazba v této konvenci usiluje o zmenšování e, ale ne každé navržené zapojení se chová stabilně.</p>",
        "task": "Bez předlohy nakresli smyčku s w,e,u,y,d a šipkou zpětné vazby. Kam připojíš snímač a kam zdroj tepelné energie?",
        "answer": "Snímač na y v informační zpětné vazbě; energie do topení/soustavy. Porucha d působí na proces, nikoli přímo jako w."
      },
      {
        "title": "Hodina 2 · Co patří do regulátoru a co do soustavy",
        "html": "<p><strong>Regulátor</strong> vytváří požadovaný akční zásah podle odchylky. <strong>Akční člen</strong> přeměňuje řídicí signál v účinný fyzický zásah. <strong>Regulovaná soustava</strong> představuje vlastní proces, například tepelný děj v místnosti. <strong>Snímač</strong> převádí fyzikální veličinu do měřicí informace.</p><p>V jedné blokové kresbě je možné spojit některé dílčí členy do celku, ale je třeba jasně říci, co blok zahrnuje. Model se nezaměňuje za původní hmotné zařízení.</p>",
        "task": "U tepelné soustavy rozliš termostatický algoritmus, SSR/stykač, topení, místnost a čidlo. Který člen pracuje se signálem a který s výkonem?",
        "answer": "Algoritmus regulátoru pracuje s informací, akční člen spíná energii, topení/místnost realizuje fyzikální proces, čidlo přenáší měření zpět."
      },
      {
        "title": "Hodina 3 · Test poruchy a znaménka",
        "html": "<p>Sled w→e→u→y→měření je uzavřená informační smyčka. Když porucha d sníží y, e=w−y se zvýší; vhodně navržený regulátor zvýší u tak, aby y rostlo. Chybně obrácené znaménko může poruchu ještě zesilovat.</p><p>Zpoždění, saturace, nepřesné snímače a šum mohou zvýšit odchylku. Přesná stabilita se učí později v tématech 29–30; zde jde o správné schéma, směr zásahu a meze abstraktního modelu.</p>",
        "task": "Nádrž má požadovanou hladinu 60 cm, měření 45 cm. e=? Co udělá napouštěcí ventil při správně navržené zpětné vazbě a co při chybně obrácené?",
        "answer": "e=+15 cm; ventil by měl napouštět, zatímco chybný směr může hladinu snižovat nebo nepomáhat. Musí platit technická omezení."
      }
    ],
    "labs": [
      {
        "title": "A · Identifikuj části smyčky",
        "prediction": "Je snímač tlaku akční člen nebo součást měřicí větve?",
        "method": "Přerýsuj smyčku a popiš každý blok, poté vyměň tlak za teplotu.",
        "check": "Snímač dodává informace, akční člen mění fyzikální děj."
      },
      {
        "title": "B · Porucha v nádrži",
        "prediction": "Co nastane s e, když hladina klesne při stejném w?",
        "method": "Zapiš y1, y2, vypočti e a navrhni kladný směr ventilu.",
        "check": "Klesá y, roste e; u napouštěcího ventilu obvykle roste požadavek na průtok."
      },
      {
        "title": "C · Chybná měřicí větev",
        "prediction": "Co by regulátor dělal, kdyby čidlo ukazovalo o 10cm více?",
        "method": "Porovnej u pro správné a zkreslené měření a zakresli chybné znaménko.",
        "check": "Měření +10cm sníží vypočtené e o 10cm a může omezit napouštění navzdory nízké hladině."
      }
    ],
    "study": [
      {
        "title": "Názvosloví a signálové směry",
        "text": "w je řídicí/žádaná veličina, y regulovaná veličina, e odchylka, u akční veličina a d poruchový vliv. Podle notace zdroje se mohou značky lišit; vždy je definuj u schématu."
      },
      {
        "title": "Reálná soustava a model",
        "text": "Soustava je skutečný proces, blokový model pouze představuje jeho relevantní vstupy/výstupy; samostatný výpočet bez fyzických parametrů není důkazem bezpečného a stabilního řízení."
      },
      {
        "title": "Negativní zpětná vazba",
        "text": "Správně orientovaná vazba má směřovat proti růstu regulační odchylky, přesto může být systém kvůli zpoždění a zesílení nestabilní."
      }
    ],
    "worksheet": [
      {
        "q": "Nakresli regulační smyčku a označ w,e,u,y a poruchu d.",
        "points": 8
      },
      {
        "q": "Při w=70cm a y=55cm vypočti e; popiš vhodný směr otevření ventilu.",
        "points": 8
      },
      {
        "q": "Rozděl pět prvků na regulátor, snímač, akční člen a soustavu.",
        "points": 8
      },
      {
        "q": "Odliš tok informace a tok vody/elektrické energie ve schématu.",
        "points": 8
      },
      {
        "q": "Prokaž na dvou situacích, že obrácený směr regulátoru může problém zhoršit.",
        "points": 9
      },
      {
        "q": "Navrhni kontrolu chybného čidla a popiš, co blokový model neobsahuje.",
        "points": 9
      }
    ],
    "quiz": [
      {
        "q": "Co se označuje symbolem e?",
        "o": [
          "Výkon motoru",
          "Regulační odchylka",
          "Tlak čerpadla"
        ],
        "a": 1,
        "why": "e=w−y ve zvolené konvenci."
      },
      {
        "q": "Kde se nachází porovnávací člen?",
        "o": [
          "Mezi w a měřením y",
          "Za výstupem motoru bez vazby",
          "Jen v senzoru"
        ],
        "a": 0,
        "why": "Porovnává žádanou a skutečnou veličinu."
      },
      {
        "q": "Co dělá akční člen?",
        "o": [
          "Jen měří",
          "Ukládá soubor",
          "Provádí fyzický zásah"
        ],
        "a": 2,
        "why": "Vykonává zásah do reálné soustavy."
      },
      {
        "q": "Co je d ve schématu?",
        "o": [
          "Poruchový vliv",
          "Vždy výstup Q",
          "Takt"
        ],
        "a": 0,
        "why": "d reprezentuje vnější vliv na proces."
      },
      {
        "q": "Zaručuje schéma zpětné vazby stabilitu?",
        "o": [
          "Ano",
          "Ne",
          "Pouze ve vodě"
        ],
        "a": 1,
        "why": "Parametry a zpoždění mohou vést k nestabilitě."
      }
    ],
    "open": [
      {
        "q": "U topení popiš řetězec w→e→regulátor→akční člen→soustava→y a snímač.",
        "answer": "Žádaná teplota, odchylka, algoritmus, relé/SSR, místnost/topné těleso, měřená teplota."
      },
      {
        "q": "Vymysli poruchu a zdůvodni reakci záporné zpětné vazby.",
        "answer": "Otevřené okno sníží y, zvýší e a regulátor má zvýšit u pro topení, jsou-li splněna omezení."
      }
    ]
  }
};
