# A társadalomkutatás alapjai – Gyakorlatorientált Oktatási Anyag és Képzési Útvonal

> **Alapmű:** Earl Babbie – *The Basics of Social Research* (4. kiadás, Thomson Wadsworth, 2008)  
> **Cél:** A társadalomtudományi kutatás teljes életciklusának elsajátítása az ötlettől és elméleti megalapozástól a mérésen, mintavételen és adatgyűjtésen át egészen a kvalitatív/kvantitatív elemzésig és a publikálásig – közvetlenül alkalmazható gyakorlati eszközökkel.
>
> **A teljes oktatási csomag moduljai (önálló tanuláshoz és oktatáshoz):**
> 1. **Alaptananyag és részenkénti oktatási útvonalak** *(ez a dokumentum)*
> 2. **Záróprojekt (Capstone) Munkafüzet és Teljes Mintamegoldás:** [capstone_projekt_munkafuzet.md](file:///Users/gabordanielnagy/.gemini/antigravity/brain/b4955245-a634-4b52-a6b0-eba35bf085a3/capstone_projekt_munkafuzet.md)
> 3. **Részenkénti Önellenőrző Kvízek, Esettanulmányok és Megoldókulcsok:** [onellenorzo_kvizek_es_esettanulmanyok.md](file:///Users/gabordanielnagy/.gemini/antigravity/brain/b4955245-a634-4b52-a6b0-eba35bf085a3/onellenorzo_kvizek_es_esettanulmanyok.md)
> 4. **Oktatói Kézikönyv (14 hetes tematika, 90 perces óratervek és értékelési rubrikák):** [oktatoi_tematika_es_oratervek.md](file:///Users/gabordanielnagy/.gemini/antigravity/brain/b4955245-a634-4b52-a6b0-eba35bf085a3/oktatoi_tematika_es_oratervek.md)

---

## Kurzus-áttekintés és Teljes Oktatási Útvonal

Ez a tananyag a könyv négy fő pillérére épül, és egy **végigfutó gyakorlati mesterprojekten (Capstone)** keresztül kíséri végig a tanulót. A négy rész egymásra épül: minden rész végén egy kézzelfogható kutatási dokumentum készül el, amely a következő rész bemenete lesz.

```mermaid
flowchart LR
    P1["I. Rész: Alapok, Elmélet, Etika (1–3. fej.)"] --> M1(["Kimenet 1: Kutatási kérdés + Elméleti keret + Etikai terv"])
    M1 --> P2["II. Rész: Kutatás strukturálása (4–7. fej.)"]
    P2 --> M2(["Kimenet 2: Kutatási terv + Mérőeszköz + Mintavételi terv"])
    M2 --> P3["III. Rész: Megfigyelési módok (8–12. fej.)"]
    P3 --> M3(["Kimenet 3: Adatgyűjtési protokoll + Pilot adatok"])
    M3 --> P4["IV. Rész: Elemzés és Kommunikáció (13–15. fej.)"]
    P4 --> M4(["Kimenet 4: Elemzett adatok + Kutatási jelentés"])
```

### A kurzuson átívelő gyakorlati projekt (Válassz egyet már most!)
Mielőtt elkezded az I. részt, válassz egy saját kutatási témát, amelyen minden fejezet végén dolgozni fogsz:
- **A) Oktatás / Munka világa:** *Hogyan hat a távmunka a munkavállalók munkahelyi elköteleződésére és kiégésére?*
- **B) Digitális társadalom:** *Milyen összefüggés van a közösségi média használata és a közéleti bizalom között?*
- **C) Helyi közösség / Szolgáltatás:** *Mennyire hatékony egy egyetemi vagy vállalati mentorprogram a lemorzsolódás csökkentésében?*

---

# I. RÉSZ: BEVEZETÉS A TÁRSADALOMTUDOMÁNYI KUTATÁSBA (1–3. fejezet)

## I. Rész – Oktatási Útvonal

```mermaid
flowchart TD
    S0["Start: Hétköznapi megismerés kritikája"] --> L1["1. Modul: Tudományos gondolkodás és változók nyelve (1. fej.)"]
    L1 --> G1["Gyakorlat 1: Megismerési hibák javítása + Változók meghatározása"]
    G1 --> L2["2. Modul: Paradigmák, elméletek, hipotézisalkotás (2. fej.)"]
    L2 --> G2["Gyakorlat 2: 3 paradigma ütköztetése + Hipotézis megfogalmazása"]
    G2 --> L3["3. Modul: Kutatásetika és kutatáspolitika (3. fej.)"]
    L3 --> G3["Gyakorlat 3: Etikai kockázatelemzés és tájékozott beleegyezés"]
    G3 --> KAPU1{"I. Rész Kapu: Kész a téma, hipotézis és etikai terv?"}
    KAPU1 -- "Igen" --> NEXT2["Tovább a II. Részhez"]
    KAPU1 -- "Nem" --> L2
```

| Lépés | Tanegység | Ajánlott idő | Tanulási cél (Mit fogsz tudni?) | Gyakorlati kimenet |
| :--- | :--- | :--- | :--- | :--- |
| **1.1** | Emberi megismerés és tudomány | 2–3 óra | Megkülönböztetni a hétköznapi és tudományos megismerést; változók nyelvére fordítani jelenségeket. | Változó–attribútum térkép a választott témádhoz |
| **1.2** | Paradigmák és elméletépítés | 3–4 óra | Legalább 3 paradigmából megvizsgálni ugyanazt a problémát; cáfolható hipotéziseket írni. | 3 nézőpontú elemzés + 2 tesztelhető hipotézis |
| **1.3** | Kutatásetika és politika | 2–3 óra | Felismerni a rejtett etikai csapdákat (anonimitás vs. bizalmasság, károkozás, megrendelői torzítás). | Kitöltött Etikai Ellenőrzőlista + beleegyezési szövegvázlat |

---

## 1. fejezet: Emberi megismerés és tudomány

### 1.1. Honnan tudjuk, mi a valóság?
Babbie kiindulópontja: a kutatásmódszertan nem arról szól, *mit* tudunk, hanem arról, **hogyan** tudjuk meg. Két alapvető megismerési forrásunk van:
1. **Megállapodáson alapuló valóság (*agreement reality*):** Amit másoktól (társadalomtól, kultúrától) elfogadunk – például hogy a Föld gömbölyű, vagy hogy a férgek fogyasztása undorító. Két fő csatornája:
   - **Hagyomány (*tradition*):** Örökölt tudás. *Előnye:* nem kell mindent elölről felfedezni („óriások vállán állunk”). *Veszélye:* megakadályozza, hogy megkérdőjelezzük a téves közhelyeket.
   - **Tekintély (*authority*):** Szakértők szava. *Előnye:* speciális szakértelemre támaszkodhatunk. *Veszélye:* a szakértők is tévedhetnek saját szakterületükön, és különösen veszélyes, ha **szakterületükön kívül** nyilatkoznak (pl. sportolók táplálkozástudományi reklámokban).
2. **Tapasztalati valóság (*experiential reality*):** Közvetlen személyes megfigyelés. A tudomány mindkettőhöz szigorú mércét állít: egy állításnak egyszerre kell **logikailag** (értelmes, ellentmondásmentes) és **empirikusan** (megfigyeléssel alátámasztott) megállnia a helyét.

> [!IMPORTANT]
> **Alapfogalmak:** Az **episztémológia** a megismerés tudománya, a **módszertan (*methodology*)** pedig ennek alága: a „kiderítés tudománya” (*science of finding out*).

### 1.2. A hétköznapi megismerés 4 tipikus hibája és a tudományos védekezés

| Hétköznapi hiba | Hétköznapi példa | Tudományos ellenszer |
| :--- | :--- | :--- |
| **1. Pontatlan megfigyelés** | Nem emlékszünk pontosan, mit viselt az oktató az első órán. | Tudatos, megtervezett megfigyelés és mérőeszközök (kérdőív, jegyzőkönyv, kamera) használata. |
| **2. Túláltalánosítás (*overgeneralization*)** | Egy újságíró 2 tüntetővel beszél, és mind a 3000-re kiterjeszti a véleményüket. | Elegendően nagy, reprezentatív minta és **replikáció** (a vizsgálat megismétlése azonos vagy módosított feltételekkel). |
| **3. Szelektív megfigyelés** | Előítéletek megerősítése: csak azokat az eseteket jegyezzük meg, amelyek igazolják a szabályunkat (pl. „csata után mindig esik”). | Előre rögzített megfigyelési terv és a **deviáns (kivételes) esetek** tudatos felkutatása. |
| **4. Logikátlan érvelés** | „A kivétel erősíti a szabályt” (logikai képtelenség); **szerencsejátékos tévedése** (balszerencse-sorozat után „biztosan jön a nyerő lap”). | Explicit logikai rendszerek alkalmazása és a tudományos közösség (kollegiális bírálat / *peer review*) kontrollja. |

### 1.3. Három valóságfelfogás
- **Premodern szemlélet:** Úgy látjuk a dolgokat, ahogy „valójában” vannak (aki mást lát, téved).
- **Modern szemlélet:** Létezik objektív dolog (pl. pitypang), de az értékelése („szép virág” vs. „bosszantó gyom”) szubjektív nézőpont kérdése.
- **Posztmodern szemlélet:** Nincs a nézőpontoktól független „objektív valóság” – csak a különböző perspektívákból származó képek léteznek (ahogy egy könyv másnak látszik elölről, oldalról és felülről, vagy egy házastársi vita a feleség és a férj szemével). A kutató emberként nem léphet ki saját nézőpontjából, de a tudományos módszerekkel és **interszubjektivitással** kezelhető ez a dilemma.

### 1.4. A társadalomtudomány alappillérei
A tudomány két pillére a **logika** és a **megfigyelés**, amely három fő területen valósul meg: **Elmélet** (logika) + **Adatgyűjtés** (megfigyelés) + **Adatelemzés** (mintázatok összevetése a logikai elvárásokkal).

1. **Elmélet, nem filozófia vagy hit:** A társadalomtudomány azt vizsgálja, **mi van és miért**, nem pedig azt, *minek kellene lennie*. Értékvitákat (pl. kapitalizmus vs. szocializmus) csak akkor tud eldönteni, ha előre megegyezünk a mérhető siker-kritériumokban.
2. **Társadalmi szabályszerűségek (*social regularities*):** A társadalmi mintázatok **valószínűségi (*probabilistic*)** jellegűek – a kivételek nem cáfolják a szabályszerűséget (pl. ha egy adott nő többet keres egy adott férfinál, az nem cáfolja a statisztikai bérkülönbséget).
3. **Aggregátumok, nem egyének:** A kutató nem egyetlen ember egyedi döntését magyarázza, hanem tömeges mintázatokat. *Klasszikus példa a könyvből:* Bár senki nem szabályozza, ki mikor vállal gyereket, az USA születési rátája (1000 lakosra jutó élveszületés) évről évre rendkívül stabil (1980–2003 között 13,9 és 16,7 között mozgott) – ezért tudnak a pelenkagyártók megbízhatóan tervezni.
4. **A változók nyelve (*variable language*):** A társadalomtudós a jelenségeket **változók** és **attribútumok** rendszereként írja le (az emberek ezek „hordozói”):
   - **Attribútum (érték):** Egy személy vagy dolog tulajdonsága (pl. *nő*, *felsőfokú végzettségű*, *előítéletes*).
   - **Változó:** Attribútumok logikai csoportja (pl. *nem*, *iskolai végzettség*, *előítéletesség*).
   - **Független változó (*independent variable*):** A feltételezett **ok** (pl. iskolai végzettség).
   - **Függő változó (*dependent variable*):** A feltételezett **okozat/hatás** (pl. előítéletesség – a 2004-es GSS adatok szerint az érettségi nélküliek 72%-a, míg a posztgraduális végzettségűek 30%-a ítélte el a homoszexualitást). *Fontos:* egy változó az egyik elemzésben függő, a másikban független lehet!

### 1.5. A társadalomkutatás 4 dialektikája (egymást kiegészítő pólusok)
- **Idiografikus vs. nomotetikus magyarázat:** Az *idiografikus* egyetlen esetet magyaráz ki teljesen minden egyedi okával együtt (pl. miért buktál meg ma a vizsgán: elaludtál + dugó + betegség). A *nomotetikus* kevés kulcstényezővel sok eset általános, részleges, valószínűségi magyarázatát adja (pl. aki csoportban tanul, általában jobb jegyet kap).
- **Induktív vs. deduktív gondolkodás:** Az *indukció* konkrét megfigyelésekből halad általános mintázat/elmélet felé („milyen mintázat van?”). A *dedukció* általános elméletből vezet le konkrét, tesztelhető hipotéziseket („igazolódik-e a várakozás?”). A kettő független az idiografikus/nomotetikus tengelytől (4 kombináció létezik).
- **Kvantitatív vs. kvalitatív adatok:** Minden megfigyelés alapvetően kvalitatív; a számszerűsítés (*kvantifikálás*) megkönnyíti az összegzést és statisztikai elemzést, de részletgazdagságot veszít („koránál érettebb” vs. pontszám). A legjobb kutató mindkettőt ismeri és kombinálja.
- **Elméleti (tiszta) vs. alkalmazott kutatás:** A *tiszta kutatás* a megértésért zajlik, az *alkalmazott kutatás* társadalmi változást céloz – például Ross Koppel (2005) kutatása, amely kimutatta, hogy a kórházi elektronikus gyógyszerrendelő rendszerek (CPOE) nem csökkentették az elvárt mértékben a gyógyszerelési hibákat, vagy Crystal Eastman (1910) munkabaleset-kutatása, amely a munkahelyi balesetbiztosítás bevezetéséhez vezetett.

> [!TIP]
> **Gyakorlati műhely – 1. fejezet:**
> 1. Írd fel a választott mesterprojektedhez a fő **független** és **függő** változódat, és sorolj fel mindkettőhöz legalább 3–4 konkrét **attribútumot**!
> 2. Keress egy friss hírcikket vagy közösségi médiás vitát, és azonosítsd benne, elkövetett-e a szerző túláltalánosítást, szelektív megfigyelést vagy tekintélyre való hibás hivatkozást!

---

## 2. fejezet: Paradigmák, elmélet és kutatás

### 2.1. Miért van szükség elméletre?
A puszta mintázatok megfigyelése félrevezető lehet (ahogy egy kifőzde vagy mozi választási popcorn-szavazása egy ideig működik, majd megjósolhatatlanul csődöt mond: *„mintázatok véletlenül is történnek”*). Az **elmélet** három funkciót lát el:
1. Megvéd attól, hogy véletlen egybeeséseknek (*flukes*) dőljünk be.
2. Értelmezi a megfigyelt mintázatokat, így cselekvési lehetőségeket nyit meg (ha tudjuk, *miért* magasabb a fiatalkori bűnözés, célzott délutáni programot indíthatunk).
3. Irányítja a kutatást – mint egy zseblámpa, megmutatja, hol érdemes keresni az elveszett kulcsot.

### 2.2. Paradigmák: a megismerés „szemüvegei”
A **paradigma** egy alapvető megfigyelési és értelmezési keretrendszer. **A paradigmák nem „igazak” vagy „hamisak”, hanem egy adott helyzetben többé vagy kevésbé hasznosak** (olyanok, mint a különböző irányból világító zseblámpák egy sötét szobában). A természettudományokkal ellentétben (Thomas Kuhn: paradigma-váltások) a társadalomtudományokban a régi paradigmák ritkán tűnnek el – egymás mellett élnek.

Keresztmetszeti tengely: **Makroelmélet** (egész társadalmak, intézmények, osztályharc) vs. **Mikroelmélet** (egyének és kiscsoportok interakciói).

| Paradigma | Kulcsgondolkodók | Alapfeltevés / Fókusz | Gyakorlati alkalmazási kérdés (pl. egy egészségügyi szervezetnél) |
| :--- | :--- | :--- | :--- |
| **Korai pozitivizmus** | Auguste Comte | A társadalom a természettudományokhoz hasonlóan objektíven, logikusan és megfigyeléssel vizsgálható (teológiai -> metafizikai -> pozitív korszak). | Milyen mérhető szabályok és statisztikai összefüggések írják le a gyógyulási arányokat? |
| **Konfliktusparadigma** | Karl Marx, Georg Simmel, M. Chossudovsky | A társadalom alapja az érdekek ütközése, a hatalomért és dominanciáért folyó küzdelem (makro: osztályok; mikro: szoros csoportok). | Kiknek a gazdasági/hatalmi érdekeit szolgálja a kórház? Hogyan ütköznek a betegek, orvosok és biztosítók érdekei? |
| **Szimbolikus interakcionizmus** | G. H. Mead, C. H. Cooley, G. Simmel | A társadalmi valóság nyelv és szimbólumok révén, interakciókban születik (*elsőleges csoport*, *tükör-én*, *másik szerepének átvétele*, *általánosított másik*). | Hogyan kommunikál orvos és beteg? Hogyan alakul ki a bizalom vagy a „betegszerep” a rendelés során? |
| **Etnometodológia** | Harold Garfinkel | Az emberek folyamatosan hozzák létre és értelmezik a szabályokat („a nép módszertana”). Módszere gyakran a kimondatlan normák megszegése (pl. liftben háttal állni). | Milyen kimondatlan elvárások szabályozzák a várótermi viselkedést? Mi történik, ha valaki megsérti ezeket? |
| **Strukturális funkcionalizmus** | Émile Durkheim, Talcott Parsons | A társadalom egy organizmus/rendszer, ahol minden rész funkciót lát el az egész fennmaradásáért (még a bűnözés is: munkát ad a rendőrségnek és megerősíti a normákat). *Figyelem:* a funkció leírása nem igazolás! | Milyen szerepet tölt be az egyes kórházi osztályok és adminisztrátorok munkája a rendszer működésében? |
| **Feminista paradigmák** | R. Linton kritikája, J. Lever, M. Belenky, G. Gard | Rámutat a nők elnyomására, a kettős szabványokra (ökofeminizmus), és arra, hogy a „semleges” társadalomtudomány gyakran fehér középosztálybeli férfiak nézőpontját tükrözte (*konstruált tudás*). | Egyenlő arányban vannak-e nők a kórház vezetésében? Eltérően kezelik-e a női és férfi betegek panaszait? |
| **Kritikai fajelmélet (CRT)** | W. E. B. DuBois (*kettős tudat*), Derrick Bell | Faji tudatosságra és igazságosságra épül. Kulcsfogalma az **érdek-konvergencia (*interest convergence*)**: a többség csak akkor támogatja a kisebbség érdekeit, ha az a saját érdekeit is szolgálja. | Hogyan jelennek meg rendszerszintű etnikai egyenlőtlenségek az ellátáshoz való hozzáférésben? |

### 2.3. Racionalitás és objektivitás újragondolása
- Az emberek nem mindig racionálisak, de a **nem racionális viselkedés is vizsgálható racionálisan** – ld. **Asch konformitás-kísérlete** (vonalhossz-összehasonlítás: a résztvevők egyharmada a csoportnyomás hatására a nyilvánvalóan rossz választ adta).
- **Szubjektivitás vs. objektivitás:** Minden egyéni tapasztalat szubjektív. **Muzafer Sherif (1935)** autokinetikus kísérlete (sötét szobában mozdulatlan fénypont mozgásának becslése) megmutatta, hogy a csoportok közösen „társadalmilag konstruált valóságot” hoznak létre. A tudományban az objektivitást az **interszubjektivitás** biztosítja: különböző szubjektív hátterű kutatók azonos módszerekkel ugyanarra a következtetésre jutnak.

### 2.4. A tudomány hagyományos (deduktív) modellje és a hipotézisalkotás
A hagyományos modell három lépése:
1. **Elmélet:** Általános magyarázat ($X = f(Y)$), amelyből tesztelhető **hipotézist** vezetünk le.
2. **Operacionalizálás:** A változók pontos mérési műveleteinek meghatározása (**operatív definíció**, $x = f(y)$ – a kutatóknak precízen rögzíteniük kell, mit értenek egy-egy fogalmon, különben a vizsgálatok nem összehasonlíthatók).
3. **Megfigyelés (hipotézistesztelés):** Empirikus adatok gyűjtése annak ellenőrzésére, hogy $x \stackrel{?}{=} f(y)$.

> [!WARNING]
> **A hipotézis aranyszabálya – Cáfolhatóság (*disconfirmability*):** Ha egy hipotézis elvileg sem cáfolható (pl. „a fiatalkorú bűnözők több bűncselekményt követnek el, mint a nem bűnözők”), akkor tudományosan tartalmatlan.

**Gyakorlati szabályok jó hipotézis megfogalmazásához (Riley E. Dunlap):**
- Mindig két (vagy több) konkrét változó közötti **irányt** jelölj ki, ne csak annyit mondj, hogy „összefüggnek”.
- Ha mindkét változó fokozatos (alacsonytól magasig terjed, pl. életkor és támogatottság), használj *pozitív* vagy *negatív* kapcsolatot: *„Az életkor negatív kapcsolatban áll a női egyenjogúság támogatásával.”*
- Ha nominális a változó (pl. nem), **tilos** azt írni, hogy „a nem pozitívan kapcsolódik...” vagy „a nők pozitívan kapcsolódnak...” (a *nő* csak attribútum, nem változó!). Helyesen: *„A nők nagyobb valószínűséggel támogatják a női egyenjogúságot, mint a férfiak.”*
- Mindig jelen van a háttérben a **nullhipotézis** ($H_0$): nincs statisztikailag szignifikáns kapcsolat a két változó között. A cél ennek statisztikai elvetése.

### 2.5. Deduktív és induktív elméletépítés a gyakorlatban
A gyakorlatban a tudomány a dedukció és indukció állandó váltakozása (**Walter Wallace: a tudomány kereke**):

- **Deduktív elméletépítés 5 lépése:** (1) Téma pontosítása -> (2) Érvényességi kör kijelölése -> (3) Fő fogalmak/változók azonosítása -> (4) Meglévő ismeretek/tézisek összegyűjtése (szakirodalom + önvizsgálat) -> (5) Logikai levezetés.
  - *Példa:* **Guillermina Jasso** elosztási igazságosság elmélete (az összehasonlítás axiómájából – tényleges vs. összehasonlított javak – meglepő, tesztelhető előrejelzéseket vezet le, pl. miért lopnak gyakrabban saját csoporton belülről).
- **Induktív elméletépítés (Megalapozott elmélet / *Grounded Theory*):** Megfigyelésből indul, mintázatot talál, majd elméleti magyarázatot alkot hozzá.
  - *Példa 1:* **Glock–Ringer–Babbie „Comfort Hypothesis”** (a vallásosság vizsgálatában utólag, az adatokból vették észre, hogy az idősebb, alacsonyabb státuszú, egyedülálló nők aktívabbak az egyházban -> közös nevező: társadalmi depriváció / vigaszkeresés).
  - *Példa 2:* **David Takeuchi (1974)** marihuána-kutatása Hawaii egyetemisták körében: a közhiedelemmel ellentétben nem a rossz tanulók szívtak többet, hanem a nők, az ázsiai származásúak és az otthon lakók szívtak kevesebbet -> ebből született meg utólag a **„társadalmi korlátok” elmélete**.

> [!TIP]
> **Gyakorlati műhely – 2. fejezet:**
> 1. Válaszd a mesterprojekted témáját, és írj hozzá 1-1 kutatási kérdést a **konfliktusparadigma**, a **szimbolikus interakcionizmus** és a **strukturális funkcionalizmus** szemüvegén keresztül!
> 2. Fogalmazz meg 2 **cáfolható, egyértelmű irányú hipotézist** és a hozzájuk tartozó **nullhipotézist** a Dunlap-szabályok szerint!

---

## 3. fejezet: A társadalomkutatás etikája és politikája

Minden kutatást négy korlát szorít keretek közé: **tudományos, adminisztratív, etikai és politikai**. Az etikai csapdák gyakran nem nyilvánvalóak a kutató számára (ahogy Babbie maga is majdnem kötelezővé tette egy ügyvédi vizsgán a kérdőív kitöltését, amíg egy kollégája rá nem szólt).

### 3.1. Az 5 kötelező etikai alapelv
1. **Önkéntes részvétel (*voluntary participation*):** Senkit nem szabad részvételre kényszeríteni – még burkoltan sem (pl. egyetemi oktató saját hallgatóinak kiosztott kérdőívenél biztosítani kell, hogy a kimaradás nem befolyásolja a jegyet). *Tudományos feszültség:* az önkéntesség veszélyeztetheti az általánosíthatóságot (csak a lelkesek válaszolnak).
2. **Károkozás tilalma (*no harm*):** Nemcsak fizikai, hanem **pszichológiai, érzelmi, munkahelyi vagy hírnévbeli** kárt sem szabad okozni! Kárt okozhat akár a publikáció is, ha a válaszadó magára ismer egy előnytelen kategóriában (pl. a lelkész esete, aki beleolvasott a gyülekezet kérdőíveibe, majd prédikációban elítélte őket).
3. **Tájékozott beleegyezés (*informed consent*):** Az önkéntesség és a károkozás tilalmának formalizálása – a résztvevő csak a lehetséges kockázatok teljes ismeretében, szabadon dönthet a részvételről. (*A nürnbergi per központi tanulsága:* a náci orvosi kísérletek legalapvetőbb etikai bűne a beleegyezés nélküli kockázatnak való kitétel volt.)
4. **Anonimitás vs. Bizalmasság (SOHA ne keverd össze a kettőt!):**
   - **Anonimitás (*anonymity*):** Sem az olvasók, **sem maga a kutató** nem tudja összekapcsolni a választ a válaszadó személyével (pl. jelöletlen postai/online kérdőív). Személyes interjúnál **nem létezik anonimitás**!
   - **Bizalmasság (*confidentiality*):** A kutató tudja, ki mit válaszolt, de ígéretet tesz arra, hogy ezt nem hozza nyilvánosságra. *Jogi kockázat:* a bíróságok nem tekintik a kutatói adatokat ügyvédi/papi titoknak (**Exxon Valdez** olajkatasztrófa beidézett kérdőívei; **Rik Scarce** 159 nap börtönt vállalt forrásai védelmében). *Gyakorlati védelem:* azonosítók azonnali megsemmisítése, sorszámozott kódrendszer, és figyelem a **közvetett beazonosíthatóságra** (Picou-eset: nem + kor + cég kombinációja lebuktathat valakit).
5. **Megtévesztés (*deception*) és Utólagos tájékoztatás (*debriefing*):** Ha a kutatói kilét vagy a valódi cél eltitkolása tudományosan elkerülhetetlen (pl. Asch-kísérlet), nagyon erős indoklás szükséges, és a kutatás után kötelező a kíméletes **debriefing** (a valódi cél feltárása és az esetleges rossz érzések oldása).

### 3.2. Elemzés, publikálás, IRB és klasszikus etikai viták
- **Szakmai őszinteség:** Kötelező közzétenni a módszertani hibákat, korlátokat és a **negatív eredményeket** is (annak bizonyítása, hogy két változó *nem* függ össze, éppoly értékes). Tilos utólag kitalált hipotézisekkel „szépíteni” a véletlen felfedezéseket. A **hanyagság és trehányság** is etikai vétség, mert pazarolja az erőforrásokat és a résztvevők idejét.
- **Intézményi Etikai Bizottságok (IRB):** A kutatási tervek független előzetes ellenőrzése három bioetikai elv alapján: **autonómia, jótékonyság (*beneficence*), igazságosság (*justice*)**. Szakmai kódexek: AAPOR, ASA, APA, AoIR.
- **Két kötelező etikai esettanulmány:**
  - **Laud Humphreys – *Tearoom Trade* (1970):** Nyilvános parki mosdókban zajló homoszexuális találkozókat figyelt meg „figyelő” (*watchqueen*) szerepben, felírta a résztvevők rendszámát, rendőrségen kinyomozta a címüket, majd álruhában, egészségügyi felmérés ürügyén kikérdezte őket otthonukban. *(Fő vitapontok: magánszféra megsértése, kettős megtévesztés, kockázat.)*
  - **Stanley Milgram – Engedelmességi kísérlet (1963):** A résztvevők azt hitték, halálos erejű áramütéseket adnak egy másik embernek (beépített színésznek) a kísérletvezető utasítására (40-ből 26-an végigvitték!). *(Fő vitapont: súlyos pszichológiai trauma, sokk, remegés – igazolja-e a tudományos érték?)*

### 3.3. Politika és ideológia a kutatásban
- **Különbség etika és politika között:** Az etika főként a **módszerekre** vonatkozik (és vannak írott kódexei), a politika a kutatás **tárgyára és felhasználására** (nincsenek egységes kódexei, kivéve azt a normát, hogy a személyes politikai nézet nem torzíthatja a módszertant).
- **Értékmentes szociológia vs. elkötelezett kutatás:** **Max Weber** az értékmentességet (*value-free sociology*) hirdette; ezzel szemben a marxista kutatók és a **részvételi akciókutatás (PAR)** szerint a kutatásnak a társadalmi igazságosságot kell szolgálnia. **Herbert Gans** a „közszociológus” (*public sociologist*) szerepét javasolja: szigorúan tudományos kutatás + a szakmai eredmények nyilvános képviselete.
- **Politikai viharok példái:** Faji kutatások (Coleman-jelentés, Moynihan, Jensen IQ-vitája), szexualitáskutatás (Kinsey, Laumann AIDS-felmérésének szenátusi blokkolása), az USA népszámlálásának politikai harcai (alulszámlálás, mintavétel vs. teljes összeírás), valamint a „kis p-s politika” (személyes hiúság és érdekharcok, pl. bírósági szakértői tanúskodás).

> [!TIP]
> **Gyakorlati műhely – 3. fejezet (Etikai Audit Sablon):**
> Töltsd ki a mesterprojektedre az alábbi 6 pontos ellenőrzőlistát:
> 1. Hogyan biztosítod az önkéntességet kényszer nélkül?
> 2. Milyen rejtett pszichológiai vagy munkahelyi kár érheti a résztvevőket?
> 3. Anonim vagy bizalmas lesz az adatkezelés? (Ha bizalmas, mikor és hogyan semmisíted meg az azonosítókat?)
> 4. Szükséges-e bármilyen elhallgatás/megtévesztés? Ha igen, mi a *debriefing* terve?
> 5. Van-e megrendelői vagy saját ideológiai elfogultságod, és hogyan kontrollálod?
> 6. Fogalmazz meg egy 5 mondatos **Tájékozott beleegyezési nyilatkozatot** a válaszadóidnak!

---

# II. RÉSZ: A KUTATÁS STRUKTURÁLÁSA – KVANTITATÍV ÉS KVALITATÍV (4–7. fejezet)

## II. Rész – Oktatási Útvonal

```mermaid
flowchart TD
    S2["Start: Jóváhagyott téma és etikai keret"] --> L4["4. Modul: Kutatástervezés, Okság, Elemzési egység, Idő (4. fej.)"]
    L4 --> G4["Gyakorlat 4: Kutatási terv (Proposal) vázlat"]
    G4 --> L5["5. Modul: Koncepcionalizálás, Operacionalizálás, Mérés (5. fej.)"]
    L5 --> G5["Gyakorlat 5: Fogalmi dimenziók, skálaszintek, validitás-terv"]
    G5 --> L6["6. Modul: Indexek, Skálák, Tipológiák (6. fej.)"]
    L6 --> G6["Gyakorlat 6: Összetett mérőeszköz (Index/Skála) megépítése"]
    G6 --> L7["7. Modul: A mintavétel logikája és hibahatár (7. fej.)"]
    L7 --> G7["Gyakorlat 7: Mintavételi terv + Mintaméret kalkuláció"]
    G7 --> KAPU2{"II. Rész Kapu: Mérhetőek a változók és tiszta a mintavétel?"}
    KAPU2 -- "Igen" --> NEXT3["Tovább a III. Részhez"]
    KAPU2 -- "Nem" --> L5
```

| Lépés | Tanegység | Ajánlott idő | Tanulási cél | Gyakorlati kimenet |
| :--- | :--- | :--- | :--- | :--- |
| **2.1** | Kutatástervezés | 3 óra | Eldönteni a kutatás célját, elemzési egységét, időhorizontját; kiszűrni a látszólagos okságot és az ökológiai tévedést. | 1 oldalas Kutatási Terv (*Research Proposal*) |
| **2.2** | Mérés és operacionalizálás | 3–4 óra | Absztrakt fogalmakat mérhető indikátorokra bontani; helyesen választani a 4 mérési szint közül; megbízhatóságot és érvényességet tervezni. | Operacionalizálási mátrix a fő változókra |
| **2.3** | Indexek, skálák, tipológiák | 3 óra | Több indikátort egydimenziós indexbe vagy intenzitás-alapú skálába (Likert, Bogardus, Guttman) rendezni. | 5–6 tételes mérőskála + pontozási szabály |
| **2.4** | Mintavétel logikája | 4 óra | Kiválasztani a megfelelő valószínűségi vagy nem valószínűségi mintát; kiszámítani a mintavételi hibát. | Mintavételi terv (keret, technika, $n$, hibahatár) |

---

## 4. fejezet: Kutatástervezés

A kutatástervezés két alapkérdése: **(1) Pontosan mit akarok kideríteni?** és **(2) Mi a legjobb módja ennek?** (Egy jól megfogalmazott kérdés félig már a választ is tartalmazza.)

### 4.1. A kutatás három fő célja
1. **Feltárás (*exploration*):** Új, kevéssé ismert téma megismerése, kíváncsiság kielégítése, egy nagyobb kutatás megvalósíthatóságának és módszereinek tesztelése (gyakran fókuszcsoportokkal vagy kvalitatív interjúkkal). *Korlátja:* ritkán ad végleges, reprezentatív választ.
2. **Leírás (*description*):** Egy populáció vagy jelenség pontos, szisztematikus bemutatása („Mi, hol, mikor, hogyan?” – pl. népszámlálás, közvélemény-kutatás, etnográfia).
3. **Magyarázat (*explanation*):** A „Miért?” kérdés megválaszolása, oksági összefüggések feltárása (pl. miért támogatják a liberálisok nagyobb arányban a marihuána legalizálását, mint a konzervatívok?).

### 4.2. A nomotetikus okság 3 kritériuma és a csapdák
Ahhoz, hogy tudományosan kijelenthessük, $X$ (nomotetikusan) okozza $Y$-t, **mindhárom feltételnek teljesülnie kell**:
1. **Empirikus összefüggés (korreláció):** A két változó együtt mozog a megfigyelt adatokban.
2. **Időrendiség (*time order*):** Az ok megelőzi az okozatot az időben (pl. a nem megelőzi a politikai véleményt).
3. **Nem látszólagos kapcsolat (*nonspuriousness*):** A korrelációt nem egy rejtett **harmadik változó** okozza.
   - *Klasszikus látszólagos kapcsolatok (*spurious relationships*):* Fagyieladás és vízbe fulladás (3. változó: **nyári meleg**); cipőméret és matektudás iskolásoknál (3. változó: **életkor**); gólyák száma és születésszám (3. változó: **vidék vs. város**); tűzoltóautók száma és a tűzkár nagysága (3. változó: **a tűz mérete**).

**Mit NEM jelent a nomotetikus okság? (3 hamis kritérium):** Nem jelent *teljes okságot* (más tényezők is hatnak), a *kivételes esetek* nem cáfolják, és nem kell, hogy az *esetek többségében* bekövetkezzen (elég, ha a felügyelet nélküli gyerekeknél *nagyobb eséllyel* fordul elő bűnözés, még ha a többségük nem is lesz bűnöző).

- **Szükséges ok (*necessary cause*):** Jelen kell lennie a hatáshoz, de önmagában nem garantálja (pl. a női nem szükséges, de nem elégséges oka a terhességnek).
- **Elégséges ok (*sufficient cause*):** Ha jelen van, garantálja a hatást, de más út is vezethet oda (pl. ha kihagyod a vizsgát, biztosan megbuksz, de rossz válasszal is megbukhatsz).

### 4.3. Elemzési egységek (*Units of Analysis*) és két súlyos gondolkodási hiba
Az **elemzési egység** az a „ki vagy mi”, amelyről leíró vagy magyarázó állításokat teszünk. (Megkülönböztetendő a *megfigyelési egységtől*: pl. ha házaspárokat elemzünk, de külön megkérdezzük a férjet és a feleséget, a megfigyelési egység az egyén, az elemzési egység a pár.)
- **5 fő típus:** (1) Egyének, (2) Csoportok (családok, bandák, városrészek), (3) Szervezetek (vállalatok, egyetemek, egyházak), (4) Társadalmi interakciók (esküvők, viták, chat-beszélgetések), (5) Társadalmi műtermékek / *social artifacts* (gyerekkönyvek, újságcikkek, bírósági ítéletek, állásnevek).
- *Miért kritikus?* A fejezet rejtélye: az egyetemi újság szerint „az oktatók 52%-a részmunkaidős” (egység: **oktató**), a rektor szerint „a kreditek 70%-át főállásúak tanítják” (egység: **kredit**). Mindkettő igaz!

> [!CAUTION]
> **Két súlyos hiba, amit el kell kerülnöd:**
> - **Ökológiai tévedés (*ecological fallacy*):** Csoportok/területek adataiból (pl. fiatalos szavazókörzetek több szavazatot adtak egy női jelöltre) tévesen egyénekre vonunk le következtetést (lehet, hogy épp a körzet idősebb lakói szavaztak rá!).
> - **Redukcionizmus (*reductionism*):** Egy összetett jelenséget kizárólag túl szűk, egyetlen tudományág vagy alsóbb szintű fogalmakkal próbálunk megmagyarázni (pl. egy kosárlabdacsapat sikerét csak az egyes játékosok képességével, az edző és a csapatmunka nélkül; vagy minden emberi viselkedést kizárólag génekkel – szociobiológia).

### 4.4. Az idődimenzió kezelése
1. **Keresztmetszeti vizsgálat (*cross-sectional*):** Egyetlen időpontban készített „pillanatfelvétel”. Gyorsabb és olcsóbb, de nehéz belőle időbeli oksági folyamatokra következtetni. *(Közelíthető logikai időrenddel, pl. marihuána vs. LSD kipróbálásának mintázata, korcsoportok összevetésével vagy visszaemlékezéssel – utóbbinál vigyázz a memóriatorzításra!)*
2. **Longitudinális vizsgálat (*longitudinal*):** Több időpontban végzett megfigyelés. Három fajtája:
   - **Trendvizsgálat (*trend study*):** Ugyanazon tág populáció vizsgálata eltérő mintákkal (pl. évtizedes népszámlálások).
   - **Kohorszvizsgálat (*cohort study*):** Egy meghatározott alpopuláció (pl. 1960-ban születettek) követése időről időre, de nem feltétlenül ugyanazokkal a személyekkel. (Plutzer és Berkman ezzel cáfolta azt a keresztmetszeti látszatot, hogy az idősek kevésbé támogatják az oktatást – valójában generációváltás történt!)
   - **Panelvizsgálat (*panel study*):** Pontosan **ugyanazon személyek** újrakérdezése több hullámban. Ez mutatja meg a legpontosabban az egyéni változásokat (ki váltott A jelöltről B-re), de drága és veszélyezteti a **panel-lemorzsolódás (*panel attrition*)**.

### 4.5. A kutatási projekt tervezése és a Kutatási Terv (*Research Proposal*) sablonja
A folyamat (nem merev sorrendben, hanem visszacsatolásokkal): Érdeklődés/Ötlet/Elmélet -> Koncepcionalizálás -> Módszerválasztás (lehetőleg **trianguláció**: több módszer együttes használata!) -> Operacionalizálás -> Populáció és mintavétel -> Megfigyelés -> Adatfeldolgozás -> Elemzés -> Alkalmazás/Publikálás.

**A Kutatási Terv (Proposal) 8 kötelező eleme:**
1. **Probléma és célkitűzés:** Mit és miért vizsgálunk? Mi az elméleti és gyakorlati haszna?
2. **Szakirodalmi áttekintés:** Mit tudunk már, hol vannak a hézagok vagy ellentmondások?
3. **Vizsgálati alanyok és mintavétel:** Kit/mit vizsgálunk, hogyan érjük el őket, hogyan védjük őket?
4. **Mérés:** Mik a kulcsváltozók és hogyan mérjük őket? (Kérdőív csatolása mellékletben.)
5. **Adatgyűjtési módszer(ek):** Kísérlet, survey, terepkutatás, meglévő adatok vagy kombináció?
6. **Elemzési terv:** Leíró vagy magyarázó elemzés? Milyen változók közötti kapcsolatokat nézünk?
7. **Ütemterv (*Schedule*):** Mérföldkövek és határidők.
8. **Költségvetés (*Budget*) és IRB jóváhagyás:** Várható költségek és etikai engedélyezés.

---

## 5. fejezet: Koncepcionalizálás, operacionalizálás és mérés

### 5.1. Mit mérünk valójában? Képzet, fogalom, konstruktum
A társadalomtudományi változók többsége (pl. *előítélet*, *együttérzés*, *anómia*) nem létezik a természetben úgy, mint egy kő.
- **Képzet (*conception*):** A fejünkben lévő mentális „dossziélap” mindarról, amit egy szóról hallottunk és tapasztaltunk (egyénenként eltérő!).
- **Fogalom (*concept*) / Konstruktum (*construct*):** Közös megegyezéssel létrehozott, elméleti alkotás (Abraham Kaplan 3 mérhető osztálya: *közvetlenül megfigyelhető* pl. pipa a kérdőíven; *közvetve megfigyelhető* pl. nem a pipa alapján; *konstruktum* pl. IQ vagy együttérzés).
- **Reifikáció (*reification*):** Az a hiba, amikor elhisszük, hogy egy konstruktumnak létezik egyetlen „valódi”, objektív jelentése. A fogalmaknak nincs „igazi” jelentésük – csak **hasznos munkamegállapodásaink** vannak róluk.

### 5.2. Koncepcionalizálás: indikátorok, dimenziók, definíciók
A **koncepcionalizálás** az a folyamat, amelyben pontosítjuk, mit értünk egy fogalmon a kutatásunk céljából:
1. **Dimenziók (*dimensions*):** A fogalom jól elkülöníthető részterületei (pl. az „egyetemi elégedettség” dimenziói: oktatás minősége, infrastruktúra, költségek, közösségi élet, biztonság; vagy Chirot és Edwards szerint a „népirtás” 4 eltérő dimenziója: kényelem, bosszú, félelem, megtisztítás).
2. **Indikátorok (*indicators*):** Konkrét megfigyelések, amelyek a fogalom jelenlétére utalnak (pl. templomba járás a vallásosság egyik indikátora).
3. **Az indikátorok felcserélhetősége (*interchangeability of indicators*):** Még ha vitatkozunk is azon, mi az „együttérzés” vagy a „vallásosság” legjobb mutatója, ha egy csoport (pl. nők) az *összes* ésszerű indikátoron magasabb értéket mutat a férfiaknál, akkor **magyarázó állításokat** biztonsággal tehetünk – míg **leíró állításokat** („a lakosság pontosan hány százaléka vallásos?” vagy „mennyi a munkanélküliség?”) drasztikusan megváltoztat a definíció!
4. **Definíciós lánc:** Koncepcionalizálás $\rightarrow$ **Nominális definíció** (egy fogalomhoz rendelt munkameghatározás) $\rightarrow$ **Operatív definíció** (a pontos mérési eljárás, pl. Leo Srole 5 állításos anómia-skálája) $\rightarrow$ **Valós mérés**. *(A „valódi definíciót” kerüljük, mert reifikációhoz vezet.)*

### 5.3. Operacionalizálási döntések és a 4 mérési szint
Operacionalizáláskor el kell döntened:
- **Szóródási tartomány:** Ne mérj „fél attitűdöt”! (Pl. atomenergiánál ne csak „nagyon támogatja – egyáltalán nem támogatja” legyen, mert kimaradnak az aktív ellenzők.)
- **Pontosság foka:** Ha bizonytalan vagy, **gyűjts pontosabb adatot** (írd fel a pontos életkort: 37 év, ne azt, hogy „30-as”). Elemzéskor mindig össze lehet vonni kategóriákat, de szétbontani utólag lehetetlen!
- **Attribútumok 2 kötelező tulajdonsága:** Minden változó kategóriái legyenek **kimerítőek (*exhaustive*)** (minden eset besorolható, pl. „Egyéb” / „Nincs” opcióval) és **kölcsönösen kizáróak (*mutually exclusive*)** (egy eset pontosan egy kategóriába kerülhet).

| Mérési szint | Tulajdonságok | Mit mondhatunk el két esetről? | Példák | Megengedett középérték |
| :--- | :--- | :--- | :--- | :--- |
| **1. Nominális** | Kimerítő + kölcsönösen kizáró (csak címke) | Azonosak vagy különböznek | Nem, vallás, lakóhely, szak | Módusz |
| **2. Ordinális** | + Logikai sorrendbe állítható (távolság nem egyenlő) | Az egyik „több/nagyobb”, mint a másik | Társadalmi osztály, elégedettség (1–5), iskolai végzettség kategória | Módusz, Medián |
| **3. Intervallum** | + Egyenlő távolságok a fokozatok között (önkényes 0) | Pontosan „mennyivel” több | Celsius/Fahrenheit fok, standardizált IQ-teszt | Módusz, Medián, Átlag |
| **4. Arány (*Ratio*)** | + Valódi, abszolút nulla pont | „Hányszor” több (arányok képezhetők) | Életkor, jövedelem, gyermekek száma, templomlátogatások száma | Módusz, Medián, Átlag |

> [!NOTE]
> **Egyirányú utca szabály:** Magasabb mérési szintet (pl. arányszintű életkor) később mindig lebonthatsz alacsonyabbra (ordinális korcsoportokra), de fordítva soha! Ha bizonytalan vagy, törekedj a legmagasabb elérhető szintre.

### 5.4. A mérés minősége: Pontosság, Helyesség, Megbízhatóság és Érvényesség
- **Pontosság (*precision*) vs. Helyesség (*accuracy*):** A „43 éves” pontosabb, mint a „40-es éveiben jár”, de ha valójában 48 éves, akkor a kevésbé pontos leírás a helyesebb.
- **Megbízhatóság (*reliability*):** Konzisztencia – ugyanazt a mérést megismételve ugyanazt az eredményt kapjuk-e? (Mint egy szoros szórású céllövészet – akár a céltábla szélén is, pl. az 5 kilóval kevesebbet mutató mérleg megbízható, de torzított!)
  - *Ellenőrzési módszerei:* **Teszt-reteszt** (újramérés időeltolással – Sacks et al. egészségügyi felmérésében csak 15% adott azonos választ 3 hónap múlva!), **felezéses módszer (*split-half*)** (10 tétel két 5-ös csoportra osztva azonosan rangsorol-e), **bevált mérőeszközök** használata, valamint a **kérdezőbiztosok/kódolók ellenőrzése** (visszahívás, független kettős kódolás).
- **Érvényesség (*validity*):** Valóban azt mérjük-e, amit mérni szándékoztunk? (A lövések a céltábla közepe körül vannak!)
  - *4 típusa:* **Látszólagos validitás (*face*)** (józan ésszel ésszerű indikátor), **kritérium- / prediktív validitás** (külső viselkedéssel való egyezés, pl. KRESZ-teszt vs. baleseti statisztika), **konstruktum-validitás** (elméletileg elvárt kapcsolat más változókkal, pl. házassági elégedettség vs. hűség), **tartalmi validitás (*content*)** (lefedi-e a fogalom minden dimenzióját).
- **A nagy feszültség:** A szigorú, kvantitatív, sztenderdizált mérések (pl. szakszervezeti panaszok száma a munkahelyi morál mérésére) jellemzően **megbízhatóbbak**, míg a mély, kvalitatív megfigyelések (Clifford Geertz: **sűrű leírás / *thick description***) **érvényesebbek**. *Megoldás:* több dimenzió és többféle indikátor együttes mérése!
- **Mérés etikája:** Tilos a fogalmakat szándékosan torzítva keretezni (pl. „választás-párti” vs. „abortusz-párti”, vagy George Lakoff példája: „adókerülés” vs. „adókönnyítés”).

---

## 6. fejezet: Indexek, skálák és tipológiák

Összetett társadalmi fogalmakhoz egyetlen kérdés ritkán elég: összetett mérőszámok (**indexek, skálák, tipológiák**) adnak nagyobb tartalmi validitást, finomabb ordinális rangsort és hatékony adatsűrítést.

### 6.1. Index vs. Skála – Mi a lényegi különbség?
Mindkettő több tételből álló ordinális mérőszám, de:
- **Index:** Egyszerűen **összegzi** az egyes tételekre adott pontokat (minden indikátort azonos súlyú/intenzitású jelnek tekint; pl. 6 politikai akció közül hányat tettél meg).
- **Skála:** Figyelembe veszi a tételek közötti **logikai vagy empirikus intenzitás-struktúrát** („könnyű” és „nehéz” tételeket), és a **válaszmintázatok** alapján pontoz (pl. aki jelölteti magát választáson, az szinte biztosan kampányolt, adományozott és szavazott is). A skálapontszámból vissza lehet következtetni az egyes kérdésekre adott válaszokra!

### 6.2. Indexépítés 4 gyakorlati lépése
1. **Tételek kiválasztása:** (a) *Látszólagos validitás*, (b) *Egydimenziósság* (ne keverj vallásossági tételeket politikai konzervativizmus-indexbe!), (c) *Általánosság vs. specifikusság* egyensúlya, (d) *Variancia* (ne legyen olyan tétel, amellyel mindenki vagy senki sem ért egyet).
2. **Empirikus kapcsolatok vizsgálata:** Ha a tételek ugyanazt a változót mérik, **kétváltozós** és **többváltozós** (pl. 3 változós) bontásban is korrelálniuk kell egymással. (Ami nem függ össze a többivel, dobd ki; ha két tétel 100%-ban azonos, elég az egyik! *Kivétel:* független stresszeseményekből álló ok-indikátor skálák, pl. szülő munkanélkülisége + betegsége.)
3. **Pontozás és hiányzó adatok kezelése:**
   - Egyenlő súlyozás az alapértelmezett (eltérő súlyozáshoz erős indok kell). *Tanulság a *U.S. News* egyetemi rangsorából:* az index pontozási szabályának apró módosítása (rangsor helyett nyers kiadási összeg) 1 év alatt a 9. helyről az 1. helyre repítette a Caltechet anélkül, hogy az egyetem változott volna!
   - **Hiányzó adatok 5 kezelési módja:** (1) Eset kizárása (ha kevés van és nem torzít), (2) Hiányzó válasz értelmezése (pl. nem pipált = „nem”), (3) Empirikus elemzés (a „nem tudom” válaszadók melyik csoporthoz hasonlítanak?), (4) Középérték/átlag behelyettesítése (konzervatív megoldás), (5) Arányosítás (pl. 4 megválaszolt tételből 2 pont = 6 tételből 3 pont). *Profi tipp:* teszteld több módszerrel, és nézd meg, változik-e a végeredmény!
4. **Index validálása:**
   - **Belső validálás (tételelemzés / *item analysis*):** Az összpontszám növekedésével növekszik-e az egyes tételek pozitív válaszaránya? (Ha egy tétel nem ad hozzá önálló magyarázóerőt, ki kell venni.)
   - **Külső validálás (*external validation*):** Összefügg-e az index más, az indexbe *be nem vont* indikátorokkal? (Ha nem, vizsgáld meg: az index rossz, vagy a külső validátor?)

### 6.3. Skálaépítési technikák összefoglalása

| Technika | Működési elv | Mikor használd? |
| :--- | :--- | :--- |
| **Bogardus-féle társadalmi távolság skála** | Növekvő közelségű kérdések („élhet-e az országodban -> szomszédságodban -> házasodhat-e a gyermekeddel?”). | Előítélet, elfogadás, csoportok közötti távolság mérésére (akár kisebbségi nézőpontból, fordítva is). |
| **Thurstone-skála** | 10–15 „bíró” 1–13 skálán súlyozza a tételek erősségét; az egyértelmű tételek maradnak. | Ma ritka (időigényes, a súlyok elavulnak). |
| **Likert-formátum és Likert-skála** | Egyértelműen rendezett válaszkategóriák („Teljesen egyetért – Egyáltalán nem ért egyet”). A legtöbb kutatás ma *Likert-formátumú indexet* használ, nem az eredeti súlyozott Likert-skálát. | Attitűdök, vélemények mérésére kérdőívekben – a legelterjedtebb formátum. |
| **Szemantikus differenciál** | Ellentétes melléknévpárok közötti skálán történő értékelés (pl. *élvezetes – élvezhetetlen*, *hagyományos – modern*; váltogasd a pozitív/negatív oldalakat!). | Márkák, előadások, termékek, művek érzelmi/minőségi megítélésére. |
| **Guttman-skála** | A már összegyűjtött adatokban tárja fel a „könnyű” és „nehéz” tételek kumulatív struktúráját (pl. abortusz támogatása: életveszély 89%, erőszak 81%, nem házas 39%). | Annak tesztelésére, hogy egy adott mintában a tételek valódi skálát alkotnak-e. |

**Guttman-skála minőségellenőrzése – Reprodukálhatósági együttható ($CR$):**
$$CR = 1 - \frac{\text{hibák száma}}{\text{tippek száma (esetszám} \times \text{tételek száma)}}$$
Általános szakmai küszöbérték: **90% vagy 95%** felett fogadjuk el skálaként. *(Fontos: a Guttman-skálázhatóság mindig minta-függő, nem maguk a kérdések „skálák”, hanem az adatok!)*

### 6.4. Tipológiák
Két vagy több változó metszete, amely **nominális** típusokat hoz létre (pl. újságok besorolása: belpolitika [konzervatív/liberális] × külpolitika [konzervatív/liberális] $\rightarrow$ 4 típus; Max Weber *ideáltípusa*).
> [!WARNING]
> **Tipológia-csapda:** A tipológia kiváló **független változóként**, de **függő változóként** nagyon nehéz és félrevezető értelmezni (a százalékok szétaprózódnak a cellák között). Ha okokat keresel, inkább külön-külön elemezd a két dimenziót!

---

## 7. fejezet: A mintavétel logikája

### 7.1. A nagy történeti leckék: Miért nem a minta mérete a legfontosabb?
- **1936 – *Literary Digest* katasztrófája:** 10 millió szavazólapot küldtek ki, **2 millió** válasz érkezett vissza – mégis óriási tévedéssel Alf Landon győzelmét jósolták Roosevelt helyett. *Ok:* hibás **mintavételi keret** (telefonkönyv és autótulajdonosok listája a nagy gazdasági világválság idején $\rightarrow$ a tehetősebb, republikánus szavazók felülreprezentálása) + alacsony (22%-os) visszaküldési arány.
- **1948 – Gallup és Dewey esete:** George Gallup 1936-ban, 1940-ben és 1944-ben nyert a **kvótás mintavétellel**, de 1948-ban elbukott (Dewey-t jósolta Truman helyett), mert elavult 1940-es népszámlálási adatokra építette a kvótákat (nem követte a háború utáni városiasodást) és túl korán leállította a méréseket.
- **Tanulság:** Egy jól megválasztott **1000–2000 fős valószínűségi minta** sokkal pontosabb, mint egy torzított 2 milliós minta!

### 7.2. Nem valószínűségi mintavétel (*Nonprobability Sampling*)
Akkor használjuk, ha nincs teljes lista a populációról (pl. hajléktalanok), vagy kvalitatív/feltáró kutatást végzünk. **Nem garantál reprezentativitást és nem számolható hozzá mintavételi hiba!**
1. **Elérhető alanyokra támaszkodás (kényelmi minta):** Utcai megkérdezés, saját egyetemi kurzus hallgatói. Csak előtesztelésre vagy kényszerhelyzetben – tilos általánosítani!
2. **Célzott / szakértői mintavétel (*purposive / judgmental*):** A kutató szakmai megítélése alapján választja ki a leginformatívabb eseteket (pl. mozgalmi vezetők, deviáns esetek).
3. **Hólabda-mintavétel (*snowball*):** Rejtett, nehezen elérhető populációknál (pl. illegális bevándorlók, szubkultúrák, szakpolitikai hálózatok) minden interjúalany újabb személyeket ajánl.
4. **Kvótás mintavétel (*quota*):** Mátrixba rendezi a populáció ismert arányait (nem, kor, régió), és a cellákat kényelmi alapon tölti fel. *Két hibája:* pontos/friss kvótakeret kell hozzá, és a cellán belüli választásnál a kérdezőbiztos torzíthat (pl. elkerüli a rossz környékeket).
- **Informátorok (*informants*) vs. válaszadók (*respondents*):** A válaszadó *magáról* ad adatot, az informátor *a csoport egészéről* beszél. *Veszély:* akik szívesen szóba állnak külső kutatóval, gyakran **marginális** tagjai a közösségnek (Jeffrey Johnson halászfalu-példája).

### 7.3. Valószínűségi mintavétel: elmélet, hibahatár és mintaméret
Alapelve az **EPSEM** (*Equal Probability of Selection Method*): a populáció minden elemének azonos, ismert, nullától különböző esélye van a bekerülésre, **véletlen kiválasztással**. Két hatalmas előnye: (1) kizárja a tudatos és tudattalan kiválasztási torzítást, (2) lehetővé teszi a **mintavételi hiba** matematikai becslését.

- **Kulcsfogalmak:** **Elem** (kiválasztott egység), **Populáció** (elméleti sokaság), **Vizsgálati populáció** (amelyből ténylegesen mintázunk), **Mintavételi keret (*sampling frame*)** (a tényleges lista), **Paraméter** (populáció értéke) vs. **Statisztika** (minta értéke).
- **A mintavételi keret 3 aranyszabálya:** (1) A minta csak a keretben szereplő sokaságot reprezentálja, semmi mást; (2) vizsgáld meg, kik maradtak ki (pl. mobiltelefonos fiatalok hiánya vezetékes listákból); (3) minden elem pontosan egyszer szerepeljen a listán!

**A standard hiba ($s$) képlete binomiális (kétkimenetelű, százalékos) változónál:**
$$s = \sqrt{\frac{P \times Q}{n}}$$
ahol $P$ és $Q = 1 - P$ a megoszlás aránya (legnagyobb szórás 50–50%-nál: $0{,}5 \times 0{,}5 = 0{,}25$), $n$ pedig a mintanagyság.
- **Normális eloszlás (haranggörbe) szabálya:** A becslések **68%**-a $\pm 1s$, **95%**-a $\pm 2s$ (pontosan $\pm 1{,}96s$), **99,9%**-a $\pm 3s$ tartományon belül esik a valódi populációs paraméterhez képest.
- **Konfidenciaszint + Konfidenciaintervallum:** Mindig *mindkettőt* közölni kell! Pl.: „95%-os magabiztossággal állíthatjuk, hogy a támogatottság $50\% \pm 5$ százalékpont (45–55%) között van.”
- **Négyszerezés szabálya:** A mintavételi hiba **felére csökkentéséhez** a mintaméretet **négyszerezni** kell (pl. $n=100 \rightarrow \pm 10\%$; $n=400 \rightarrow \pm 5\%$; $n=1600 \rightarrow \pm 2{,}5\%$ 95%-os szinten – ld. a könyv E függelékét!).
- **A populáció mérete szinte mindegy!** Egy 2000 fős minta ugyanolyan pontos Vermont államra, mint az egész USA-ra, amíg a minta nem haladja meg a populáció ~5%-át (felette *véges populációs korrekció* alkalmazható).

### 7.4. Valószínűségi mintavételi tervek összehasonlítása
1. **Egyszerű véletlen mintavétel (SRS):** Minden elemet megszámozunk, majd véletlenszám-táblázattal (B függelék) vagy számítógéppel húzunk. *Hátránya:* teljes lista kell, manuálisan lassú.
2. **Szisztematikus mintavétel (véletlen kezdőponttal):** Minden $k$-adik elemet választjuk ($k = \text{populáció} / \text{mintaméret}$). Funkcionálisan egyenértékű az SRS-sel, de gyorsabb. *Veszélye:* **periodicitás** (ha a lista ciklikus, pl. 10 fős katonai rajoknál mindig az őrmester az első, így minden 10. csak őrmester lesz!).
3. **Rétegzett mintavétel (*stratified*):** Először homogén alcsoportokba (rétegekbe, pl. évfolyam, nem, régió) soroljuk a listát, majd ezekből arányosan mintázunk. **Csökkenti a mintavételi hibát!** (Rendezett listából történő szisztematikus húzás *implicit rétegzést* ad.)
4. **Többlépcsős csoportos mintavétel (*multistage cluster*):** Ha nincs teljes egyéni lista (pl. egész ország), természetes csoportokat (települések -> utcatömbök -> háztartások -> személyek) mintázunk lépcsőzetesen. *Költséghatékony, de növeli a hibát!* **Ökölszabály:** inkább válassz **több csoportot** és csoportonként **kevesebb elemet** (pl. 400 tömbből tömbönként 5 háztartás), mint fordítva!
5. **PPS (Mérethez arányos valószínűségű mintavétel):** Ha a csoportok nagyon eltérő méretűek (pl. toronyházas tömb vs. családi házas tömb), a nagyobb csoport nagyobb eséllyel kerül be, de minden kiválasztott csoportból *fix számú* (pl. 5) elemet húzunk $\rightarrow$ a két lépés valószínűségének szorzata minden egyénre azonos lesz!
6. **Aránytalan mintavétel és súlyozás (*weighting*):** Ha egy kis alcsoportot külön is elemezni akarunk, felül-mintázhatjuk (pl. *Harvard Business Review* női előfizetői), de az össz-eredményeknél kötelező **visszasúlyozni** a bekerülési valószínűség reciprokával!

> [!TIP]
> **Gyakorlati műhely – 7. fejezet:**
> Tervezd meg a mesterprojekted mintavételét:
> 1. Határozd meg a **populációt**, a **vizsgálati populációt** és a konkrét **mintavételi keretet**!
> 2. Válassz mintavételi technikát, és indokold, miért nem másik!
> 3. Számold ki: ha 50/50%-os megoszlást feltételezel és 95%-os megbízhatóság mellett legfeljebb $\pm 5\%$ hibát engedsz meg, mekkora mintára van szükséged? (Ellenőrzés: $s = \sqrt{0{,}25/400} = 0{,}025 \rightarrow 2s = \pm 5\%$, tehát legalább $n=400$.)

---

# III. RÉSZ: A MEGFIGYELÉS MÓDJAI – KVANTITATÍV ÉS KVALITATÍV (8–12. fejezet)

## III. Rész – Oktatási Útvonal

```mermaid
flowchart TD
    S3["Start: Kész kutatási, mérési és mintavételi terv"] --> D3{"Melyik megfigyelési mód illik legjobban a kérdésedhez?"}
    D3 --> L8["8. Modul: Kísérletek (Oksági hatás izolálása)"]
    D3 --> L9["9. Modul: Kérdőíves kutatás / Survey (Nagy populáció leírása)"]
    D3 --> L10["10. Modul: Kvalitatív terepkutatás (Mélység, folyamatok, kontextus)"]
    D3 --> L11["11. Modul: Nem beavatkozó kutatás (Tartalom, statisztika, történeti)"]
    D3 --> L12["12. Modul: Értékelő kutatás (Programok, beavatkozások mérése)"]
    L8 & L9 & L10 & L11 & L12 --> TRI["Trianguláció: Legalább 2 módszer összekapcsolása"]
    TRI --> G3M["Gyakorlat 8–12: Adatgyűjtési eszköz elkészítése és előtesztelése (Pilot)"]
    G3M --> KAPU3{"III. Rész Kapu: Megvannak a tesztelt nyers adatok?"}
    KAPU3 -- "Igen" --> NEXT4["Tovább a IV. Részhez"]
```

### Módszerválasztó Döntési Mátrix

| Módszer (Fejezet) | Ideális cél | Erőssége | Fő gyengesége | Validitás vs. Megbízhatóság |
| :--- | :--- | :--- | :--- | :--- |
| **Kísérlet (8.)** | Oksági hipotézis tesztelése | Független változó izolálása, könnyű replikáció | Mesterséges környezet (külső érvénytelenség) | Magas belső validitás, gyenge külső validitás |
| **Survey / Kérdőív (9.)** | Nagy populáció leírása, attitűdök | Nagy minta, költséghatékony, sztenderdizált | Felszínesség, kontextushiány, rugalmatlanság | Magas megbízhatóság, gyengébb validitás |
| **Terepkutatás (10.)** | Mély megértés, természetes folyamatok | Gazdag részletek, rugalmas, olcsó | Nem statisztikailag általánosítható, szubjektív | Magas validitás, alacsonyabb megbízhatóság |
| **Nem beavatkozó (11.)** | Kommunikáció, makroadatok, történeti trendek | **Nulla reaktivitás**, olcsó, javítható, időbeli mélység | Csak létező/rögzített adatokra korlátozódik | Változó (manifeszt: megbízható; latens: érvényes) |
| **Értékelő kutatás (12.)** | Beavatkozás/program sikerének mérése | Közvetlen gyakorlati haszon | Logisztikai káosz, politikai és etikai nyomás | Kevert (kísérleti + kvalitatív a legerősebb) |

---

## 8. fejezet: Kísérletek

### 8.1. A klasszikus kísérlet anatómiája
A kísérlet lényege: (1) beavatkozunk (cselekszünk), (2) megfigyeljük a következményt. Három elempár alkotja:
1. **Független változó (kísérleti inger)** (jelen van / nincs jelen) és **Függő változó** (mért hatás).
2. **Előteszt (*pretest*)** és **Utóteszt (*posttest*)** a függő változón.
3. **Kísérleti csoport (*experimental group*)** (kapja az ingert) és **Kontrollcsoport (*control group*)** (nem kapja).
   - *Miért kötelező a kontrollcsoport?* A **Hawthorne-hatás** miatt (Roethlisberger és Dickson gyári kísérletében a fényerő növelése ÉS csökkentése is növelte a termelékenységet, mert a munkások a *figyelemre* reagáltak!). Emellett kiszűri a placebo-hatást és a külső történelmi eseményeket.
   - **Kettős vak elrendezés (*double-blind*):** Sem az alanyok, sem az adatfelvevő kutatók nem tudják, ki van a kísérleti és ki a kontrollcsoportban (kiszűri a kutatói elvárástorzítást).

### 8.2. Alanyok beosztása: Randomizáció vs. Párosítás (*Matching*)
Kísérleteknél kevésbé fontos a teljes populációs reprezentativitás, **kritikus viszont a két csoport kezdeti egyenértékűsége**:
- **Randomizáció:** Véletlen besorolás a két csoportba. *Előnye:* nem kell előre tudni minden releváns változót, és a statisztikai próbák ezt feltételezik. *Feltétele:* elegendően nagy létszám.
- **Párosítás (*matching*):** Hasonló tulajdonságú párok (kvótamátrix: kor, nem, végzettség) kétfelé osztása. Kisebb létszámnál hasznos; a legerősebb megoldás a **rétegzett randomizáció** (először homogén rétegek, majd azon belül véletlen besorolás).

### 8.3. Belső és külső érvénytelenség (Campbell & Stanley)
**3 gyenge, pre-kísérleti elrendezés (kerüld őket!):** *Egyetlen eset* (nincs előteszt, nincs kontroll), *Egycsoportos elő- és utóteszt* (nincs kontroll), *Statikus csoport-összehasonlítás* (nincs előteszt, nincs randomizáció).

**A belső érvénytelenség 8 forrása** (amikor nem a kísérleti inger okozza a mért változást):
1. **Történelem (*History*):** A kísérlet közben történt külső esemény.
2. **Érés (*Maturation*):** Az alanyok idővel öregszenek, elfáradnak, megéheznek, megunják.
3. **Tesztelés (*Testing*):** Maga az előteszt érzékenyíti vagy tanítja az alanyt.
4. **Műszerezettség (*Instrumentation*):** Megváltozik a mérőeszköz vagy a pontozó szigora.
5. **Statisztikai regresszió (*Regression to the mean*):** Extrém (pl. nagyon rossz) pontszámmal induló csoport magától is javulni fog az átlag felé.
6. **Kiválasztási torzítás (*Selection bias*):** A két csoport eleve eltérő volt.
7. **Kísérleti lemorzsolódás (*Experimental mortality*):** Szelektíven lépnek ki alanyok (pl. a nagyon előítéletesek kisétálnak a filmről).
8. **Demoralizáció:** A kontrollcsoport frusztrált lesz, amiért kimaradt a jó programból.
*(A randomizált klasszikus kísérlet ezek túlnyomó többségét hatékonyan kontrollálja!)*

**Külső érvénytelenség (általánosíthatóság a való világra):** A klasszikus kísérlet nem véd az **előteszt és az inger közötti interakció** ellen (lehet, hogy a film csak azért hatott, mert az előteszt már ráhangolta az embereket a témára).
- **Megoldás 1 – Solomon négycsoportos elrendezés:** 2 csoport előteszttel (kísérleti + kontroll) és 2 csoport előteszt nélkül (kísérleti + kontroll).
- **Megoldás 2 – Csak utótesztes kontrollcsoportos elrendezés:** Megfelelő randomizáció mellett az előteszt elhagyható!

### 8.4. Terepkísérletek, webes és természetes kísérletek
- **Terepkísérlet:** Valós közegben zajlik – pl. **Rosenthal és Jacobson (1968) Pygmalion-hatás** (tanároknak véletlenszerűen kijelölt diákokról mondták, hogy „ugrásszerűen fejlődni fognak” $\rightarrow$ a tanári elvárás valóban megnövelte a diákok IQ-ját!).
- **Webes kísérletek:** Gyors és olcsó hozzáférés sok alanyhoz (pl. *Small World* projekt).
- **Természetes kísérletek:** A természet vagy társadalmi esemény hozza létre az ingert (pl. **Three Mile Island** atomerőmű-baleset hatása egy szomszédos erőművel összevetve; *Roots* TV-sorozat hatása az előítéletekre).

---

## 9. fejezet: Kérdőíves kutatás (Survey)

### 9.1. A kérdésmegfogalmazás 9 aranyszabálya
1. **Megfelelő forma választása:** Használj kérdéseket ÉS állításokat (Likert-skála). **Zárt kérdés:** egységes, gyorsan feldolgozható (legyen kimerítő és kölcsönösen kizáró!). **Nyitott kérdés:** gazdagabb, de utólag kódolni kell.
2. **Világosság és egyértelműség:** Kerüld a többértelmű szavakat (pl. a „múlt héten” jelenthet H–P-t vagy V–Sz-t; a „teljes munkaidő” 35 vagy 40 órát).
3. **Kerüld a „kettős csövű” (*double-barreled*) kérdéseket:** Ha „és” vagy „vagy” van a kérdésben, ellenőrizd, nem kérdezel-e egyszerre két külön dolgot! *(Hibás: „Meg kell-e szüntetni az űrprogramot, és a pénzt hazai programokra fordítani?”)*
4. **Kompetencia:** A válaszadó képes-e megbízhatóan válaszolni? (Ne kérdezd, hány km-t vezetett összesen, vagy mire költsék az egyetemi költségvetést részletesen.)
5. **Hajlandóság:** Kényes témáknál (politika, jövedelem, szexualitás) biztosíts anonimitást („titkos szavazás” technika).
6. **Relevancia:** Olyat kérdezz, amiről van véleményük (Babbie fiktív politikusáról, *Tom Sakumotóról* a válaszadók 9%-a állította, hogy ismeri!).
7. **Rövidség:** A válaszadók gyorsan olvasnak; a rövid tételek csökkentik a félreértést.
8. **Kerüld a tagadó szavakat és a kettős tagadást:** A „nem” szót sokan átugorják olvasáskor! *(Drámai példa: egy rosszul megfogalmazott, kettős tagadású 1993-as kérdés miatt 20%-nak mérték a holokauszttagadást az USA-ban; a javított kérdésnél ez 1%-ra esett vissza!)*
9. **Kerüld a torzító szavakat és a társadalmi kívánatosságot (*social desirability*):** Tekintélyes név említése („Egyetért-e az elnökkel...”) vagy érzelmi töltetű szavak drámaian torzítanak (**Kenneth Rasinski, 1989**: a „segítség a szegényeknek” 62,8%-os, míg a „segély / *welfare*” csak 23,1%-os támogatást kapott!). Képzeld el, te kényelmetlenül éreznéd-e magad valamelyik válasz bejelölésekor!

### 9.2. Kérdőív-szerkesztési gyakorlati útmutató
- **Szellős elrendezés:** Soha ne zsúfolj két kérdést egy sorba! A hosszabb, de átlátható kérdőív kevésbé fárasztó, mint a zsúfolt. Használj tiszta jelölőnégyzeteket (`☐`) vagy bekeretezendő kódszámokat (előkódolás / *precoding* a gyors adatbevitelhez).
- **Szűrőkérdések (*contingency questions*):** Külön dobozban, nyíllal vagy egyértelmű ugrási utasítással jelöld, kinek kell válaszolnia (pl. csak aki dohányzik, az válaszoljon a mennyiségre).
- **Mátrixkérdések:** Hatékonyak azonos válaszkategóriákhoz (Likert), de fennáll a **válaszbeállítódás (*response-set*)** veszélye (mechanikusan végig ugyanazt jelölik) $\rightarrow$ **ellenszer:** váltogasd a pozitív és negatív irányú állításokat!
- **Kérdéssorrend (kritikus különbség!):**
  - *Önkitöltős kérdőívnél:* kezdd a **legérdekesebb**, nem fenyegető témával, a száraz **demográfiai adatok** kerüljenek a **végére**!
  - *Személyes interjúnál:* fordítva! Kezdd könnyű, bizalomépítő **demográfiai kérdésekkel**, majd jöjjenek a mélyebb/kényesebb témák.
- **Előtesztelés (*pretesting*):** Mindig töltesd ki 5–10 releváns emberrel éles indítás előtt (ne csak elolvastatni, ténylegesen *kitöltetni*!).

### 9.3. Adatfelvételi módok és válaszadási arányok
1. **Önkitöltős (postai / csoportos / kiszállított):** Olcsó, gyors, nincs kérdezőbiztosi torzítás, kényes témákra kiváló. *Válaszarány-növelés:* könnyű visszaküldés, **visszaküldési görbe** követése, **3 körös emlékeztető** (eredeti + 2 követés 2–3 hetente; anonim felmérésnél külön visszaküldhető névre szóló levelezőlappal követhető, ki válaszolt már!), ösztönzők (Dillman: *Total Design Method*). *Ökölszabály:* **50%** megfelelő, **60%** jó, **70%** nagyon jó (de a torzításmentesség fontosabb, mint a puszta százalék!).
2. **Személyes interjú:** Legmagasabb válaszadási arány (80–85% cél), kevesebb „nem tudom”, bonyolult szűrőkérdésekhez és kiegészítő megfigyeléshez kiváló. *Kérdezőbiztosi szabályok:* semleges, tiszta megjelenés; pontos szöveghűség; nyitott válaszok szó szerinti rögzítése; semleges **rákérdezés (*probing* – pl. „Hogyan érti ezt?”, „Van még más is?” vagy rövid csend)**; alapos betanítás, specifikációk készítése, próbainterjúk és folyamatos felügyelet.
3. **Telefonos és CATI (számítógéppel támogatott):** Gyorsabb, olcsóbb, biztonságosabb, központi kontroll (véletlen számhívás / *RDD* a titkosított számok miatt). Hátránya: könnyű letenni, telemarketing miatti bizalmatlanság, csökkenő válaszarány. *(Figyelj a „push poll” ál-kutatásokra!)*
4. **Online / Webes felmérések (és CAPI, CASI, CSAQ):** Rendkívül olcsó és gyors, de **komoly reprezentativitási probléma** az általános népességre (ideális viszont konkrét weboldal-látogatókra vagy teljes e-mail-listával rendelkező szervezetekre). *Online aranyszabályok:* max. 15 perc, egységes szóhasználat, világos határidő, kiválasztottság hangsúlyozása, eredmények megosztásának felajánlása.

### 9.4. Másodlagos elemzés (*Secondary Analysis*)
Mások által gyűjtött survey-adatok (pl. **General Social Survey – GSS**, adatarchívumok) újraelemzése saját kutatási kérdéshez, illetve több kutatás összegzése (**metaanalízis**). *Előnye:* olcsó, gyors, profi minta. *Hátránya:* érvényességi kompromisszum (nem pontosan úgy tették fel a kérdést, ahogy te szeretnéd).

---

## 10. fejezet: Kvalitatív terepkutatás

A kvalitatív terepkutatás lényege: **elmenni oda, ahol a társadalmi élet természetes közegében zajlik**, figyelni, részt venni és megérteni a folyamatokat, árnyalatokat (pl. Babbie hallgatóinak közterületi kísérlete: a szemét felszedése is negatív szankciót váltott ki a járókelőkből – ezt kérdőívvel sosem lehetett volna kimutatni!).

### 10.1. A kutató szerepe és viszonya az alanyokhoz
- **Szerepkontinuum:** *Teljes résztvevő* (rejtett kutatói kilét – etikai dilemma, de alacsonyabb **reaktivitás**, viszont a részvétel is befolyásolja az eseményeket!) $\leftrightarrow$ *Résztvevő megfigyelő* (nyílt kutatói szerep) $\leftrightarrow$ *Teljes megfigyelő* (külső szemlélő, pl. buszmegállóból figyeli a tilosban átkelést). Fred Davis: „Marslakó” (távolságtartó) vs. „Megtért” („bennszülötté válás” / *going native* veszélye).
- **Emic vs. Etic nézőpont:** Az *emic* a vizsgált csoport belső szemléletének átvétele (*szimbolikus realizmus* – tisztelet a hiedelmek iránt), az *etic* a külső, elemző távolság. A profi terepkutató képes váltogatni a kettőt, és tudatosan kezeli a **reflexivitást** (saját személye és a helyszín hogyan hat az eredményekre).

### 10.2. Hat kvalitatív terepkutatási paradigma
1. **Naturalizmus és etnográfia:** Részletes, pontos leírás a résztvevők saját szemszögéből (William Foote Whyte: *Street Corner Society*; Snow & Anderson: hajléktalanok identitásmunkája; modern változatai: *virtuális etnográfia*, *autoetnográfia*).
2. **Etnometodológia:** Nem a résztvevők történetét fogadja el valóságként, hanem a **hétköznapi értelemadás rejtett módszereit** vizsgálja (Garfinkel „szabályszegő” párbeszédei; Wieder: börtönkódex mint interakció-irányító eszköz).
3. **Megalapozott elmélet (*Grounded Theory*):** Tisztán induktív elméletépítés előzetes hipotézisek nélkül, szisztematikus összehasonlítással és **elméleti mintavétellel** (Strauss és Corbin 5 irányelve: gondolkodj összehasonlítóan, gyűjts több nézőpontot, rendszeresen lépj hátra, maradj szkeptikus, kövesd az eljárást – pl. romániai vásárlás vizsgálata a rendszerváltáskor).
4. **Esettanulmány és Kiterjesztett esettanulmány (*Extended Case Method*):** Egy vagy néhány eset mély vizsgálata. **Michael Burawoy** módszere a Grounded Theory ellentéte: a kutató **alapos elméleti felkészültséggel** lép terepre, kifejezetten a meglévő elméletek hibáit, „hézagait és elhallgatásait” keresve, hogy **továbbfejlessze** azokat (pl. Leslie Hurst tanár–diák alkudozása; Katherine Fox AIDS-prevenciós szervezet bürokratizálódása).
5. **Intézményi etnográfia (Dorothy Smith):** Alárendelt csoportok (pl. anyák, leszbikus diákok) hétköznapi tapasztalataiból kiindulva tárja fel a makroszintű intézményi hatalmi viszonyokat.
6. **Részvételi akciókutatás (PAR) és emancipációs kutatás:** A vizsgált (gyakran hátrányos helyzetű) közösség maga irányítja a kutatás célját és menetét, a kutató erőforrásként segíti őket (pl. **Xerox** munkáscsoportja 3,2 millió dollárt takarított meg és 180 állást mentett meg; Wyoming hallgatói módosították a jóléti törvényt; **Minga Peru** – gyerekeknek és nőknek adott rajzeszközök és fényképezőgépek).

### 10.3. A terepkutatás gyakorlati kivitelezése
- **Előkészület:** Szakirodalom (kivéve Grounded Theory), informátorok, belépési pont tudatos megválasztása (ha az egyetem vezetésén keresztül érkezel, az oktatók bizalmatlanok lehetnek!).
- **Kvalitatív mélyinterjú:** Rugalmas, iteratív „irányított beszélgetés”, nem merev kérdőív! *Kvale két metaforája:* „bányász” (adatot ás ki) vs. „utazó” (együtt fedezi fel a tájat). *Gyakorlati tippek:* a kutató beszéljen **5%-nál kevesebbet**; légy inkább érdeklődő, mint érdekes; használd az **aikido-elvet** (ne vágd el a beszélőt, hanem finoman tereld vissza a témára); vedd fel a **„társadalmilag elfogadható inkompetens”** (tanuló) szerepét. *Kvale 7 lépése:* tematizálás $\rightarrow$ tervezés $\rightarrow$ interjúzás $\rightarrow$ átírás $\rightarrow$ elemzés $\rightarrow$ ellenőrzés $\rightarrow$ jelentésírás.
- **Fókuszcsoport (12–15, ill. 7–12 fő):** Gyors, olcsó, a csoportdinamika váratlan szempontokat hoz felszínre (kiváló kérdőív-előkészítéshez is). *Veszélyei:* nehéz elemezni, profi moderátor kell, **csoportgondolkodás (*groupthink*)** és domináns résztvevők kordában tartása; mindig több csoportot tarts!
- **Megfigyelések rögzítése:** Soha ne bízz a memóriádban! **Többlépcsős jegyzetelés:** terepen diszkrét kulcsszavak $\rightarrow$ közvetlenül utána részletes, teljes leírás. Különítsd el világosan a **tényeket (megfigyelés)** és a saját **értelmezéseidet**! Írj le mindent (*aranyérc-analógia:* 1 tonna ércből csak 30 gramm arany lesz, mégis mindent ki kell bányászni!).

---

## 11. fejezet: Nem beavatkozó (non-reaktív) kutatás

Olyan módszerek, amelyek **nem befolyásolják a vizsgált jelenséget** (Eugene Webb klasszikusa: múzeumi kiállítások népszerűségét a padlólapok kopása vagy az üvegen lévő maszatok alapján mérni). Három fő formája:

### 11.1. Tartalomelemzés (*Content Analysis*)
Rögzített emberi kommunikációk (könyvek, cikkek, filmek, reklámok, dalszövegek, weboldalak, törvények) szisztematikus vizsgálata: *„Ki mit mond, kinek, miért, hogyan és milyen hatással?”* (pl. Ida B. Wells lincselés-elemzése; Gabriel Rossman: az anyavállalat filmjeit felülértékelik a tulajdonában álló újságok!).
- **Elemzési és megfigyelési egység tisztázása:** Lehet szó, bekezdés, cikk, reklámblokk vagy egész műsorsáv (pl. férfi termékek reklámjai és TV-erőszak kapcsolata: elemzési egység = reklám, megfigyelési egység = reklám + műsor).
- **Kódolás két szintje:**
  - **Manifeszt tartalom:** Látható, felszíni elemek számlálása (pl. hányszor szerepel a „szerelem” szó, vagy Carol Austernél a háztartási cserkészjelvények aránya 1913–1980 között). *Magas megbízhatóság, alacsonyabb validitás.*
  - **Latens tartalom:** A mögöttes jelentés, hangnem, kontextus értelmezése (pl. szoknyáról nadrágra váltás mint emancipáció). *Magas validitás, alacsonyabb megbízhatóság.* **A legjobb: mindkettőt kombinálni!**
- **Számlálás szabálya:** Mindig rögzítsd a **bázist** (összes vizsgált egység számát), ne csak a találatokat!
- **Kvalitatív tartalomelemzés és analitikus indukció:** Bruce Berg **negatív esetek tesztelése** (keresd az ellenpéldákat a hipotézisedhez, finomítsd az elméletet, adj legalább 3 példát minden állításhoz, vizsgáltasd felül külső szemmel, és közöld az ellentmondásokat! – ld. Charis Kubrin 632 gangsta rap dalszöveg elemzése).

### 11.2. Meglévő statisztikák elemzése (*Analyzing Existing Statistics*)
Kormányzati, nemzetközi (ENSZ, Világbank, KSH, *Statistical Abstract*) vagy civil statisztikák elemzése (eltér a másodlagos elemzéstől, mert itt már aggregált/feldolgozott statisztikákat használunk).
- *Klasszikus példa:* **Émile Durkheim – *Az öngyilkosság* (1897):** Tartományi statisztikák összehasonlításával bizonyította, hogy a protestáns térségekben magasabb az öngyilkossági ráta (az *anómia* és társadalmi integráció elmélete). Az **ökológiai tévedést** erős elméleti levezetéssel és többszörös replikációval (országon belüli tartományok összehasonlításával) mérsékelte.
- *Modern példa:* **Jeffrey Kentor (2001)** – 88 fejlődő ország Világbank-adatai alapján a külföldi tőkétől való függés növeli a jövedelmi egyenlőtlenséget.
- **Érvényességi és megbízhatósági csapdák:** Mivel nem mi gyűjtöttük az adatot, a definíciók nem mindig passzolnak (megoldás: logika + többszörös replikáció), és a hivatalos statisztikák maguk is torzíthatnak (pl. rendőrségi drogtartóztatási adatok sokszor inkább a politikai nyomást és a nyilvántartás számítógépesítését tükrözik, nem a valódi fogyasztást!).

### 11.3. Összehasonlító és történeti kutatás
Társadalmak és nagy folyamatok vizsgálata időben és kultúrák között (pl. **Max Weber:** *A protestáns etika és a kapitalizmus szelleme* – kálvinista predesztináció és hivatástudat mint a tőkefelhalmozás motorja, szemben Kína, India, Izrael vallásaival; **Robert Bellah:** *Tokugawa Religion* – japán szamuráj-etika és Singaku mozgalom; **Rodney Stark:** a korai kereszténység demográfiai növekedése).
- **Források és forráskritika:** Levéltárak, korabeli újságok, levelek (Thomas & Znaniecki), törvények, naplók. Mindig alkalmazz **korroborációt** (több független forrás összevetése) és szűrd ki a forrástorzítást (a középkori nemesek naplói nem a parasztok életét írják le!).
- **Elemzési eszközök:** Weber **Verstehen** (beleérző megértés) módszere és az **ideáltípusok** (pl. a tökéletes bürokrácia 5 jellemzője összehasonlítási alapként), valamint történeti idősorok statisztikai elemzése.

---

## 12. fejezet: Értékelő kutatás (Evaluation Research)

Az értékelő kutatás nem külön adatgyűjtési technika, hanem **alkalmazott kutatási cél**: annak meghatározása, hogy egy **társadalmi beavatkozás** (törvény, oktatási program, kampány, terápia) elérte-e a kitűzött célját. Típusai: *szükségletfelmérés, költség-haszon elemzés, monitorozás, programértékelés / kimenet-értékelés*.

### 12.1. A probléma és a mérés megfogalmazása („a mérhetetlen mérése”)
1. **Kimenetek (*outcomes / response variables*) pontosítása:** Előzetes megegyezés az érintettekkel arról, mi számít eredménynek (pl. *Twende na Wakati* tanzániai rádiós szappanopera hatásának mérésénél nem csak az önbevallásos felmérést nézték, hanem a klinikákon kiosztott óvszerek hatszoros növekedését is!).
2. **Kontextus mérése:** Egy munkaerőpiaci képzésnél figyelembe kell venni az országos munkanélküliség alakulását is.
3. **A beavatkozás (inger) mérése:** Nem elég tudni, ki került a programba – mérni kell a részvétel intenzitását és minőségét (pl. ki hány órát hagyott ki, vagy melyik terapeuta volt hatékonyabb).
4. **Célpopuláció és alcsoportok:** Kinek szól a program, és kiknél működik jobban (enyhe vs. súlyos esetek)?
5. **Siker/kudarc operacionalizálása:** Költség-haszon elemzés, alternatív programok versenyeztetése vagy előre rögzített küszöbértékek.

### 12.2. Értékelő elrendezések
- **Kísérleti elrendezés:** Randomizált kontrollcsoport (pl. új terápia vs. hagyományos terápia – etikai okokból ritkán vonható meg minden ellátás a kontrollcsoporttól).
- **Kvázi-kísérleti elrendezések** (amikor nincs mód randomizációra):
  - **Idősoros elrendezés (*time-series*):** Sok mérés a beavatkozás előtt ÉS után – kiszűri az érési trendeket és a ciklikus ingadozásokat (csak a beavatkozás pillanatában bekövetkező tartós törés igazol hatást!).
  - **Nem egyenértékű kontrollcsoport:** Hasonló jellemzőjű, meglévő összehasonlító csoport (pl. szomszédos iskola).
  - **Többszörös idősoros elrendezés:** Több idősor összevetése (pl. connecticuti gyorshajtás-szigorítás összevetve 4 szomszédos állammal; indiai falvak szervezeti képzése – ahol a kontrollfalvakban is látszott enyhe „fertőzési hatás”).
- **Kvalitatív értékelés (nélkülözhetetlen kiegészítés!):** Megmutatja, *miért* működik vagy bukik el egy program a gyakorlatban (Paul Steel példái: a terhes droghasználók a kisebb csecsemőfejet *könnyebb szülésként* értelmezték; az elterelési program miatt pedig többen szándékosan teherbe estek a büntetés elkerülésére!).

### 12.3. Való világbeli akadályok, Sabido-módszer és társadalmi indikátorok
- **Logisztikai pokol:** A programok valós életben futnak – alanyok lemorzsolódnak, a parancsnok más katonákat küld az előadásra, a börtönigazgató belenyúl a kísérleti csoportba.
- **Miért nem használják fel az eredményeket?** (1) Nem érthető a döntéshozók számára, (2) ütközik a mély hiedelmekkel (Nixon és a pornográfia-bizottság; „három csapás” törvény vs. Rand Corporation költség-haszon adatai), (3) sérti a szakmai/politikai érdekeket (a program gazdái védik az állásukat).
- **Sabido-módszertan (Entertainment-Education):** Előzetes kvalitatív és kvantitatív alapfelmérés $\rightarrow$ rádió/TV dráma (hagyományos, modern és *átmeneti* karakterekkel) $\rightarrow$ folyamatos fókuszcsoportos monitorozás $\rightarrow$ utólagos hatásvizsgálat.
- **Társadalmi indikátorok (*social indicators*):** Aggregált mutatók (csecsemőhalandóság, gyilkossági ráta – William Bailey adatai nem igazolták a halálbüntetés elrettentő hatását) és **számítógépes szimulációk** (Meadows-modellek) kockázatmentes hatásvizsgálathoz.
- **Értékelési etika:** Óriási a megrendelői nyomás (pl. gyógyszergyárak), és súlyos a tét (ld. a hírhedt **Tuskegee szifilisz-kísérlet**, ahol a penicillin felfedezése után is megtagadták a kezelést a résztvevőktől).

> [!TIP]
> **Gyakorlati műhely – III. Rész összefoglaló feladat:**
> 1. **Kérdőív-műhely (9. fej.):** Írj 6–8 kérdést a mesterprojektedhez (tartalmazzon legalább 1 Likert-mátrixot, 1 szűrőkérdést és 1 nyitott kérdést), majd ellenőrizd mindegyiket a 9 aranyszabály alapján!
> 2. **Terep-/Interjú-műhely (10. fej.):** Készíts egy 5 témakörből álló kvalitatív interjú-vezérfonalat (nyitó kérdéssel és semleges rákérdezésekkel), és végezz el egy 15 perces próbainterjút egy ismerősöddel!
> 3. **Trianguláció (11–12. fej.):** Nevezz meg 1 nem beavatkozó adatforrást (meglévő statisztika vagy tartalomelemzési anyag), amellyel ellenőrizheted a saját kérdőíves/interjús eredményeidet!

---

# IV. RÉSZ: ADATELEMZÉS ÉS KOMMUNIKÁCIÓ (13–15. fejezet + Függelékek)

## IV. Rész – Oktatási Útvonal

```mermaid
flowchart TD
    S4["Start: Összegyűjtött kvalitatív és/vagy kvantitatív adatok"] --> B4{"Adattípus"}
    B4 -- "Szöveg / Megfigyelés" --> L13["13. Modul: Kvalitatív elemzés (Kódolás, Memó, Fogalomtérkép, QDA)"]
    B4 -- "Számok / Kérdőív" --> L14["14. Modul: Kvantitatív elemzés (Kódkönyv, 1-, 2- és többváltozós)"]
    L13 --> G13["Gyakorlat 13: 3 szintű kódolás + Memó + Fogalomtérkép"]
    L14 --> G14["Gyakorlat 14: Kódkönyv + Kereszttábla + Diagnosztika"]
    G13 & G14 --> L15["15. Modul: Tudományos olvasás, Kutatási jelentés írása, Plágium-ellenőrzés"]
    L15 --> G15["Gyakorlat 15: Kész kutatási összefoglaló + Kritikai cikk-audit"]
    G15 --> END(["Kurzus Teljesítve: Önálló kutatói és kritikus adatfogyasztói kompetencia"])
```

| Lépés | Tanegység | Ajánlott idő | Tanulási cél | Gyakorlati kimenet |
| :--- | :--- | :--- | :--- | :--- |
| **4.1** | Kvalitatív adatelemzés | 3–4 óra | Szöveges adatokat nyílt, axiális és szelektív kódolással elemezni, memókat és fogalomtérképet készíteni. | Kódolt interjúrészlet + 2 memó + 1 fogalomtérkép |
| **4.2** | Kvantitatív adatelemzés | 4 óra | Kódkönyvet készíteni; helyes középértéket/szórást választani; 2- és 3-változós kereszttáblát szerkeszteni és olvasni. | Kódkönyv + százalékolt kereszttábla + értelmezés |
| **4.3** | Olvasás és írás (+ Függelékek) | 3 óra | Kritikusan értékelni szakirodalmat és webes forrásokat; plágiummentes, tiszta szerkezetű kutatási jelentést írni. | 2 oldalas Mini Kutatási Jelentés + Cikk-audit |

---

## 13. fejezet: Kvalitatív adatelemzés

A kvalitatív elemzés a megfigyelések **nem numerikus** vizsgálata a mögöttes jelentések és mintázatok feltárására – egyszerre tudomány és művészet.

### 13.1. Mintázatok keresése és elemzési stratégiák
**Lofland 6 szempontja mintázatok kereséséhez:** (1) *Gyakoriság*, (2) *Mérték/súlyosság*, (3) *Struktúra/típusok*, (4) *Folyamat/sorrend*, (5) *Okok*, (6) *Következmények*.

**Esetek közötti elemzés (*cross-case analysis* – Huberman & Miles):**
- **Változó-orientált elemzés:** Nomotetikus jellegű, kevés kulcsváltozó összefüggését nézi sok eseten.
- **Eset-orientált elemzés:** Idiografikus mélységben vizsgál egy teljes életutat (pl. Nynke továbbtanulási döntése), majd az ott felismert fogalmakat (anya végzettsége, baráti hatás) összeveti más esetekkel.

**Három kiemelt kvalitatív elemzési módszer:**
1. **Grounded Theory Módszer (GTM – állandó összehasonlítás 4 szakasza):** (1) Kategóriákhoz tartozó esetek összehasonlítása -> (2) Kategóriák és tulajdonságaik integrálása -> (3) Elmélet leszűkítése (lényegtelenek elhagyása, általánosítás) -> (4) Az elmélet megírása (maga az írás is az elemzés része!).
2. **Szemiotika (a jelek tudománya):** Milyen társadalmilag konstruált jelentések tapadnak jelekhez, tárgyakhoz, képekhez? (*Klasszikus példa:* **Erving Goffman – *Gender Advertisements*:** a reklámfotókon a férfiak feje szinte mindig magasabban van és aktív szerepben vannak – a kivételes esetek, pl. úrihölgy és szakács, bizonyítják, hogy a magasság a *társadalmi státusz* rejtett jele.)
3. **Beszélgetéselemzés (CA – *Conversation Analysis*):** Rendkívül pontos átiratok (minden „őő”, tizedmásodpercre mért szünet rögzítve) alapján tárja fel a társalgás rejtett szabályait és kontextuális jelentéseit (pl. HIV-klinikai tanácsadások elemzése).

### 13.2. A kvalitatív adatfeldolgozás 3 alapeszköze
1. **Kódolás:** Kvantitatív tartalomelemzéssel szemben itt a kódolási egység **rugalmas** (a *fogalom* a szervező elv: lehet 2 szó vagy 2 oldal is, egy szövegrész több kódot is kaphat). A GTM 3 lépcsője:
   - **Nyílt kódolás (*open coding*):** A szöveg apró részekre bontása, elsődleges fogalmak címkézése (pl. „Professzor”, „Házi feladat”, „Osztályzás”).
   - **Axiális kódolás (*axial coding*):** Az alapfogalmak újrarendezése magasabb, elemzőbb kategóriákba (pl. „Igazságosság érzékelése”, „Hatalmi viszonyok”).
   - **Szelektív kódolás (*selective coding*):** A központi, mindent összefogó fő kategória azonosítása (pl. „Oktató–hallgató viszony”).
2. **Memóírás (*memoing* – folyamatosan, elemzés közben!):**
   - *Kódjegyzetek:* pontosan mit jelent egy-egy kód.
   - *Elméleti jegyzetek:* felmerülő összefüggések, dimenziók, hipotézisek (egy memó = egy fő gondolat).
   - *Operatív jegyzetek:* módszertani tapasztalatok, mire kell figyelni a következő interjún.
3. **Fogalomtérképezés (*concept mapping*):** A fogalmak és kapcsolataik vizuális lerajzolása.

### 13.3. Számítógépes támogatás (QDA) és etika
- Alapszinten egy **táblázatkezelő (Excel)** is használható (sorok = idézetek, oszlopok = kódok „X” jelöléssel, szűréssel – ld. Leviticus-példa).
- Profi **QDA szoftverek** (NVivo, ATLAS.ti, MAXQDA, NUD*IST): hierarchikus **fa-csomópontok (*tree nodes*)** és szabad csomópontok (*free nodes*), **kódolási sávok (*coding stripes*)**, demográfiai **attribútumok** hozzárendelése és célzott lekérdezések (ld. Sandrine Zerbib 30 női filmrendező interjújának NVivo-elemzése).
- **Etikai kulcskérdések:** (1) Szubjektív elfogultság tudatos kontrollja és szakmai lektorálás; (2) **személyazonosság védelme** (álnevek, beazonosítható részletek – pl. pontos beosztás, életkor – elmosása).

---

## 14. fejezet: Kvantitatív adatelemzés

### 14.1. Számszerűsítés, kódkönyv és adatbevitel
- **Kódolási kategóriák:** Legyenek kimerítőek és kölcsönösen kizáróak. Használj meglévő sztenderd rendszert, ha van (pl. foglalkozási kódok), és **mindig részletesebben kódolj**, mint amennyit elemezni tervezel! (Ha több kódoló dolgozik, előre teszteld az egyetértésüket közös próbakódolással.)
- **Kódkönyv (*codebook*):** Az adatok „használati utasítása”. Tartalmazza: (1) rövid változónév (pl. `POLVIEWS`), (2) a pontos kérdésszöveg, (3) attribútumok listája, (4) az attribútumokhoz rendelt számkódok (pl. `1` = Nagyon liberális ... `8` = Nem tudja, `9` = Nincs válasz).

### 14.2. Egyváltozós elemzés (*Univariate Analysis*) – Leírás
1. **Gyakorisági eloszlás:** Nyers darabszám, teljes százalék, **érvényes százalék (*valid percent* – hiányzó adatok nélkül!)**, kumulatív százalék + oszlopdiagram.
2. **Középértékek (*Central Tendency*):**
   - **Módusz:** Leggyakoribb érték (nominális adatoknál csak ez értelmes!).
   - **Medián:** A sorba rendezett adatok középső értéke (páros elemszámnál a két középső átlaga). **Kiugró értékekre érzéketlen!** *(Redmond-példa: Bill Gates miatt az átlagos vagyon >1 millió dollár, miközben a medián ad valós képet a lakókról!)*
   - **Számtani átlag (*Mean*):** Összeg osztva az elemszámmal (csak intervallum/arányszintű, folytonos adatoknál, és érzékeny a szélső értékekre!).
3. **Szóródás (*Dispersion*):** Megmutatja, mennyire tömörülnek vagy szóródnak az adatok az átlag körül:
   - **Terjedelem (*Range*):** Legnagyobb és legkisebb érték közötti távolság.
   - **Szórás (*Standard Deviation*):** Normális eloszlásnál az esetek ~68%-a az átlag $\pm 1$ szórásán, 95%-a $\pm 2$ szórásán belül esik. (Kicsi szórás = kiegyensúlyozott teljesítmény, pl. profi golfozó; nagy szórás = ingadozó teljesítmény, pl. amatőr.)
   - **Interkvartilis terjedelem:** A középső 50% terjedelme.

### 14.3. Alcsoport-összehasonlítás és táblázat-tisztítás
- **Kategóriák összevonása (*collapsing*):** Ha túl sok apró kategória fedi el a mintázatot (pl. „nagyon jó” + „jó” összevonása „jó vagy jobb” kategóriába), összevonással tisztább képet kapunk – *de vigyázz, ne hagyd ki a szélső kategóriákat olvasáskor!*
- **„Nem tudom” válaszok kezelése:** Ha országonként vagy csoportonként eltérő a „nem tudom” arány (pl. USA 10%, Japán 41%), érdemes kiszámolni a véleménnyel rendelkezők közötti arányt is:
  $$\text{Új százalék} = \frac{\text{Eredeti százalék}}{1 - \text{„Nem tudom” arány}}$$
  *(Pl. $48\% / 0{,}74 = 65\%$.)* A legtisztább, ha mindkét nézetet bemutatod!
- **Kvantitatív ellenőrzés kvalitatív kutatásban:** David Silverman orvos–beteg vizsgálatában a kvalitatív benyomást („a magánklinikán hosszabb a vizit”) az alcsoportos számadatok finomították: azonos orvosnál, *új betegeknél* valójában az állami NHS-ben volt hosszabb a konzultáció!

### 14.4. Kétváltozós és többváltozós elemzés, Szociológiai diagnosztika
**A kereszttábla (*contingency table*) szerkesztésének és olvasásának 3 aranyszabálya:**
1. Oszd fel az eseteket a **független változó** (ok) attribútumai szerint (ezek adják a 100%-os bázisokat!).
2. Írd le mindegyik alcsoportot a **függő változó** (hatás) százalékos megoszlásával.
3. **Olvasási szabály:**
   - **Ha a táblázat oszlopban ad ki 100%-ot (*percentage down*), akkor SORBAN (vízszintesen) olvasd és hasonlítsd össze!**
   - **Ha a táblázat sorban ad ki 100%-ot (*percentage across*), akkor OSZLOPBAN (függőlegesen) olvasd!**
   - *(Soha ne egyetlen oszlopon belül vonj le oksági következtetést – mindig az alcsoportokat hasonlítsd össze!)*

**Táblázat-formázás 5 szabálya:** (1) Beszédes cím, (2) változók eredeti tartalma/kérdése, (3) világos kategórianevek, (4) a 100%-os bázis nyers elemszámának ($N$) megadása (hogy az olvasó újraszámolhassa!), (5) hiányzó esetek számának feltüntetése.

**Többváltozós elemzés és Szociológiai diagnosztika:**
Egyszerre 2 vagy több független változó hatását vizsgáljuk a függő változóra, hogy kiszűrjük a rejtett magyarázatokat és teszteljük a társadalmi egyenlőtlenségeket!
- *Példa 1 (Vallásosság, Nem, Életkor – 2004 GSS):* 40 év alatt a férfiak 16%-a, a nők 24%-a; 40 év felett a férfiak 26%-a, a nők 35%-a jár heti szinten templomba $\rightarrow$ a nem és az életkor **egymástól függetlenül és kumulatívan** is hat!
- *Példa 2 (Szociológiai diagnosztika – Bérkülönbség):* Ha ellenőrizzük a munkahelyen töltött időt és az iskolai végzettséget, kiderül, hogy **minden egyes végzettségi és szolgálati szinten** a nők kevesebbet keresnek a férfiaknál (10+ év tapasztalattal rendelkező nők is kevesebbet kerestek, mint a <2 éve dolgozó férfiak!). 21 magyarázó változó együttes kontrollja a bérkülönbség 60%-át magyarázta meg, a maradék 40% nem magyarázható ezekkel (diszkrimináció/egyéb tényezők). Ugyanezzel a logikával vizsgálható a banki hitelbírálat diszkriminációja is (csőd és fedezet kontrollálásával).

> [!TIP]
> **Gyakorlati műhely – 14. fejezet (Gyors számítási feladat):**
> Adatok egy felmérésből: 150 demokrata támogatja a minimálbér emelését, 50 ellenzi; 100 republikánus támogatja, 300 ellenzi.
> 1. Melyik a független és melyik a függő változó?
> 2. Készíts oszlopban 100%-os kereszttáblát (bázisszámokkal)! *(Ellenőrzés: demokraták 75% támogató [$N=200$], republikánusok 25% támogató [$N=400$].)*
> 3. Írj egy 2 mondatos szakszerű szöveges értelmezést!

---

## 15. fejezet: Társadalomkutatás olvasása és írása (+ Függelékek)

A legjobban megtervezett kutatás is értéktelen, ha nem tudod érthetően kommunikálni, vagy ha nem tudod kritikusan olvasni mások kutatásait.

### 15.1. Szakirodalom-kutatás és a hatékony olvasás 6 lépése
- **Keresés:** Kulcsfogalmak vagy célpopuláció alapján könyvtári adatbázisokban (ld. A függelék: *Sociological Abstracts*, ERIC, egyetemi katalógusok) + **idézet-hólabda technika** (egy jó cikk irodalomjegyzékéből visszakövetni a mag-hivatkozásokat).
- **Hogyan olvass tudományos cikket (NEM úgy, mint egy krimit!):**
  1. Olvasd el az **absztraktot** (cél, módszer, fő eredmények – előre megmondja a „csattanót”).
  2. Ugorj a **következtetésekhez / összefoglaláshoz**, és írd fel a felmerülő kérdéseidet.
  3. **Fusd át** a címsorokat, táblázatokat, ábrákat.
  4. **Olvasd el alaposan** az egész cikket, jegyzetelj.
  5. **Fusd át még egyszer gyorsan**, hogy lásd a nagy egészet („az erdőt a fák után”).
  6. **Magyarázd el valakinek**, aki nem szakmabeli – ha érthetően megy, tényleg érted! *(Könyvnél/monográfiánál ugyanez: előszó + 1. fejezet -> fejezetenként nyitó/záró bekezdés.)*

### 15.2. Kutatási jelentések és webes források kritikai ellenőrzőlistája
**Minden tanulmány olvasásakor tedd fel ezt a 8 kulcskérdést:**
1. *Elmélet:* Milyen paradigma/elmélet vezeti? Elfogult-e a módszerválasztás?
2. *Tervezés:* Ki finanszírozta? Mi az elemzési egység (van-e ökológiai tévedés)? Keresztmetszeti adatból tesz-e időbeli állítást?
3. *Mérés:* Pontosak a dimenziók és indikátorok? Megbízható és érvényes?
4. *Mintavétel:* Mi volt a mintavételi keret? Mekkora a minta, a válaszadási arány és a hibahatár?
5. *Kísérlet / Survey:* Volt kontrollcsoport és randomizáció? Mi volt a kérdések **pontos szó szerinti** szövege? Voltak-e torzító/kettős csövű kérdések?
6. *Terep / Tartalom:* Hogyan hatott a kutató jelenléte? Keresett-e cáfoló eseteket?
7. *Elemzés:* Kontrollálták a lehetséges 3. (látszólagos) változókat? Nem keverték össze a **statisztikai szignifikanciát** a **tartalmi (gyakorlati) jelentőséggel**?
8. *Közlés:* Őszintén beszámol-e a korlátokról és hibákról?

**Webes források megbízhatóságának 7 szűrője:** (1) Ki a szerző/szervezet? (2) Érdekképviseleti/propaganda oldal-e? (3) Vannak-e pontos forrás- és módszertani hivatkozások? (4) Frissek-e az adatok? (5) Hivatalos kormányzati/statisztikai forrás-e? (6) Egyetemi/kutatóintézeti (lektorált) oldal-e? (7) **Keresztellenőrzés:** megerősíti-e több független forrás? *(Mindig keress idézőjellel pontos kifejezésekre, és hivatkozz URL-lel + letöltési dátummal!)*

### 15.3. Kutatási jelentés írása és a plágium elkerülése
> **Aranyszabály:** „Mondd el, mit fogsz elmondani; mondd el; majd mondd el, mit mondtál!” (Kommunikálni írsz, nem lenyűgözni – Strunk & White: *The Elements of Style*.)

**A klasszikus kutatási jelentés (folyóiratcikk / szakdolgozat) felépítése:**
1. **Cél és áttekintés (Absztrakt):** A kutatás célja, módszere és fő megállapításai röviden.
2. **Szakirodalmi áttekintés:** Hol illeszkedik a kutatás a meglévő tudásba (csak a releváns művekre fókuszálva, viták és hiányosságok bemutatása).
3. **Kutatástervezés és végrehajtás:** Populáció, mintavételi keret, minta, adatgyűjtés, válaszadási arány, feldolgozás – olyan részletességgel, hogy **replikálható** legyen!
4. **Elemzés és értelmezés:** A táblázatokat/ábrákat **integráld a szövegbe** (ne csak a függelékbe dobd!): (1) mondd el, miért mutatod a táblázatot, (2) mutasd be, (3) értelmezd! Kvantitatív adatoknál tedd lehetővé az újraszámolást; kvalitatív elemzésnél mutasd be az ellentmondó eseteket is!
5. **Összegzés és következtetések:** Fő eredmények, korlátok vállalása, konkrét javaslatok jövőbeli kutatásokra (kerüld az üres „további kutatás szükséges” közhelyet!).

> [!CAUTION]
> **A plágium 3 tilalma (szellemi lopás – akár szándékos, akár véletlen!):**
> 1. **Tilos** más pontos szavait idézőjel és pontos forrásmegjelölés nélkül átvenni.
> 2. **Tilos** más szövegét átfogalmazva/átszerkesztve sajátként feltüntetni.
> 3. **Tilos** más eredeti gondolatát teljesen saját szavakkal, de hivatkozás nélkül közölni!  
> **Etikai bónusz:** Olvasáskor és íráskor is kerüld a „mazsolázást” (*cherry picking* – csak a saját nézetedet igazoló források kigyűjtését)!

### 15.4. A Függelékek (A–E) gyakorlati használata
- **A függelék (Könyvtárhasználat):** Kérj segítséget szaktájékoztató könyvtárostól; használd a tárgyszavas keresést és a könyvtárközi kölcsönzést.
- **B függelék (Véletlen számok táblázata):** Egyszerű véletlen mintavételhez: számozd meg a listát $\rightarrow$ válassz annyi számjegyet, ahány jegyű a populáció $\rightarrow$ válassz rögzített haladási irányt és véletlen kezdőpontot $\rightarrow$ tartományon kívüli és ismétlődő számokat ugorj át!
- **C és D függelék (Khi-négyzet és Normális görbe):** Statisztikai szignifikancia-tesztekhez és valószínűségi területek meghatározásához.
- **E függelék (Becsült mintavételi hiba táblázat):** Azonnal leolvasható 95%-os hibahatár mintaméret ($n = 100\text{–}2000$) és megoszlás (50/50 – 90/10) szerint (pl. $n=1000$, 50/50 megoszlásnál $\pm 3{,}2\%$; 90/10 megoszlásnál $\pm 1{,}9\%$).

---

# ZÁRÓ GYAKORLATI ESZKÖZTÁR: 12 PONTOS KUTATÁSI GYORSTESZT

Mielőtt bármilyen valódi kutatást (szakdolgozatot, céges felmérést, piackutatást vagy programértékelést) elindítasz, pipáld ki mind a 12 pontot:

- [ ] **1. Cél:** Tisztázott, hogy feltáró, leíró, magyarázó vagy értékelő a kutatás?
- [ ] **2. Elmélet/Paradigma:** Tudatosítottam a saját szemüvegemet, és megfogalmaztam (ha deduktív) cáfolható hipotéziseket?
- [ ] **3. Etika:** Biztosított az önkéntesség, a károkozás tilalma, a tájékozott beleegyezés és az anonimitás/bizalmasság pontos megkülönböztetése?
- [ ] **4. Elemzési egység:** Pontosan illeszkedik az elemzési egység a következtetéseimhez (nincs ökológiai tévedés)?
- [ ] **5. Idődimenzió:** Megfelel a keresztmetszeti vagy longitudinális elrendezés a kérdésemnek?
- [ ] **6. Mérés:** A fő fogalmak dimenzióit és indikátorait kimerítő, kölcsönösen kizáró kategóriákkal, a lehető legmagasabb mérési szinten operacionalizáltam?
- [ ] **7. Minőség:** Van tervem a megbízhatóság és érvényesség ellenőrzésére (lehetőleg több indikátorral / indexszel / skálával)?
- [ ] **8. Mintavétel:** Megfelel a mintavételi keret a célpopulációnak, és világos, általánosítható-e az eredmény?
- [ ] **9. Eszközteszt:** Előteszteltem (*pretest*) a kérdőívet / interjúvázlatot / kódolólapot?
- [ ] **10. Trianguláció:** Kombinálok-e legalább két módszert vagy kvantitatív és kvalitatív nézőpontot?
- [ ] **11. Elemzés:** Készült kódkönyv / kódolási stratégia, és kontrollálom-e a lehetséges 3. (látszólagos) változókat?
- [ ] **12. Kommunikáció:** Teljesen plágiummentes, újraszámolható/replikálható, és őszintén bemutatja a korlátokat és negatív eredményeket is?
