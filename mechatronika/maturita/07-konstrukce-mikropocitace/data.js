/* Maturitní otázka 07. Didaktické rozpracování ŠVP 2024, s. 477 a 480.
 * Detailní architekturní pojmy a příklady jsou pedagogické rozšíření, ne citace ŠVP.
 */
window.MER07_DATA = {
  "steps": [
    {
      "group": "I · MIKROPOČÍTAČ JAKO CELEK",
      "title": "Kde se vlastně skrývá počítač?",
      "paragraphs": [
        "Na počítač nemusíme koukat jen jako na notebook s obrazovkou. <strong>Malý počítač může být i uvnitř pračky, robota nebo ventilátoru.</strong> Nemusí mít klávesnici ani monitor. Stačí, že přijímá informace, řídí se programem a podle něj něco ovládá.",
        "Představ si větrák, který se sám zapne, když je v místnosti příliš teplo. <strong>Snímač</strong> zjistí teplotu. <strong>Řídicí část</strong> podle programu porovná údaj s mezí. <strong>Výstupní obvod</strong> zajistí zapnutí ventilátoru.",
        "Zatím nás nezajímá, jak to přesně funguje uvnitř. Důležité je vidět celou cestu: <strong>zjištění → rozhodnutí → akce</strong>. Zkus měnit naměřenou teplotu a sleduj výsledek."
      ],
      "question": "Teploměr poslal informaci, že je 31 °C. Která část zařízení podle programu rozhodne, zda zapnout ventilátor?",
      "answers": [
        "Snímač teploty",
        "Řídicí mikropočítač",
        "Samotný motor"
      ],
      "correct": 1,
      "why": "Snímač teplotu změří, motor ji neumí vyhodnotit. Rozhodnutí podle programu provede řídicí mikropočítač.",
      "deep": [
        "V mechatronickém systému rozlišujeme fyzický proces, snímání, výpočet a akční zásah. Mikropočítač může být samostatná deska nebo integrovaná součást většího zařízení.",
        "V jednoduché ukázce se ventilátor zapne při teplotě alespoň 28 °C. V praxi by se řešila také hystereze, ochrana motoru a bezpečnostní podmínky, které patří k dalším maturitním otázkám."
      ]
    },
    {
      "group": "I · MIKROPOČÍTAČ JAKO CELEK",
      "title": "Z čeho se mikropočítač skládá?",
      "paragraphs": [
        "Teď se podíváme dovnitř. Pro základní orientaci nám stačí <strong>tři hlavní části</strong>: procesor neboli CPU, paměť a vstupy/výstupy (I/O). Každá dělá něco jiného.",
        "<strong>CPU</strong> vykonává instrukce programu. <strong>Paměť</strong> uchovává program a pracovní data. <strong>I/O</strong> propojuje počítač se snímači, tlačítky, kontrolkami a dalšími zařízeními.",
        "Kdyby chyběla paměť s programem, CPU by nevěděla, co vykonávat. Kdyby chyběly vstupy, počítač by nezjistil teplotu. Kdyby chyběl výstup, nedokázal by ovládat ventilátor. Postupně si v pokusu zvýrazni všechny části."
      ],
      "question": "Která část uchovává instrukce programu, podle nichž CPU pracuje?",
      "answers": [
        "Paměť",
        "Výstupní svorka",
        "Snímač"
      ],
      "correct": 0,
      "why": "CPU instrukce vykonává, ale jejich uložené znění potřebuje číst z paměti.",
      "deep": [
        "Základní blokové schéma: CPU ↔ paměť a CPU ↔ vstupně-výstupní obvody. Propojení zajišťují sběrnice; k nim se dostaneme později.",
        "V konkrétním mikrořadiči jsou CPU, části pamětí a periferie často integrovány uvnitř jediného čipu. Blokové schéma přesto zůstává stejné z hlediska funkcí."
      ]
    },
    {
      "group": "I · MIKROPOČÍTAČ JAKO CELEK",
      "title": "Mikroprocesor, mikrořadič a mikropočítač: jaký je rozdíl?",
      "paragraphs": [
        "Tyto tři názvy znějí podobně, ale <strong>neoznačují přesně totéž</strong>. Mikroprocesor je především čip s procesorovým jádrem, který zpracovává instrukce. Ke své práci v systému potřebuje další části, například paměť nebo vstupy a výstupy.",
        "<strong>Mikrořadič</strong> (MCU) má na jednom čipu kromě CPU běžně také paměť a řadu periferií. Umí tak přímo obsluhovat tlačítka, snímače nebo komunikaci. Typickým příkladem je čip na desce Arduino.",
        "<strong>Mikropočítačový systém</strong> znamená funkční celek včetně potřebného napájení, propojení a případně desky s dalšími součástmi. Přepínej v pokusu tři možnosti a sleduj, co přibývá."
      ],
      "question": "Čip, který má CPU, programovou paměť, RAM a vstupně-výstupní periferie společně, je typicky:",
      "answers": [
        "Samotný logický hradlový obvod",
        "Mikrořadič",
        "Pouhá paměť RAM"
      ],
      "correct": 1,
      "why": "Taková integrace je typická pro mikrořadič, který na jednom čipu spojuje procesorové jádro s pamětí a periferiemi.",
      "deep": [
        "Mikroprocesor nemusí být vždy „jen ALU“; moderní CPU často obsahují i cache, řadiče a další obvody. Rozdíl mezi MPU a MCU se nejlépe chápe podle typické role a integrace periferií, ne jako absolutní hranice.",
        "Deska s mikrořadičem a dalšími součástmi není totéž co samotný čip. Při ústní odpovědi odliš schéma čipu, desku a hotové zařízení."
      ]
    },
    {
      "group": "II · JAK PRACUJE PROCESOR",
      "title": "Co se nachází uvnitř CPU?",
      "paragraphs": [
        "Procesor není jedna kouzelná součástka, která sama všechno umí. Zjednodušeně v něm najdeme <strong>aritmeticko-logickou jednotku ALU</strong>, <strong>řadič</strong> a <strong>registry</strong>.",
        "<strong>ALU</strong> umí provádět operace, například sčítání nebo porovnání. <strong>Řadič</strong> určuje, co se má v daném okamžiku udělat. <strong>Registry</strong> si uchovávají malé hodnoty, se kterými CPU právě pracuje. Registry už znáš z otázky 6.",
        "Zkus ukázkový výpočet 5 + 3. Hodnoty se připraví do registrů, řadič vybere operaci a ALU vytvoří výsledek <strong>8</strong>, který se může zase uložit do registru. Není nutné se zatím učit detailní elektrické zapojení CPU."
      ],
      "question": "Která část procesoru provádí například sčítání dvou čísel?",
      "answers": [
        "ALU",
        "Adresová sběrnice",
        "Napájecí zdroj"
      ],
      "correct": 0,
      "why": "ALU je aritmeticko-logická jednotka; právě ona vykonává aritmetické a logické operace.",
      "deep": [
        "V klasickém blokovém modelu procesoru má řadič na starosti dekódování instrukce a koordinaci přenosů. Registry mohou mít speciální i obecné použití.",
        "ALU nepracuje izolovaně: operandy je třeba dodat a výsledek někam uložit. Řadič, registry a ALU proto fungují jako spolupracující celek."
      ]
    },
    {
      "group": "II · JAK PRACUJE PROCESOR",
      "title": "Jak procesor vykoná jeden příkaz?",
      "paragraphs": [
        "Procesor nevymýšlí, co má dělat. <strong>Čte instrukce programu</strong>, které jsou uložené v paměti. Příklad: „přičti 3 k číslu 5“.",
        "Zjednodušeně se opakují tři činnosti: <strong>načíst instrukci</strong> z paměti, <strong>rozpoznat její význam</strong> (dekódovat ji) a <strong>vykonat</strong> požadovanou operaci. Říkáme tomu cyklus <em>fetch → decode → execute</em>.",
        "V pokusu stiskni postupně tři tlačítka. Sleduj, že výsledek 8 nevznikne už při načtení instrukce, ale až při jejím provedení. Skutečné procesory mohou mít složitější průběh, ale pro základní pochopení stačí tento model."
      ],
      "question": "Co musí CPU udělat nejdřív, než může vykonat instrukci uloženou v paměti?",
      "answers": [
        "Zapnout ventilátor",
        "Načíst instrukci",
        "Vymazat pracovní RAM"
      ],
      "correct": 1,
      "why": "Procesor nejdřív instrukci získá z paměti. Pak zjistí, co znamená, a vykoná ji.",
      "deep": [
        "Instrukce obsahuje operační kód a případně údaje o operandech. Není to totéž co celý program; program tvoří posloupnost instrukcí.",
        "Moderní procesory mohou instrukce přednačítat, zpracovávat po etapách nebo paralelně. Třífázový model je didaktické zjednodušení pro vysvětlení základní funkce."
      ]
    },
    {
      "group": "II · JAK PRACUJE PROCESOR",
      "title": "Jak CPU ví, který příkaz má vykonat dál?",
      "paragraphs": [
        "Program je složený z více instrukcí uložených na určitých adresách. CPU tedy potřebuje vědět, <strong>kde najde další instrukci</strong>. K tomu slouží speciální registr nazývaný <strong>programový čítač PC</strong>.",
        "Například na první adrese je „načti teplotu“, na druhé „porovnej ji s mezí“ a na třetí „nastav výstup“. PC ukazuje adresu další instrukce, kterou má procesor načíst. Při běžném postupném vykonávání se PC posouvá dál; při skoku může dostat jinou adresu.",
        "<strong>Pozor na název:</strong> programový čítač nepočítá výrobky ani impulsy ze snímače. Ukazuje na instrukci programu. V pokusu projdi jednotlivé instrukce a sleduj, co znamená hodnota PC."
      ],
      "question": "Co uchovává registr PC (program counter)?",
      "answers": [
        "Počet vyrobených kusů",
        "Adresu další instrukce k načtení",
        "Aktuální teplotu snímače"
      ],
      "correct": 1,
      "why": "PC obsahuje adresu následující instrukce, ne počet výrobků ani naměřenou teplotu.",
      "deep": [
        "Obvykle PC postupuje podle délky instrukcí. Při podmíněném skoku, volání funkce nebo přerušení se může měnit jinak než prostým přičtením jedničky.",
        "Instrukční registr může držet právě načtenou instrukci; zásobník slouží mimo jiné k ukládání návratových adres a dočasných údajů. Tyto pojmy zde stačí znát funkčně."
      ]
    },
    {
      "group": "III · PAMĚŤ A PROPOJENÍ",
      "title": "Kde je uložen program a kde pracovní data?",
      "paragraphs": [
        "Naše zařízení musí mít uložený program, aby vědělo, co dělat po zapnutí. Zároveň si za provozu pamatuje třeba <strong>právě změřenou teplotu</strong>. Tyto údaje nemusejí být uložené stejným způsobem.",
        "Program mikrořadiče bývá často v <strong>nevolatilní paměti Flash</strong>: zůstane uložen i bez napájení. Proměnné a průběžné výsledky bývají v <strong>RAM</strong>, jejíž běžný obsah se při vypnutí ztratí. A CPU má ještě mnohem menší rychlé registry.",
        "V pokusu si prohlédni obsah Flash, RAM a registru. Potom zařízení pomyslně vypni. Uvidíš, proč program zůstane, ale rozpracovaná hodnota v běžné RAM se ztratí."
      ],
      "question": "Kde je vhodné uchovat program mikrořadiče, aby zůstal uložený i po vypnutí napájení?",
      "answers": [
        "V běžné RAM",
        "Ve Flash paměti",
        "Pouze v registru ALU"
      ],
      "correct": 1,
      "why": "Nevolatilní Flash uchová obsah i bez napájení. Běžná RAM a pracovní registry jej bez speciálního zálohování neuchovají.",
      "deep": [
        "Ne všechny mikropočítače ukládají program stejným způsobem; zde jde o typický mikrořadič s Flash. Rozlišení ROM, EEPROM, Flash, SRAM a DRAM podrobně řeší otázka 08.",
        "Programová paměť, datová RAM a registry CPU mají odlišnou funkci. Při návrhu se zvažuje kapacita, rychlost, možnost zápisu a uchování dat."
      ]
    },
    {
      "group": "III · PAMĚŤ A PROPOJENÍ",
      "title": "Jak procesor najde a přečte správná data?",
      "paragraphs": [
        "V paměti může být mnoho hodnot. CPU proto nestačí říct „dej mi nějaká data“. Musí určit, <strong>ze kterého místa</strong> je chce přečíst. To místo má svou <strong>adresu</strong>.",
        "Přenos mezi CPU, pamětí a dalšími obvody zajišťují <strong>sběrnice</strong>. Zjednodušeně: adresová sběrnice určuje místo, datová přenáší hodnotu a řídicí signály říkají například „čti“ nebo „zapiš“.",
        "Zkus přečíst dvě paměťové adresy, třeba <code>0x20</code> a <code>0x21</code>. Na jedné je teplota <strong>24</strong>, na druhé mez <strong>28</strong>. Když CPU změní adresu, dostane jiná data."
      ],
      "question": "Když chce CPU číst hodnotu z určitého místa paměti, čím toto místo určí?",
      "answers": [
        "Adresou",
        "Otáčkami ventilátoru",
        "Frekvencí motoru"
      ],
      "correct": 0,
      "why": "Adresa vybírá konkrétní místo paměti. Samotná hodnota se přenáší datovou cestou.",
      "deep": [
        "Adresová sběrnice obvykle přenáší adresu, datová sběrnice data a řídicí signály řídí typ operace. Na skutečných čipech mohou být cesty časově multiplexované nebo integrované do složitějších protokolů.",
        "Hexadecimální zápis 0x20 označuje adresu, nikoli hodnotu 20 °C. Číselné soustavy byly tématem otázky 01."
      ]
    },
    {
      "group": "III · PAMĚŤ A PROPOJENÍ",
      "title": "Proč existují různé architektury počítačů?",
      "paragraphs": [
        "CPU potřebuje číst <strong>instrukce programu</strong> a také pracovat s <strong>daty</strong>. Jak má být paměť a propojení uspořádané? Na to existuje více architektur.",
        "U jednoduchého modelu <strong>von Neumannovy architektury</strong> sdílejí instrukce a data společnou paměťovou cestu. U <strong>harvardské architektury</strong> jsou cesty k programovým instrukcím a datům oddělené.",
        "Nejde o to, že jedna architektura je vždy lepší. Oddělené cesty mohou umožnit současný přenos instrukce a dat, ale konkrétní návrhy jsou složitější. Přepínej oba obrázky a sleduj, kudy procházejí instrukce a data."
      ],
      "question": "Co je typické pro jednoduchý model harvardské architektury?",
      "answers": [
        "Jedna společná cesta pro všechno",
        "Oddělené cesty k instrukcím a datům",
        "Úplná absence paměti"
      ],
      "correct": 1,
      "why": "Harvardský princip odděluje cesty pro program a data. Von Neumannův model je naopak sdílí.",
      "deep": [
        "U moderních procesorů mohou existovat kombinované nebo modifikované varianty, například oddělené cache pro instrukce a data nad sdílenou hlavní pamětí.",
        "ŠVP vyžaduje obecnou architekturu; konkrétní dvojici von Neumann/Harvard rozvádíme jako vhodné maturitní srovnání z pedagogické mapy."
      ]
    },
    {
      "group": "IV · ČAS A KOMUNIKACE",
      "title": "Proč mikropočítač potřebuje hodiny a RESET?",
      "paragraphs": [
        "Uvnitř mikropočítače musí mnoho částí spolupracovat ve správný okamžik. Pomáhá jim pravidelný <strong>hodinový signál CLK</strong>, který umožňuje synchronizovat jejich činnost.",
        "<strong>Frekvence</strong> říká, kolik hodinových period nastane za sekundu. To ale neznamená, že jeden takt vždy vykoná jednu celou instrukci. Některé instrukce nebo fáze mohou potřebovat více taktů, jiné procesory pracují jinak.",
        "<strong>RESET</strong> přivede systém do definovaného výchozího stavu, aby mohl začít běžet program. V ukázce krokováním sleduj několik hodinových hran a pak stiskni RESET. Srovnej takt s programovým čítačem z předchozího kroku."
      ],
      "question": "Platí vždy, že jedna hodinová perioda procesoru znamená jednu úplně vykonanou instrukci?",
      "answers": [
        "Ano, pro každý procesor",
        "Ne, záleží na architektuře a instrukci",
        "Ano, ale jen při RESET"
      ],
      "correct": 1,
      "why": "Hodinový takt synchronizuje činnost, ale počet taktů na jednu instrukci se mezi architekturami a operacemi liší.",
      "deep": [
        "Oscilátor může být interní nebo externí. Jeho signál může být dělen nebo násoben; další obvody z něj odvozují časové základny.",
        "Nerozlišuj pouze frekvenci oscilátoru, ale také hodinovou frekvenci CPU, strojový cyklus a vykonání instrukce. ŠVP tuto problematiku rozvíjí i v otázce 08."
      ]
    },
    {
      "group": "IV · ČAS A KOMUNIKACE",
      "title": "Jak se údaj ze snímače dostane do CPU?",
      "paragraphs": [
        "Procesor sám o sobě nepozná teplotu ani nezapne motor. Potřebuje <strong>vstupně-výstupní obvody</strong>, zkráceně <strong>I/O</strong>. Přes ně si vyměňuje elektrické signály s okolím.",
        "<strong>Digitální vstup</strong> může například zjišťovat, zda je spínač sepnutý (0 nebo 1). Analogový snímač dává plynule se měnící signál; pro jeho digitální zpracování je typicky potřeba <strong>A/D převodník</strong>. V této lekci použijeme jednoduchý digitální teplotní limit.",
        "Na výstupu CPU často nastavuje logickou 0 nebo 1. <strong>Motor se však obvykle nesmí připojit přímo k pinu mikrořadiče</strong>: používá se vhodný výkonový budič a samostatné napájení. V pokusu přepni signál ze snímače a sleduj cestu na výstup."
      ],
      "question": "Proč nelze běžný ventilátor jednoduše připojit přímo na logický výstup mikrořadiče?",
      "answers": [
        "Protože výstup obvykle nedodá potřebný výkon",
        "Protože CPU nemá žádné registry",
        "Protože ventilátor nepotřebuje napájení"
      ],
      "correct": 0,
      "why": "Výstupní pin MCU má omezený proud a napětí. Motor se proto ovládá přes vhodný výkonový stupeň.",
      "deep": [
        "I/O může zahrnovat GPIO, ADC, DAC, časovače, sériové rozhraní nebo další periferie. Skutečné senzory mohou komunikovat i digitálním protokolem.",
        "Před připojením výstupního členu se ověřuje elektrická kompatibilita, ochrana proti indukčnímu napětí, zemění a bezpečnost. Podrobné snímače a akční členy patří do otázek 18 až 20."
      ]
    },
    {
      "group": "IV · ČAS A KOMUNIKACE",
      "title": "Jak spolu komunikují dvě zařízení?",
      "paragraphs": [
        "Některé informace přenášíme po více vodičích současně. Často se ale používá <strong>sériový přenos</strong>, kde jdou jednotlivé bity za sebou. S posuvným registrem už jsme se setkali v otázce 6.",
        "Představ si, že chceme do druhého zařízení odeslat čtyři bity <code>1011</code>. Po každém kroku se po datovém vedení objeví další bit: nejprve 1, potom 0, potom 1 a nakonec 1.",
        "Takto získáme princip sériového přenosu. Skutečné rozhraní, například <strong>UART</strong>, navíc používá dohodnutou rychlost, formát a rámování přenosu. Stiskni několikrát tlačítko a sleduj, kolik bitů už odešlo."
      ],
      "question": "Při sériovém přenosu čtyř bitů 1011 po jediné datové lince se bity obvykle přenášejí:",
      "answers": [
        "Všechny čtyři najednou",
        "Postupně jeden za druhým",
        "Bez elektrického signálu"
      ],
      "correct": 1,
      "why": "Sériový přenos posílá bity postupně v čase; paralelní používá více cest najednou.",
      "deep": [
        "Konkrétní protokoly (UART, SPI, I²C) se liší způsobem taktování, počtem vodičů a rámováním. Je důležité nezaměňovat příklad čtyřbitové posloupnosti s úplným UART rámcem.",
        "U UART typicky existuje start bit, osm nebo jiný počet datových bitů, volitelná parita a stop bit či bity. Detaily patří do rozšíření."
      ]
    },
    {
      "group": "IV · ČAS A KOMUNIKACE",
      "title": "Jak CPU pozná, že se stalo něco důležitého?",
      "paragraphs": [
        "Řekněme, že CPU právě dělá něco jiného a snímač hlásí událost. Jedna možnost je vstup stále dokola <strong>kontrolovat</strong>. Tomu se říká <strong>polling</strong>.",
        "Jiná možnost je <strong>přerušení</strong> (interrupt). Periferie požádá procesor o pozornost a CPU po splnění příslušných podmínek dočasně přejde na obsluhu události. Potom se obvykle vrátí k rozpracované činnosti.",
        "V ukázce přepínej polling a přerušení. Nejde o to, že přerušení je vždy okamžité nebo lepší. Jde o rozdíl mezi <strong>opakovaným dotazováním</strong> a <strong>upozorněním na událost</strong>."
      ],
      "question": "Který způsob umožňuje periferii požádat CPU o obsluhu události, aniž by ji program musel jen opakovaně kontrolovat?",
      "answers": [
        "Přerušení",
        "Adresový registr",
        "Pouhá Flash paměť"
      ],
      "correct": 0,
      "why": "Přerušení upozorní CPU na událost. Polling vyžaduje, aby program stav pravidelně sám kontroloval.",
      "deep": [
        "Při přerušení CPU obvykle ukládá potřebný kontext, volá obslužnou rutinu (ISR) a následně pokračuje. Reakční doba závisí na maskování a prioritách přerušení a na aktuálním stavu procesoru.",
        "ŠVP se přerušení výslovně věnuje. Zde jde o funkční představu; detailní programování ISR je předmětem programování."
      ]
    },
    {
      "group": "V · MIKROPOČÍTAČ V PRAXI",
      "title": "Jak spolupracují všechny části v jednom zařízení?",
      "paragraphs": [
        "Už známe jednotlivé části. Nyní je spojíme do <strong>jednoho funkčního řetězce</strong>. Snímač naměří teplotu a přes I/O ji předá mikropočítači. CPU podle instrukcí uložených v paměti rozhodne, zda je potřeba větrat.",
        "Pak CPU přes výstupní periferii nastaví logický signál, který přes <strong>výkonový budič</strong> ovládá ventilátor. Průběžná hodnota teploty může být uložena do RAM nebo registru CPU. Tak spolupracují všechny naše bloky.",
        "Nastav v pokusu teplotu a stiskni <strong>Provést řídicí cyklus</strong>. Sleduj rozdíl mezi tím, co snímač naměřil, co program vyhodnotil a jaký výstup se nastavil. Změna snímače sama o sobě nemusí změnit výstup dřív, než ji program přečte."
      ],
      "question": "Co se musí stát mezi změnou údaje snímače a zapnutím ventilátoru?",
      "answers": [
        "CPU zpracuje informaci a nastaví výstup přes I/O",
        "Motor sám přepíše program",
        "Flash paměť změří teplotu"
      ],
      "correct": 0,
      "why": "CPU musí pomocí programu přečíst relevantní informaci a rozhodnout, jak nastavit výstupní signál.",
      "deep": [
        "V praxi je důležitý také interval vzorkování, reakční doba a elektrické oddělení výkonové části. Pokud řídicí program nevykoná nový cyklus, změna vstupu se nemusí projevit ve výstupu.",
        "Pro bezpečný reálný regulátor je nutné řešit poruchu snímače, zapnutí při resetu a správné omezení výkonového členu. Ukázka je didaktická, ne certifikovaný bezpečnostní systém."
      ]
    },
    {
      "group": "V · MIKROPOČÍTAČ V PRAXI",
      "title": "Jak vybrat vhodný mikropočítač pro konkrétní úlohu?",
      "paragraphs": [
        "Teď se postav do role konstruktéra. Máš vybrat řídicí systém. <strong>Nejvýkonnější procesor není vždy nejlepší volba.</strong> Rozhoduje, co zařízení opravdu potřebuje.",
        "Na jednoduché snímání teploty a zapnutí ventilátoru často stačí <strong>mikrořadič</strong> s několika vstupy a výstupy. Pokud ale zařízení zpracovává obraz z kamery, provozuje náročný software nebo potřebuje komplexní uživatelské prostředí, může být vhodný <strong>výkonnější jednodeskový počítač</strong>. V průmyslu může být správnou volbou <strong>PLC</strong>.",
        "Při výběru porovnávej požadované <strong>I/O, paměť, výpočetní výkon, spotřebu, dostupnost nástrojů, spolehlivost a prostředí provozu</strong>. Přepni v pokusu různé úlohy a zkus zdůvodnit volbu. Cílem je vybrat vhodné řešení, ne vyjmenovat značky."
      ],
      "question": "Pro jednoduchý bateriový teploměr s malým displejem a nízkou spotřebou bývá vhodná volba:",
      "answers": [
        "Úsporný mikrořadič",
        "Výkonný stolní procesor s velkým chladičem",
        "Pohonný stykač místo CPU"
      ],
      "correct": 0,
      "why": "Pro nenáročnou, energeticky úspornou úlohu je vhodný mikrořadič; výkonnější řešení nemusí přinést užitek.",
      "deep": [
        "Výběr procesoru, čipu a celé platformy je výslovnou součástí výstupů 4. ročníku. Je vhodné zdůvodnit také napájení, elektrické vlastnosti I/O a dostupnost vývojového prostředí.",
        "Mikrořadič, jednodeskový počítač a PLC nejsou nutně alternativy na stejné úrovni: PLC je průmyslový řídicí systém, který může uvnitř obsahovat mikroprocesor nebo mikrořadič. Volba závisí na konkrétních požadavcích."
      ]
    }
  ],
  "finalQuiz": [
    {
      "q": "Ve výrobní lince měří snímač polohu dílu. Kde se podle programu rozhodne, zda jej posunout dál?",
      "o": [
        "V řídicím procesoru",
        "V kabelu snímače",
        "V napájecí zásuvce"
      ],
      "a": 0,
      "why": "Program vykonává řídicí procesor; snímač dodává údaj."
    },
    {
      "q": "Které bloky musí obsahovat jednoduché funkční schéma mikropočítače?",
      "o": [
        "CPU, paměť a I/O",
        "Jen procesor a reproduktor",
        "Jen RAM a motor"
      ],
      "a": 0,
      "why": "Základní funkční bloky jsou CPU, paměť a vstupy/výstupy."
    },
    {
      "q": "Na čipu jsou CPU, RAM, Flash a komunikační periferie. Co je to typicky za obvod?",
      "o": [
        "Samotná ALU",
        "Mikrořadič",
        "Mechanický spínač"
      ],
      "a": 1,
      "why": "Integrovaná CPU, paměti a periferie jsou charakteristické pro MCU."
    },
    {
      "q": "Procesor potřebuje porovnat 12 a 9. Který vnitřní blok bude provádět logicko-aritmetickou operaci?",
      "o": [
        "ALU",
        "Zdroj napájení",
        "Vnější ventilátor"
      ],
      "a": 0,
      "why": "ALU provádí aritmetické a logické operace."
    },
    {
      "q": "CPU právě načetla instrukci z paměti. Co obvykle následuje před jejím vykonáním?",
      "o": [
        "Dekódování",
        "Vypnutí napájení",
        "Vymazání programu"
      ],
      "a": 0,
      "why": "Zjednodušený cyklus je načíst → dekódovat → vykonat."
    },
    {
      "q": "V programu nastane podmíněný skok. Co se může změnit, aby CPU pokračovala na jiné instrukci?",
      "o": [
        "Obsah programového čítače PC",
        "Barva desky",
        "Napájecí konektor"
      ],
      "a": 0,
      "why": "Skok mění adresu následující instrukce v PC."
    },
    {
      "q": "Zařízení po restartu znovu spustí stejný program, ale ztratilo pracovní proměnné. Která kombinace pamětí to dobře vysvětluje?",
      "o": [
        "Program ve Flash, proměnné v RAM",
        "Program jen v RAM, proměnné ve Flash",
        "Vše jen v ALU"
      ],
      "a": 0,
      "why": "Flash je nevolatilní, běžná RAM je volatilní."
    },
    {
      "q": "CPU vybrala adresu paměti 0x40 a přečetla číslo 17. Co se přenášelo datovou cestou?",
      "o": [
        "Hodnota 17",
        "Adresa jako teplota",
        "Samotný ventilátor"
      ],
      "a": 0,
      "why": "Adresa vybírá místo; datová sběrnice přenáší čtenou hodnotu."
    },
    {
      "q": "Konstrukce umožňuje oddělené přístupy do paměti instrukcí a dat. O jaký princip jde?",
      "o": [
        "Harvardská architektura",
        "Čistě von Neumannův sdílený model",
        "Bezprocesorový obvod"
      ],
      "a": 0,
      "why": "Harvardský princip odděluje cesty pro instrukce a data."
    },
    {
      "q": "Procesor má hodinovou frekvenci 8 MHz. Lze z toho bez dalších údajů určit přesný počet vykonaných instrukcí za sekundu?",
      "o": [
        "Ne",
        "Ano, vždy 8 milionů",
        "Ano, přesně osm"
      ],
      "a": 0,
      "why": "Počet taktů na instrukci a způsob vykonávání závisí na architektuře."
    },
    {
      "q": "Mikrořadič má rozsvítit silnější lampu. Která součást obvykle zprostředkuje výkon mezi logickým pinem a zátěží?",
      "o": [
        "Vhodný spínací/výkonový stupeň",
        "Programový čítač",
        "ASCII tabulka"
      ],
      "a": 0,
      "why": "Výstupní pin obvykle nemůže dodávat výkon zátěže; používá se budič."
    },
    {
      "q": "Po jednom datovém vodiči potřebujeme poslat osm bitů. Jaký způsob přenosu je k tomu určený?",
      "o": [
        "Sériový",
        "Paralelní po osmi samostatných vodičích",
        "Mechanické počítadlo"
      ],
      "a": 0,
      "why": "Sériový přenos posílá bity postupně jedním datovým vedením."
    },
    {
      "q": "Snímač může CPU upozornit na událost požadavkem na obsluhu. Jak tento mechanismus nazýváme?",
      "o": [
        "Přerušení",
        "Násobení v ALU",
        "Mazání Flash"
      ],
      "a": 0,
      "why": "Přerušení slouží k obsluze události bez nutnosti výhradně opakovaného dotazování."
    },
    {
      "q": "Snímač ukázal novou teplotu, ale program ji ještě nepřečetl. Může výstup zůstat nastavený podle předchozí hodnoty?",
      "o": [
        "Ano",
        "Ne, v každém zařízení se musí okamžitě změnit",
        "Ne, paměť se vždy vymaže"
      ],
      "a": 0,
      "why": "Výstup se řídí aktuálně zpracovanými údaji a programem; ne nutně okamžitým stavem snímače."
    },
    {
      "q": "Pro malý bateriový měřič s několika senzory je rozhodující nízká spotřeba a jednoduché I/O. Co je rozumný začátek výběru?",
      "o": [
        "Úsporný MCU s potřebnými periferiemi",
        "Nejvýkonnější procesor bez ohledu na spotřebu",
        "Zvolit jen podle barvy desky"
      ],
      "a": 0,
      "why": "Platforma se vybírá podle požadavků úlohy, ne maximálního výkonu."
    }
  ]
};
