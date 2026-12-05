# Masterprompt – Website „Galería Bolós“

> **Abschnitt 14 (Design-Regeln, Stil, Lesbarkeit, Bildinszenierung) hat Vorrang vor allen anderen Abschnitten.** Kollidierende Stellen in den Abschnitten 4–13 sind bereits angepasst.
>
> Diesen Prompt komplett in Cursor (Agent-Modus) einfügen. Arbeite die Phasen **nacheinander** ab und warte nach jeder Phase auf mein OK.
> **Nutze den SEO-Skill** für alles, was Meta, strukturierte Daten, Sitemap, Performance und Inhalte betrifft.

---

## 0. Rolle & Arbeitsweise

Du bist Senior Frontend Engineer und Editorial Web Designer. Du baust eine schnelle, zugängliche, SEO-starke Galerie-Website mit **Astro + Svelte**. Grundsatz: **so viel Vanilla wie möglich** – HTML, CSS, JS. Svelte nur dort, wo echter interaktiver Zustand nötig ist (Islands). Kein Tailwind, kein UI-Kit, keine Animations-Library (kein GSAP, Lenis, Swiper, Framer), kein jQuery.

Vor jedem größeren Schritt: kurz Plan nennen, dann umsetzen. Keine halbfertige Logik.

---

## 1. Kunde & Marke (Fakten – nichts dazuerfinden)

- **Name:** Galería Bolós
- **Claim:** CARIBBEAN ART. CRAFT. DESIGN
- **Positionierung:** A curated selection of the finest art & craft from the island.
- **Ort:** Zona Colonial, Santo Domingo, Dominikanische Republik (UNESCO-Weltkulturerbe)
- **Versand:** Worldwide Shipping

**Was die Galerie ist** (Quelle: visitdominicanrepublic.com/art-culture/galeria-bolos/):
- Drei Dinge in einem: **Galerie für zeitgenössische Kunst, Möbelstudio und Kunsthandwerk-Laden**.
- Ein Treffpunkt **haitianischer und dominikanischer Kunst** – die Idee dahinter: Verbindung und Frieden zwischen beiden Seiten der Insel (Hispaniola).
- Sitz: Kolonialvilla aus den frühen 1900ern, weiße Fassade, Säuleneingang, ca. 3,6 m hohe Decken, üppiger Innengarten.
- **Manuel Bolós** (Inhaber/Gründer): sucht seit über 20 Jahren Kunst in Haiti und bringt sie in die DomRep. Familiengeschichte: zwei Brüder in der Kolonialzeit – einer blieb auf der spanischen Seite (**Bolós**), einer ging auf die französische Seite (**Boulos**, bekannte Familie in Port-au-Prince). Diese Geschichte ist der emotionale Kern der Marke.
- **Über 200 Werke**, viele bekannte zeitgenössische haitianische Künstler. Erwähnt: **Gérard Fortuné** (naive Malerei), **Adalberto Noble** (dominikanisch). Kunsthistorischer Kontext: Philomé und Sénèque Obin als Pioniere der haitianischen naiven Malerei.
- **Studio Santa Barbara**: hauseigenes Designstudio. Unikat-Möbel aus recyceltem Holz (Bänke, Beistelltische, Tabletts). Das Holz stammt von bemalten Schildern haitianischer **Tap-Tap-Taxis**.
- **Holzfische**: die beliebtesten Stücke des Studios, in der Upcycling-Tradition von **Atis Rezistans** (haitianisches Künstlerkollektiv, ca. 20 Jahre Zusammenarbeit). 2019 überreichte das dominikanische Tourismusministerium ein Fisch-Design an **Papst Franziskus**.
- Weiteres Kunsthandwerk: gehämmerte Metallkunst aus **Croix-des-Bouquets** (Haiti), Holzkreuze im Studio-Santa-Barbara-Stil, **Pappmaché** von **José Carreto** (Tiermasken, Flamingo-Buchstützen, Kolibri-Mobiles), Schmuck, Taschen, Bücher. Breite Preisspanne.
- **Team:** Manuel Bolós (Inhaber), **Theresa** (Managerin) – Nachname, Schreibweise, Foto und Bio als `TODO`.

Adresse, Öffnungszeiten, Telefon, E-Mail, WhatsApp, Social-Links kommen aus `src/data/site.ts` – **dort Platzhalter mit `TODO:` eintragen, nichts erfinden**.

**Sprache der Seite:** Englisch Standard (`/`), Spanisch zweite Sprache (`/es/`), Astro i18n Routing. Inhalte pro Sprache in Content Collections.

---

## 2. Bildmaterial & visuelle DNA aus dem echten Ort

Echte Fotos der Galerie liegen bei (`galeria-bolos-fotos.zip`) → nach `src/assets/images/space/` kopieren:

| Datei | Motiv |
|---|---|
| `galeria-bolos-entrance-zona-colonial.jpg` | Eingang: weiße Wand, kubistisch-bunte Gemälde links und rechts, Blick in den Raum, Kieselstein-/Ziegelboden |
| `galeria-bolos-arch-view-fish-room.jpg` | Blick durch einen **Rundbogen aus freigelegtem Ziegel** in den Fisch-Raum, links Innenhof mit Palmen |
| `galeria-bolos-fish-wall-studio-santa-barbara.jpg` | Wand mit Holz- und Metallfischen, Landschaftsgemälde, Tablett aus recyceltem Holz, Zementfliesen |
| `galeria-bolos-room-paintings-jewelry.jpg` | Schmaler Raum, Gemälde, Schmuck, Schrank aus recyceltem Holz, abgeplatzte Decke |
| `galeria-bolos-naive-painting-craft-shelf.jpg` | Naives Dschungel-Gemälde über Regal mit bunten Figuren und Katzen, Dreiecks-Fliesenboden |
| `galeria-bolos-papier-mache-mask-garden.jpg` | Pappmaché-Maske mit Hörnern, Palmen, Blume aus bemaltem Metall |

Alle Fotos sind **Hochformat 3:4 (1932×2576)** → Layouts müssen mit Hochformaten glänzen; Querformate per `object-fit: cover` + gezielter `object-position` zuschneiden. Für Werk-Bilder Platzhalter in echten Seitenverhältnissen nutzen und mit `TODO: replace` markieren.

**Visuelle DNA – daraus das Design ableiten:**
- **Weiß gekalkte Wände** → die Website ist die weiße Wand. Kühles Kalkweiß (kein Creme), die Kunst bringt die Farbe.
- **Zementfliesen** (mosaicos hidráulicos: Blüten, Sterne, Dreiecke in Ocker, Rostrot, Schiefergrau) → als dezentes **SVG-Muster-Motiv** nachbauen (eigene Vektor-Interpretation, keine Fotokopie): für Section-Trenner, Hover-Flächen, Loader, Footer-Band, 404.
- **Rundbögen / Ziegel** → **Bogenform als Bildmaske** (`clip-path` / `mask` mit Bogen-Shape) als wiederkehrendes Gestaltungselement.
- **Tap-Tap-Bemalung (Kobalt), Palmen-Grün, Fliesen-Ocker** → Akzentfarben ableiten. Der Ziegel lebt nur in den Fotos und in der Bogenform, Terrakotta ist keine UI-Farbe.
- **Fische** → spielerisches Leitmotiv (z. B. Cursor-Label, Scroll-Indikator, Fisch-Schwarm-Animation auf der Landing).

---

## 3. Tech-Stack (fix)

- **Astro** (aktuell stabil), `output: 'static'`, `prefetch` aktiviert
- **@astrojs/svelte** (Svelte 5, Runes) – nur Islands
- **@astrojs/sitemap**
- **astro:assets** (`<Image />`, `<Picture />`) – AVIF + WebP, `widths` + `sizes` immer gesetzt
- **Content Collections** mit Zod-Schemas
- **Vanilla CSS:** `tokens.css` (Custom Properties), `global.css`, sonst scoped `<style>`. Moderne CSS-Features: `clamp()`, Container Queries, `:has()`, Subgrid, Logical Properties, `aspect-ratio`, `@property`, CSS Nesting, **Scroll-Driven Animations** (`animation-timeline: view()/scroll()`) mit `@supports`-Fallback, **View Transitions** (Astro `<ClientRouter />` + `transition:name`), Popover API, `<dialog>`
- **Vanilla JS** in Astro-`<script>`s (IntersectionObserver, Pointer Events, `requestAnimationFrame`)
- **Fonts:** self-hosted via `@fontsource-variable/bricolage-grotesque` (Display) und `@fontsource-variable/hanken-grotesk` (Text/UI), `font-display: swap`, Display-Schrift preloaden
- TypeScript strict, Prettier, ESLint (astro + svelte)

### Projektstruktur

```
src/
  assets/images/space/      # echte Galerie-Fotos
  assets/images/works/      # Werkfotos (Platzhalter)
  assets/images/people/     # Manuel, Theresa, Künstler (Platzhalter)
  components/
    layout/                 # Header, Footer, MenuOverlay, SkipLink, LangSwitch
    editorial/              # Bild-Layouts (Abschnitt 6)
    landing/                # Landing-Sections (Abschnitt 5)
    motifs/                 # TilePattern.svg-Komponenten, ArchMask, Fish
    ui/                     # Button, Tag, Caption
    islands/                # *.svelte – nur interaktiv
  content/
    works/  artists/  team/  impressions/
  data/site.ts              # Kontakt, Social, Öffnungszeiten (TODO)
  i18n/                     # ui-Strings en/es
  layouts/BaseLayout.astro
  pages/
  styles/tokens.css, global.css
  utils/seo.ts              # JSON-LD-Builder
```

---

## 4. Design-Richtung

**Schweizer Typografie mit karibischer Schrift**, sehr viel Weißraum, kein Shop-Template. Details und Begründung in Abschnitt 14.

- **Raster:** 12 Spalten Desktop, 8 Tablet, 4 Mobile, Baseline 8px. Bewusst **asymmetrisch** (Bild Spalte 2–7, Text 9–11). Linksbündiger Flattersatz, nichts zentriert. Das Raster wird nicht durch Linien gezeigt.
- **Weißraum:** Section-Abstände fluid, z. B. `clamp(6rem, 14vw, 14rem)`. Bilder dürfen allein stehen.
- **Typografie:**
  - Display: *Bricolage Grotesque* (variabel), schwere Schnitte 700–800, sehr groß (bis 9–11vw), eng, Satzschreibung. Kein kursives oder farbiges Akzentwort.
  - Text/UI: *Hanken Grotesk* (variabel), 16–18px, Zeilenhöhe 1.45, max. 56ch (wie das Intro der Startseite).
  - Höchstens vier Schriftgrößen pro Seite (Display, Headline, Body, Small).
  - Editoriale Details: zweizeilige Captions (Künstler, darunter Titel, Material, Jahr und Herkunft als Satz), Pull-Quotes. Keine Abschnittsnummern, keine Versal-Labels, keine Drop Caps.
- **Farbe:** fünf Farben mit festen Rollen, die Kunst bringt die übrige Farbe.
  - `--lime: #F3F4F1` kühles Kalkweiß der Wände, Seitenhintergrund.
  - `--slate: #1E2428` Schiefergrau der Zementfliesen, Text und Wortmarke.
  - `--cobalt: #2347A0` Kobalt der Tap-Tap-Bemalung, Links, Fokus, aktive Zustände.
  - `--palm: #2C5E45` Palmengrün des Innenhofs, große Farbflächen (Footer, Bento-Kacheln, Menü).
  - `--ochre: #D6A033` Fliesen-Ocker, nur Fliesenmotiv und Markierung, nie Text.
- **Farbflächen statt Haarlinien**, keine Schatten, keine Rundungen außer Bogenmasken. Bento-Raster sind erlaubt.
- **Motion:** ruhig, jede Bewegung mit inhaltlichem Zweck, kein generisches Fade-up, kein Bouncy-Easing. Alles respektiert `prefers-reduced-motion: reduce` (dann statisch, Inhalte voll sichtbar).

---

## 5. Landing Page `/` – sehr kreativ, modernste Funktionen

Die Landing ist das Aushängeschild. Moderne Interaktionen, aber jede mit Sinn und ohne JS-Library. Ablauf von oben nach unten:

1. **„Enter through the arch“ – Hero**
   Vollbild: riesiger, linksbündiger Claim „CARIBBEAN ART. CRAFT. DESIGN“ in der Display-Schrift, kein Button-Paar. Darunter ein Foto in **Bogenmaske**. Beim Scrollen weitet sich der Bogen per Scroll-Driven Animation (`clip-path` animiert über `animation-timeline: scroll()`) bis zum Vollbild – man „betritt“ die Galerie. Das Hero-Element bleibt dafür `position: sticky` in einem hohen Container. Fallback ohne Support: statisches Bild im Bogen.
2. **Split-Text-Intro**
   Kurzer Text zur Haltung („Haitian and Dominican art under one roof …“). Wörter erscheinen zeilenweise beim Scrollen, nur über Deckkraft entlang der Lesereihenfolge, ohne Verschiebung nach oben (per `view()`-Timeline, Text vorab serverseitig in `<span>`s gesplittet – kein JS nötig).
3. **Zwei Seiten, eine Insel – Bolós / Boulos**
   Zweigeteilte Komposition: links „Bolós, Santo Domingo“, rechts „Boulos, Port-au-Prince“. Beim Scrollen bewegen sich die Hälften aufeinander zu und verschmelzen zu „Galería Bolós“. Erzählt die Familiengeschichte in 2–3 Sätzen.
4. **Image Trail**
   Desktop mit Maus (`@media (hover: hover) and (pointer: fine)`): Beim Bewegen über die Section erscheinen Werk-Bilder in einer Spur hinter dem Cursor und verblassen (Vanilla JS, Pointer Events, Objekt-Pool, `requestAnimationFrame`). Touch/iPad: stattdessen automatisch langsam wechselnde Bildfolge. Großer Text darüber: „200+ works from both sides of the island“.
5. **Horizontaler Pin-Scroll „Art, Craft, Design“**
   Section wird gepinnt (sticky), vertikales Scrollen bewegt eine horizontale Strecke mit drei Kapiteln: **Art** (Gemälde), **Craft** (Pappmaché, Metall, Fische), **Design** (Studio Santa Barbara, Tap-Tap-Holz). Umsetzung mit Scroll-Driven Animation auf `translateX`; auf Touch-Geräten echte horizontale Scroll-Strecke mit `scroll-snap`.
6. **Fisch-Schwarm „Studio Santa Barbara“**
   Die Holzfische als freigestellte Bilder (Platzhalter-PNGs, `TODO`) schwimmen in leicht versetzten Bahnen über eine weiße Fläche – Geschwindigkeit an Scroll gekoppelt. Text: Tap-Tap-Holz, Atis Rezistans, Fisch-Design für Papst Franziskus 2019. CTA konkret, z. B. „See the fish and furniture from the studio“.
7. **Sticky Stacking Cards – ausgewählte Werke**
   4–6 Werke als Karten, die sich beim Scrollen übereinander stapeln (`position: sticky` + leichte Skalierung per `view()`-Timeline). Jede Karte: Bild, Künstler, Titel, Preis/„Price on request“, Link → Werkdetail mit View Transition.
8. **Marquee mit Fliesen-Band**
   Endlos laufendes Band (CSS-Animation, pausiert bei Hover/Fokus) mit Künstlernamen und Herkunftsorten, oben und unten gerahmt vom SVG-Fliesenmuster.
9. **Bildergalerie-Teaser**
   Versetzte 3er-Gruppe aus den echten Raumfotos, CTA „Walk through the rooms“ → `/impressions`.
10. **Visit + Worldwide Shipping**
    Zweispaltig: Adresse/Öffnungszeiten (aus `site.ts`) mit Ortszeit Santo Domingo live; daneben „We ship worldwide“ mit kurzem Ablauf. Magnetischer CTA-Button (Vanilla JS, nur Maus).

Zusätzlich auf der Landing:
- **Custom-Cursor-Label** (nur feine Pointer): über Bildern erscheint „View“, über der Strecke „Drag“, über Fischen ein kleines Fisch-Icon. Systemcursor bleibt erhalten (Barrierefreiheit).
- **Scroll-Fortschritt** als dünne Linie oben, per `animation-timeline: scroll()`.
- Performance-Budget trotz Effekten: kein Layout Shift, Animationen nur auf `transform`/`opacity`/`clip-path`, JS für die Landing gesamt < 15 KB gzip.

---

## 6. Editoriale Bildkomponenten (wiederverwendbar)

In `components/editorial/`, alle mit `<Picture />`, korrekten `sizes`, `<figure>/<figcaption>`, sinnvollen `alt`-Texten:

- **`ArchFrame`** – Bild in Bogenmaske, optional mit Ziegel-Kante als SVG-Rahmen.
- **`AsymmetricPair`** – großes Hochformat + kleines Querformat, versetzt, mit Caption.
- **`HorizontalStrip`** – Bilder unterschiedlicher Breite, gleiche Höhe, Scroll-Snap, Fortschrittslinie.
- **`StickyStory`** – links sticky Bild mit Crossfade, rechts Text-Kapitel. Mobile: Bild über jedem Kapitel.
- **`FullBleed`** – volles Bild mit Clip-Path-Reveal beim Eintritt.
- **`MaskedText`** – Bild scheint durch große Typo (`background-clip: text`), sparsam.
- **`TileDivider`** – Section-Trenner im Zementfliesen-Muster (SVG, `currentColor`, Farbe per Token).

---

## 7. Seiten

| Route (EN / ES) | Inhalt |
|---|---|
| `/` · `/es/` | Landing (Abschnitt 5) |
| `/about` · `/es/sobre-nosotros` | **Über uns** (Abschnitt 7.1) |
| `/impressions` · `/es/impresiones` | **Bildergalerie** des Ortes (Abschnitt 7.2) |
| `/gallery` · `/es/galeria` | **Galerie** – alle käuflichen Werke (Abschnitt 7.3) |
| `/gallery/[slug]` | Werkdetail |
| `/visit` | Adresse, Öffnungszeiten, Karte (statisches Bild + Link zu Google/Apple Maps, kein Embed beim Laden) |
| `/shipping` | Worldwide Shipping: Ablauf, Verpackung, Zoll, FAQ (mit FAQ-Schema) |
| `/contact` | Formular (Vanilla, progressive enhancement), Endpunkt `TODO` |
| `/404` | editorial mit Fliesenmuster und einem Fisch, der „verschwommen“ ist |
| `/legal/*` | Impressum/Privacy als Platzhalter |

### 7.1 Über uns `/about`

- **Intro:** Galerie + Möbelstudio + Kunsthandwerk; haitianisch-dominikanische Verbindung; Kolonialvilla aus den frühen 1900ern mit Innengarten. `StickyStory` mit den echten Raumfotos.
- **Die Familiengeschichte Bolós / Boulos** als editoriale Doppelseite mit Pull-Quote.
- **Manuel Bolós – Founder:** großes Porträt im `ArchFrame` (Platzhalter `TODO`), Bio: über 20 Jahre Kunstsuche in Haiti, Studio Santa Barbara, Zusammenarbeit mit Atis Rezistans.
- **Theresa – Gallery Manager:** Porträt + kurze Bio (`TODO`), Ansprechpartnerin für Anfragen und Versand, mit direktem Kontakt-CTA.
- **Die Künstler:** Raster aller Künstler aus der Collection `artists` (Porträt oder Werkbild, Name, Herkunft Haiti/DomRep, Disziplin, 1–2 Sätze, Link „View works“ → `/gallery?artist=slug`). Vorbefüllen mit: Gérard Fortuné, Adalberto Noble, José Carreto, Studio Santa Barbara, Atis Rezistans (als Kollektiv) + weitere als `TODO`. Bios nur mit belegbaren Fakten, Rest `TODO`.
- **Studio Santa Barbara:** eigener Abschnitt – Tap-Tap-Holz, Fische, Möbel, Papst-Franziskus-Geschichte.

### 7.2 Bildergalerie `/impressions`

Stimmungsbilder des Ortes (Räume, Innenhof, Details, Fliesen, Events). Kreativ und modern:
- **Draggable Infinite Canvas** (Desktop + iPad): Bilder liegen locker verteilt auf einer großen Fläche, mit Maus/Touch frei ziehbar, mit Trägheit; Endlos-Wiederholung durch Kachel-Wrapping. Als **Svelte-Island**, Bilder lazy innerhalb des sichtbaren Bereichs.
- Umschalter **Canvas / Grid** (Grid = ruhiges Masonry mit bewusst leeren Feldern). Ohne JS und bei `prefers-reduced-motion` → Grid.
- Klick → **Lightbox** (`<dialog>`, Tastatur, Wischgesten, Zoom, Caption, Fokus zurück beim Schließen).
- Content Collection `impressions`: `image`, `alt`, `caption`, `room` (entrance, courtyard, fish-room, …), `ratio`.

### 7.3 Galerie (käufliche Werke) `/gallery`

Skaliert auf **200+ Werke**:
- **Filter** (Svelte-Island): Kategorie, Künstler, Herkunft (Haiti / Dominican Republic), Material, Preisrange, Verfügbarkeit. Zustand in URL-Params (teilbar). Ohne JS: alle Werke + statische Kategorie-Unterseiten `/gallery/category/[cat]` (auch für SEO).
- **Ansichten:** `Masonry` (Standard), `Index` (Kontaktabzug: viele kleine Thumbnails, Hover zeigt Titel im Cursor-Label), `List` (Tabelle: Nr., Titel, Künstler, Material, Maße, Preis). Umschalter speichert Wahl in URL.
- **Pagination** bzw. „Load more“ mit echten Links (`/gallery/page/2`), damit alles indexierbar bleibt.
- Werkzahl im Header („214 works“, dynamisch), Werke nummeriert.
- Kachel → Detail per **View Transition** (`transition:name` = slug).

**Werkdetail `/gallery/[slug]`:** großes Bild + Detailausschnitte, Lightbox mit Zoom; Titel, Künstler (Link), Jahr, Material, Maße, Herkunft, Preis oder „Price on request“, Status (available / reserved / sold – „sold“ bleibt sichtbar als Referenz), CTA **„Inquire about this piece“** (Formular vorausgefüllt mit Werk-ID; plus WhatsApp-/Mail-Link aus `site.ts`), Versandhinweis „Worldwide shipping“, „More by this artist“, ähnliche Werke.

**Kauf:** Inquiry-basiert (kein Warenkorb). Schema enthält trotzdem Preis, Währung, SKU, Verfügbarkeit, damit später ein Shop (Shopify Storefront / Snipcart) andocken kann.

### Content-Schemas (Zod)

- **works:** `title`, `artist` (reference), `category` (enum: painting, sculpture, papier-mache, metal-art, furniture, wood-fish, jewelry, accessories, books), `year?`, `medium`, `materials[]`, `dimensions` ({w,h,d,unit}), `origin` ("Haiti" | "Dominican Republic"), `price?`, `currency` (default USD), `priceOnRequest`, `status`, `sku`, `images[]` ({src, alt, caption?}), `featured`, `seo?`
- **artists:** `name`, `origin`, `discipline`, `bio`, `portrait?`, `isCollective`, `links?`
- **team:** `name`, `role`, `bio`, `portrait`, `email?`, `order`
- **impressions:** siehe 7.2

Beispielinhalte: **12 Werke** über alle Kategorien, die Künstler aus 7.1, Manuel + Theresa, die 6 echten Fotos als Impressions. Platzhaltertexte klar als `TODO` markieren.

---

## 8. Responsiveness (Handy, iPad, Desktop jeweils gestaltet)

Breakpoints (mobile-first, `min-width`):
- `< 600px` Mobile
- `600–1023px` Tablet / iPad Hochformat (768, 810, 820, 834 testen)
- `1024–1365px` iPad Querformat / Laptop (1024, 1180, 1194 testen)
- `≥ 1366px` Desktop, `≥ 1800px` Wide

Regeln:
- iPad bekommt **eigene Kompositionen**, nicht die gestreckte Handy-Ansicht.
- Komponenten reagieren per **Container Queries**.
- Pin-/Scroll-Effekte auf Touch vereinfachen (native Scroll-Snap statt Pinning, wenn es hakelt). iPad-Safari explizit testen.
- Hover nur bei `@media (hover: hover)`; Tap-Ziele ≥ 44px.
- `100dvh`/`svh` statt `100vh`, Safe-Area-Insets.
- Nach jeder Phase Prüfung bei 375, 834, 1180, 1440 px.

---

## 9. SEO (mit dem SEO-Skill)

- Zentrale `<SEO />`-Komponente: `title` („{Seite} | Galería Bolós, Haitian and Dominican Art in Santo Domingo“), `description`, Canonical, `hreflang` (en, es, x-default), Open Graph + Twitter Cards, OG-Bild pro Seite (Werkseiten: Werkbild).
- **JSON-LD** über `utils/seo.ts`:
  - `ArtGallery` + `Store` (Adresse, Geo, Öffnungszeiten aus `site.ts`, `founder` Manuel Bolós, `employee` Theresa)
  - `Organization` für Studio Santa Barbara (`parentOrganization` Galería Bolós)
  - `VisualArtwork` + `Product` mit `Offer` (Preis, Verfügbarkeit, `shippingDetails` weltweit) auf Werkseiten
  - `Person` für Manuel, Theresa, Künstler
  - `ImageGallery` auf `/impressions`
  - `CollectionPage` + `ItemList` auf `/gallery`
  - `BreadcrumbList` überall außer Startseite, `FAQPage` auf `/shipping`, `WebSite` auf Startseite
- Sitemap mit i18n, `robots.txt`, sprechende URLs, genau eine `h1` pro Seite.
- **Alt-Texte** beschreibend (Werk, Material, Künstler, Raum).
- Keywords natürlich einbauen: *Haitian art gallery, Dominican art, Santo Domingo art gallery, Zona Colonial gallery, Haitian naive painting, Croix-des-Bouquets metal art, recycled wood furniture, tap tap art, papier-mâché masks, buy Caribbean art online, worldwide shipping*.
- Ziele (Lighthouse mobil): Performance ≥ 95, SEO 100, Accessibility ≥ 95, Best Practices 100. LCP < 2,0 s, CLS < 0,05, INP < 200 ms.

---

## 10. Barrierefreiheit

Skip-Link, sichtbarer Fokus im Design, semantisches HTML, Kontrast WCAG AA, Menü/Lightbox/Canvas per Tastatur bedienbar (Canvas: Pfeiltasten verschieben, Tab springt durch Bilder), `inert` für Hintergrund bei offenen Overlays, `lang` pro Sprache, alle Bewegungen bei `prefers-reduced-motion` aus.

---

## 11. Navigation & Details

- Header: Wortmarke „Galería Bolós“ in der Display-Schrift, Nav: Gallery, Impressions, About, Visit, Sprachumschalter EN/ES. Beim Runterscrollen ausblenden, beim Hochscrollen einblenden.
- Mobile/iPad hoch: Fullscreen-Menü auf Palmengrün mit großen Links in der Display-Schrift, beim Hover/Fokus erscheint je ein Bild im Bogen.
- Footer: Fliesenband, Adresse, Öffnungszeiten, Ortszeit Santo Domingo, Instagram/Facebook, Newsletter (Endpunkt `TODO`), „Worldwide Shipping“, großer Claim.

---

## 12. Phasen

1. **Setup:** Projekt, Integrationen, Struktur, Tokens, Fonts, BaseLayout, SEO-Komponente, i18n, Fotos einbinden. → Stopp.
2. **Design-System & Motive:** Typo, Grid, Spacing, UI, Fliesen-SVGs, Bogenmaske, Fisch-Assets, Styleguide `/styleguide` (noindex). → Stopp.
3. **Editoriale Komponenten** (Abschnitt 6) auf `/styleguide`, bei 375/834/1180/1440 geprüft. → Stopp.
4. **Content Collections** + Beispielinhalte.
5. **Landing** (Abschnitt 5) Section für Section, jede einzeln abnehmbar. → Stopp.
6. **Galerie + Werkdetail** inkl. Filter-Island, Ansichten, Pagination.
7. **Über uns** + **Impressions** (Infinite Canvas, Lightbox).
8. **Visit, Shipping, Contact, 404, Legal.**
9. **SEO & Performance-Pass** mit dem SEO-Skill: JSON-LD validieren, Meta, Lighthouse mobil, Bildgrößen.
10. **QA:** Geräte-Check, Tastatur-Durchlauf, Reduced Motion, Ohne-JS-Test, Durchgang mit den 20 Design-Regeln aus Abschnitt 14 als Checkliste, Liste aller `TODO:` ausgeben.

---

## 13. Nicht tun

- Kein Tailwind, Bootstrap, keine Komponenten- oder Animations-Library.
- Svelte nicht für statische Inhalte.
- Keine erfundenen Fakten (Adresse, Preise, Öffnungszeiten, Bios, Nachnamen) – immer `TODO:`.
- Keine Stockfoto-Ästhetik, kein Autoplay-Karussell, keine Pop-ups.
- Keine schweren Embeds (Maps, Instagram-Feed) beim ersten Laden.
- Effekte nie auf Kosten von Lesbarkeit, LCP oder Bedienbarkeit auf dem iPad.

---

## 14. Design-Regeln (Vorrang vor allen anderen Abschnitten)

Vermeide die typischen KI-Standardmuster. Jede sichtbare Designentscheidung soll bewusst für dieses Projekt getroffen sein, nicht aus Gewohnheit. Verzichte auf Folgendes, außer es wird ausdrücklich verlangt:

**Layout & Struktur**
1. Keine Nummerierungen wie 01 / 02 / 03 oder „1, 2, 3“-Schritte, wenn der Inhalt keine echte Reihenfolge hat.
2. Keine Eyebrow-Labels (kleine Großbuchstaben-Zeile mit weitem Buchstabenabstand) über jeder Überschrift.
3. Kein Pill-Badge (z. B. „Neu: …“) direkt über der H1.
4. Kein zentrierter Standard-Hero mit zwei Buttons (primär + sekundär) als Default.
5. Nicht die Standard-Seitenreihenfolge: Hero → Logo-Leiste → drei Feature-Karten → Pricing → CTA. Die Struktur soll sich aus dem Inhalt ergeben.
6. Keine drei identischen Feature-Karten mit Icon oben im Raster.
7. Keine generischen Outline-Icons aus Standard-Sets (Lucide, Feather, Font Awesome) in runden Icon-Kreisen. Icons nur, wenn sie echten Mehrwert bringen.
8. Keine Reihen mit Statistik-Bannern, keine Hochzähl-Animationen, keine erfundenen Zahlen. Nur echte Daten verwenden.

**Farben & Effekte**
9. Keine Lila/Indigo/Violett-Verläufe, keine Verläufe auf Headline-Text. Farbpalette aus 4–6 bewusst gewählten Farben mit klaren Rollen.
10. Kein Dark Mode als Default. Fließtext immer mit ausreichendem Kontrast, kein mittelgraues Text-auf-Schwarz.
11. Keine Glows und keine farbigen Box-Shadows.
12. Kein Glassmorphism (milchig-transparente, geblurrte Panels).
13. Keine farbigen Ränder oben oder links an Karten.
14. Nicht überall dieselben großen Rundungen mit weichem Schatten, keine Karten in Karten, kein Standard-shadcn/ui-Look.

**Typografie**
15. Nicht Inter als Standardschrift für alles. Schrift bewusst passend zur Marke wählen.
16. Nicht die typischen Kombis Space Grotesk, Instrument Serif oder Geist als Default.
17. Kein einzelnes kursives, serifiges oder farbiges Akzentwort in der Headline.
18. Keine Monospace-Schrift für kleine Labels, keine Meta-Zeilen im Stil „A · B · C“, nicht an jeden Link einen Pfeil (→) hängen.

**Animation & Inhalt**
19. Nicht jede Section mit demselben Fade-in-und-nach-oben-Effekt animieren, kein Bouncy-Easing. Animation nur, wenn sie einen Zweck hat.
20. Keine Emojis als Icons in Navigation, Sidebar oder Aufzählungen. Keine Floskeln wie „Elevate your workflow“ oder „Get Started“, keine Gedankenstriche (—) als Stilmittel. Konkrete, inhaltliche Texte schreiben.

**Wichtig:** Weiche auch nicht automatisch auf die typischen „Anti-KI“-Looks aus, also keinen cremefarbenen Hintergrund mit Serifenschrift und Terrakotta-Akzent, kein Fast-Schwarz mit einem Neon-Grün-Akzent und keinen Zeitungs-Look mit Haarlinien und eckigen Kanten.

**Bento-Grids sind erlaubt.**

### 14.1 Stil: Schweizer Typografie mit karibischer Schrift

Prinzipien des International Typographic Style:
- Strenges Modulraster (12 / 8 / 4 Spalten) und Baseline von 8px, an der Text, Bilder und Captions ausgerichtet sind. Das Raster bleibt unsichtbar, keine Linien.
- Asymmetrie, linksbündiger Flattersatz, nichts zentriert.
- Hierarchie nur über Größe, Gewicht und Position, ohne Dekoration.
- Höchstens vier Schriftgrößen pro Seite, großzügiger aktiver Weißraum.
- Headlines so groß und massiv wie die fette Helvetica im Schweizer Plakat, eng laufend, Satzschreibung, aber in einer modernen karibischen Schrift: **Bricolage Grotesque** (700–800, `opsz`/`wdth`). Ihre Ink-Traps und leicht unregelmäßigen, breiten Formen erinnern an handgemalte Tap-Tap-Schriftzüge und dominikanische Ladenschilder.

### 14.2 Lesbarkeit der Fließtexte

- **Hanken Grotesk**, Schnitt 400, 16–18px per `clamp()`, Zeilenhöhe 1.45, Zeilenlänge max. 56ch.
- Schiefer `#1E2428` auf Kalkweiß `#F3F4F1` (Kontrast über 13:1).
- Absätze mit Abstand statt Einzug, `text-wrap: pretty`.

### 14.3 Bildinszenierung: clean, aber kreativ

Bilder sind Rastermodule, keine Deko.
- Starke Größenkontraste (ein Foto über 7 Spalten, daneben eines über 2).
- Bewusster Anschnitt am Seitenrand.
- Präzise Ausschnitte per `object-position` auf ein Detail (ein einzelner Fisch, eine Fliese).
- Die Bogenmaske ist die eine wiederkehrende Signatur.
- Fotos auf palmengrünen oder kalkweißen Farbflächen, um ein Rastermodul versetzt.
- Text überlappt Bilder nur an Rasterkanten.
- Keine Rahmen, Schatten, gekippten Polaroids, Filter oder Hover-Zoom auf allem. Captions auf der Baseline direkt unter oder neben dem Bild.
