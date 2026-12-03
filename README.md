# Társadalomkutatás Akadémia (Social Research Academy)

Gyakorlatorientált, interaktív, **háromnyelvű (HU / EN / 中文)** társadalomkutatási oktatási alkalmazás és teljes tananyagcsomag **Earl Babbie – *The Basics of Social Research* (4. kiadás)** alapján.

## Élő online elérés (GitHub Pages)

- **Magyar (HU):** https://ngdgabi.github.io/social-research-academy/
- **English (EN):** https://ngdgabi.github.io/social-research-academy/index.en.html
- **简体中文 (ZH):** https://ngdgabi.github.io/social-research-academy/index.zh.html
- **NGD Study Academy (összes kurzus):** https://ngdgabi.github.io/ngd-study-academy/

## Tartalom és modulok

- **4 Rész, 15 Fejezet + A–E Függelékek** teljes, részletes magyar nyelvű feldolgozással és részenkénti **oktatási útvonalakkal**.
- **4 Interaktív Módszertani Labor:**
  1. Mintavételi hiba és 95%-os konfidenciaintervallum kalkulátor ($s = \sqrt{(P \times Q)/n}$)
  2. Szociológiai diagnosztika & 2-/3-változós kereszttábla labor
  3. Interaktív Kérdőív-klinika
  4. Módszerválasztó Döntési Mátrix
- **Capstone Záróprojekt Munkafüzet:** Teljesen kidolgozott mintamegoldás (*Távmunka, elköteleződés és kiégés*) + automatikusan mentődő, Markdownba exportálható saját munkalap (B, C és saját téma indítókkal).
- **Önellenőrző Kvízek és Esettanulmányok:** 24 interaktív kérdés azonnali magyarázattal és 80%-os továbblépési küszöbbel + 4 módszertani esettanulmány.
- **Oktatói Kézikönyv & 14 Hetes Tematika:** Flipped classroom és önálló tanulási ütemterv, 4 perc-pontos 90 perces műhely-óraterv és interaktív 100 pontos értékelési rubrika.
- **12 Pontos Kutatás Előtti Gyorsteszt:** Interaktív ellenőrzőlista (`localStorage` mentéssel).
- **v2.0 Vizuális, Videós, Példatári & Mobil Frissítés (HU / EN / 中文):**
  - **6 Animált 1 Perces Magyarázó Videó (Micro-Videos):** Jelenetenkénti animált ábrákkal, szinkronizált feliratokkal és választható böngészős hangalámondással (`hu-HU` / `en-US` / `zh-CN`).
  - **8 Vizuális Fogalmi Ábra (Inline SVG):** Wallace tudományköre, elemzési egységek & ökológiai tévedés, idődimenziók, céltábla (megbízhatóság vs. érvényesség), 4 mérési szint lépcsője, 95%-os konfidenciaintervallum, klasszikus kísérlet (`R → O1 → X → O2`) és látszólagos korreláció (`Z → X, Z → Y`).
  - **30 Mindennapi Gyakorlati Példa:** Mind a 15 fejezetben 2–2 életszerű, mai példa és módszertani tanulság 3 nyelven.
  - **Pontos Alfejezet-ugrás Kvízekből & Esettanulmányokból:** A válaszmagyarázat közvetlenül a releváns `§X.Y` alfejezetre ugrik kiemeléssel + „Vissza a kvízhez” gombbal.
  - **28 Alapfogalmas Háromnyelvű Szótár (HU · EN · 中文) & Szakmai Kínai Terminológia-finomítás** (华夏出版社 *社会研究方法* standard kifejezésekkel).
  - **Okostelefon-optimalizált Felület:** Mobil keresősáv, háttér-érintéssel záródó menü, görgethető táblázatok, 40+ px érintési felületek és lebegő „↑ Elejére” gomb.

## Forrásdokumentumok (Markdown)

A teljes tananyagcsomag önálló Markdown dokumentumként is megtalálható a `docs/` mappában:
- `docs/tarsadalomkutatas_oktatasi_anyag.md`
- `docs/capstone_projekt_munkafuzet.md`
- `docs/onellenorzo_kvizek_es_esettanulmanyok.md`
- `docs/oktatoi_tematika_es_oratervek.md`

## Helyi indítás

```bash
python3 -m http.server 4216 --bind 127.0.0.1
```

Majd nyisd meg böngészőben: `http://127.0.0.1:4216/`
