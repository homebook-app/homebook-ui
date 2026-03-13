# Homebook UI

Ein PrimeVue-Starterprojekt mit `Vue 3`, `Vite` und `TypeScript`, gebaut fuer schnellen Einstieg in das Homebook-UI-Projekt.

## Development Setup

```bash
npm install
npm run dev
```

## Release Build

```bash
npm install
npm run build
```

Optional zum lokalen Testen des Build-Artefakts:

```bash
npm run preview
```

## Projektidee

- iOS-inspiriertes Layout ueber einem lokalen Hintergrundbild
- PrimeVue im eigenen Homebook-Farbsystem
- Startseite mit Kacheln zu allen Demo-Bereichen
- breite PrimeVue-Showcases statt nackter Einzelbeispiele
- zentrale Konfigurationsstellen fuer Theme, Navigation und Mockdaten

## Wichtige Stellen im Code

- Farben, Glassmorphism, Abstaende, Radius und Hintergrundbild: `src/theme/index.css`
- PrimeVue Theme-Preset: `src/theme/preset.ts`
- Sidebar, Startseiten-Kacheln und Routen-Metadaten: `src/config/navigation.ts`
- Demo-Daten fuer Tabellen, Trees, Timelines und Menus: `src/data/mock.ts`
- Layout-Rahmen der gesamten App: `src/layout`
- Inhaltsseiten und PrimeVue-Demos: `src/views`

## Hintergrundbild tauschen

Das Hintergrundbild wird ueber die CSS-Variable `--hb-bg-image` in `src/theme/index.css` gesetzt.

## Farben anpassen

Es gibt zwei zentrale Ebenen:

1. App-Layout und Homebook-Look in `src/theme/index.css`
2. PrimeVue-Preset in `src/theme/preset.ts`

## Navigation und neue Seiten

Wenn du eine neue Seite hinzufuegen willst:

1. Neue View unter `src/views/` anlegen
2. Route in `src/router/index.ts` registrieren
3. Eintrag in `src/config/navigation.ts` ergaenzen

## Neue PrimeVue-Beispiele hinzufuegen

1. Eine bestehende View in `src/views/` als Vorlage nehmen
2. Einen neuen `ShowcaseSection`-Block einfuegen
3. PrimeVue-Komponenten lokal in der View importieren
4. Beispielwerte in `src/data/mock.ts` zentral ablegen, wenn die Daten wiederverwendet werden sollen
