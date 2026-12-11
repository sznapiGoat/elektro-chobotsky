# DESIGN.md: Miroslav Chobotský, elektroinstalace

Styl: Řemeslo (web-starter/design/styly/remeslo.md)
Cíl webu: aby volali, druhá cesta poptávkový formulář
Hlavní CTA: „606 145 684“ → tel:+420606145684
Pro koho: majitel domu, provozovny nebo správce budovy ve Středočeském kraji, většinou z mobilu. Do 10 s chce vědět, jestli dělá jeho obor a jeho okolí, a mít po ruce telefon.

## Jedna věta o vzhledu
Technický list a štítek rozvaděče: teplý papír, skoro černý text, signální červená jen na telefonu a hlavním tlačítku, fotky z vlastních zakázek místo stocku.

## Barvy (tailwind.config.ts)
- paper: #F4F4F1: pozadí
- paper.200: #EAEAE4: střídání sekcí, patička
- ink: #10141A: text, zástin hero
- ink.700: #3A424B: odstavce
- ink.500 / ink.300: #59626D / #5F6873: popisky (min. 4.5:1 i na paper.200)
- steel: #2E4F6E: jediná tmavá plocha, kontaktní pruh na konci stránky
- signal: #C0342B: JEN telefon v hero, hlavní tlačítko, lišta Zavolat, podtržení a hover
- line: rgba(16, 20, 26, 0.14), strong 0.26: hairline linky
Odkud barvy jsou: paleta Řemesla z web-starter/template, červená ze štítků rozvaděčů.

## Písmo (app/layout.tsx, vždy latin-ext)
- Display: Gabarito 600: nadpisy, grotesk s charakterem, drží i velký hero
- Text: Public Sans, min. 16 px
- Mono: IBM Plex Mono: telefon, čísla dokladů, normy

Škála nadpisů: hero 40 / 56 / 72 px, H1 podstránek 40 / 56, nadpis sekce `.h-section` 32 / 40, podnadpis 24.

## Tvary
- Zaoblení: 0 px všude
- Stíny: žádné
- Linky: hairline 1 px, token line

## Hero
- Obsah: přehrávač 5 fotek ze zakázek + H1 „Elektroinstalace, hromosvody a revize“ + telefon
- Zástin: ink jen pod textem vlevo, nahoře a dole, pravá část fotky čistá
- Fotky v hero se na úvodní stránce dál neopakují

## Sekce úvodní stránky
1. Hero: přehrávač, H1, telefon
2. Co děláme: seznam oborů v řádcích, ne karty
3. Co je v rozvaděči: popsaná fotka (podpis projektu)
4. Z realizací: pás 6 fotek, jiné než v hero
5. Oprávnění: tabulka dokladů
6. Kde jsme pracovali: výčet referencí
7. Kontaktní pruh: steel, velký telefon

## Pohyb (web-starter/design/motion.md)
- Wow efekt: žádný
- Nástup hero (CSS), Reveal jednou na sekci, hover, stisk `.press` (scale 0.97, 150 ms)

## Podpis
Popsaná fotografie rozvaděče s čísly. Jedna, ne tři.

## Zakázáno navíc pro tento projekt
- Šedý závoj přes celou fotku v hero
- Stejná fotka dvakrát na jedné stránce
