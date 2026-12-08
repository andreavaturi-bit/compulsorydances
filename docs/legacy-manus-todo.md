# CompulsoryDances.com - TODO

## Design Updates Richieste
- [x] Cambiare palette colori da moderna a vintage seppia/bianco e nero
- [x] Aggiungere foto storica di pattinatori in homepage
- [x] Rendere il design più retrò e fotografico
- [x] Colori più tenui e meno sgargianti
- [x] Rendere il design MOLTO più artistico ed elegante (frac e abito da sera, non database)
- [x] Aggiungere ornamenti decorativi art déco/vintage
- [x] Layout più ricco e atmosferico, meno schematico
- [x] Foto più prominenti e multiple (galleria 3 foto vintage)
- [x] Tipografia più elegante e spaziosa (Playfair Display + font script)
- [x] Ottimizzazione mobile-first per consultazione in pista
- [x] Creare altre 2-3 varianti alternative della homepage per confronto
- [x] Cambiare "The Art of Pattern Dancing" in "The Art of Compulsory Dances"
- [x] Variante A (Main): Cream/seppia elegante con galleria 3 foto - SOSTITUITA
- [x] Variante B: Dark sepia con atmosfera drammatica - SCELTA FINALE ✅
- [x] Variante C: Layout asimmetrico split-screen con foto laterale - /variant-c
- [x] Implementare Variante B come homepage principale
- [x] Aggiornare design system CSS per palette scura
- [x] Aggiornare tutti i componenti con il nuovo stile dark (LevelBadge, DanceCard)

## Bug da Fixare
- [x] Menu navigation deborda su mobile nelle pagine interne
- [x] Implementare hamburger menu responsive per mobile

## Sviluppo Completo del Sito

### Backend Completato
- [x] Router tRPC per dances (getAll, getByLevel, getBySlug, search, getFeatured)
- [x] Router tRPC per performances (getAll, getById, getFeatured, comments, likes)
- [x] Query helpers in db.ts per tutte le operazioni
- [x] Sistema commenti con autenticazione
- [x] Sistema likes con toggle

### Pagine Core
- [x] Pagina singola danza (/dances/:slug)
  - [x] Tab Overview (descrizione, storia, inventori)
  - [x] Tab Pattern & Steps (placeholder per diagrammi)
  - [x] Tab Videos (placeholder per tutorial)
  - [x] Tab Music (BPM, timing, rhythm)
  - [x] Tab Technical (key points)
- [x] Pagina Dances (/dances)
  - [x] Lista completa con card
  - [x] Filtri per livello
  - [x] Search bar con ricerca real-time
  - [x] Ordinamento e filtri funzionanti
- [ ] Pagina Search (/search)
  - [ ] Ricerca full-text avanzata
  - [ ] Filtri avanzati
  - [ ] Risultati con highlight

### Sezione "Memorable Performances"
- [ ] Pagina Memorable Performances (/performances)
- [ ] Tabella `memorable_performances` con video di grandi coppie storiche
- [ ] Tabella `performance_comments` per commenti degli utenti
- [ ] Sistema di likes/reactions per performance
- [ ] Filtri per era, coppia, competizione, danza
- [ ] Solo utenti registrati possono commentare
- [ ] Moderazione commenti (opzionale)

### Pagine Informative
- [ ] History (/history) - Storia dei compulsory dances
- [ ] Learn (/learn) - Tutorial e guide
- [ ] Resources (/resources) - Documenti, musiche, printables

## Database Schema
- [x] Creare tabella `dances` con tutti i campi necessari
- [x] Popolare database con tutte le 35 danze ufficiali
- [ ] Creare tabella `dance_videos` per i video associati
- [x] Creare tabella `memorable_performances` per video iconici
- [x] Creare tabella `performance_comments` per commenti utenti
- [x] Creare tabella `performance_likes` per reactions
- [ ] Creare tabella `dance_images` per pattern diagrams e foto
- [ ] Creare tabella `inventors` per i creatori delle danze
- [ ] Creare tabella `user_progress` per tracking utenti registrati
- [ ] Popolare database con tutte le 35 danze

## Backend (tRPC Procedures)
- [ ] Procedure `dances.getAll` - lista tutte le danze
- [ ] Procedure `dances.getByLevel` - filtra per livello
- [ ] Procedure `dances.getById` - dettaglio singola danza
- [ ] Procedure `dances.search` - ricerca multi-criterio
- [ ] Procedure `inventors.getAll` - lista inventori
- [ ] Procedure `userProgress.track` - salva progresso utente (protected)

## Design System
- [ ] Configurare palette colori nel CSS (Ice Blue, Deep Navy, Champagne Gold, Burgundy)
- [ ] Importare Google Fonts (Playfair Display, Inter, Pacifico, JetBrains Mono)
- [ ] Creare componenti custom: LevelBadge, RhythmBadge, DanceCard
- [ ] Configurare Tailwind con design tokens personalizzati
- [ ] Creare texture e pattern decorativi

## Homepage
- [ ] Hero section con video background e search bar prominente
- [ ] Featured dances carousel (6 danze iconiche)
- [ ] Quick access grid per livelli (8 badge)
- [ ] "On This Day" historical fact section
- [ ] Latest updates feed
- [ ] Footer con quick links

## Navigazione
- [ ] Top navigation bar con logo e menu principale
- [ ] Menu: Dances | Learn | History | Resources | Blog
- [ ] Mobile hamburger menu
- [ ] Breadcrumbs per navigazione contestuale

## Pagina Dances (lista per livello)
- [ ] Layout con sidebar per livelli
- [ ] Grid di DanceCard per ogni livello
- [ ] Filtri: ritmo, tempo BPM, hold type
- [ ] Sort: nome, difficoltà, data aggiunta

## Pagina Singola Danza
- [ ] Header con nome, badge livello, quick facts bar
- [ ] Tab navigation: Overview | Pattern & Steps | Videos | Music | Technical
- [ ] Tab Overview: storia, inventori, caratteristiche
- [ ] Tab Pattern & Steps: pattern diagram interattivo, step chart
- [ ] Tab Videos: embedded YouTube videos organizzati
- [ ] Tab Music: player audio (se disponibile)
- [ ] Tab Technical: key points ISU, common mistakes
- [ ] Sidebar con pattern thumbnail e related dances

## Search & Filters
- [ ] Search bar con autocomplete
- [ ] Filtri avanzati: level, rhythm, tempo, hold type, elements
- [ ] Results view con grid/list toggle
- [ ] Sort options
- [ ] Voice search (mobile)

## Learning Center
- [ ] Getting Started page
- [ ] Video Tutorials page con embedded playlists
- [ ] Technical Elements glossary
- [ ] Step-by-Step Guides
- [ ] Music & Rhythm guide

## History Section
- [ ] Interactive Timeline 1889-2025
- [ ] Legends Gallery con profili
- [ ] Olympic Moments page
- [ ] Golden Era article
- [ ] The 2010 Decision article

## Resources Section
- [ ] Official Documents links
- [ ] Music Library con streaming
- [ ] Printable Materials (PDF generator)
- [ ] External Links categorizzati
- [ ] Tools: BPM Calculator, Pattern Comparison

## User Features (Protected)
- [ ] User registration/login via Manus OAuth
- [ ] Progress Tracker: checklist danze imparate
- [ ] Personal notes per danza
- [ ] Favorite dances collection
- [ ] Practice log

## Responsive & Mobile
- [ ] Mobile-first layout per tutte le pagine
- [ ] Touch-friendly controls per pattern viewer
- [ ] Swipe navigation per danze
- [ ] Offline mode (PWA) per consultazione in pista

## Performance & SEO
- [ ] Lazy loading per immagini e video
- [ ] Image optimization (WebP)
- [ ] Meta tags per SEO
- [ ] Schema.org markup per danze
- [ ] Sitemap.xml

## Content Population
- [ ] Raccogliere dati per tutte le 35 danze
- [ ] Trovare e embeddare video YouTube
- [ ] Creare/trovare pattern diagrams
- [ ] Scrivere descrizioni storiche
- [ ] Compilare technical specs

## Future Enhancements
- [ ] Blog system con CMS
- [ ] Community forum
- [ ] Interactive quiz
- [ ] Compare tool per danze
- [ ] Dark mode
- [ ] Multi-language support
