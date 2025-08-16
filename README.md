# GPU Zellulärer Automat - TypeScript Version

Ein GPU-basierter zellulärer Automat, der mit WebGL 2.0 und TypeScript implementiert wurde.

## Features

- **WebGL 2.0 Rendering**: Hochperformante GPU-basierte Simulation
- **TypeScript**: Vollständig typisierter Code mit moderner JavaScript-Syntax
- **Modulare Architektur**: Saubere Trennung von Logik und Rendering
- **Interaktive Steuerung**: Wizard-Charakter mit Zauber-System
- **Zoom und Pan**: Kamera-Steuerung für die Simulation
- **Verschiedene Zelltypen**: Feuer, Wasser, Dampf, Sand, Holz, Stein, Wind

## Installation

1. **Abhängigkeiten installieren:**
   ```bash
   npm install
   ```

2. **Projekt kompilieren:**
   ```bash
   npm run build
   ```

3. **Entwicklungsserver starten:**
   ```bash
   npm run dev
   ```

4. **Produktionsserver starten:**
   ```bash
   npm start
   ```

## Entwicklung

### TypeScript-Konfiguration

Das Projekt verwendet eine moderne TypeScript-Konfiguration:
- **Target**: ES2020
- **Module**: ES2020 (ES-Module)
- **Strict Mode**: Deaktiviert für bessere Browser-Kompatibilität
- **Entwicklung**: Verwendet `tsx` für schnelle TypeScript-Ausführung

### Projektstruktur

```
cellmages/
├── dist/                   # Kompilierte JavaScript-Dateien
├── shaders/                # WebGL-Shader-Dateien
├── *.ts                    # TypeScript-Quelldateien
├── tsconfig.json          # TypeScript-Konfiguration
├── package.json           # Projekt-Abhängigkeiten
└── index.html             # Haupt-HTML-Datei
```

### Verfügbare Skripte

- `npm run build` - Kompiliert TypeScript zu JavaScript
- `npm run dev` - Startet den Entwicklungsserver mit tsx
- `npm run watch` - Überwacht Änderungen und kompiliert automatisch
- `npm start` - Startet den Produktionsserver

## Verwendung

1. Öffne deinen Browser und navigiere zu `http://localhost:3000`
2. Verwende **WASD** um den Wizard zu bewegen
3. Verwende **Pfeiltasten** um die Richtung zu ändern
4. Drücke **1-8** um verschiedene Zauber zu wählen
5. Verwende **Mausrad** zum Zoomen
6. **Klicke und ziehe** mit der Maus zum Pannen

## Zelltypen

- **DEATH (0)**: Leere Zelle
- **FIRE (1)**: Feuer (Gas/Fluid-Verhalten)
- **WATER (2)**: Wasser (Gas/Fluid-Verhalten)
- **STEAM (3)**: Dampf (Gas/Fluid-Verhalten)
- **SAND (4)**: Sand (Feststoff)
- **WOOD (5)**: Holz (Feststoff)
- **STONE (6)**: Stein (Feststoff)
- **WIND (7)**: Wind (Gas/Fluid-Verhalten)

## Technische Details

### WebGL-Shader

Das Projekt verwendet mehrere Shader-Programme:
- **Vertex Shader**: Grundlegende Vertex-Transformation
- **Simulation Fragment Shader**: Zellinteraktionen und Regeln
- **Movement Fragment Shader**: Physik und Bewegung
- **Display Fragment Shader**: Rendering und Visualisierung
- **Wizard Shader**: Charakter-Darstellung

### TypeScript-Module

- **states.ts**: Zentrale State-Definitionen und Konstanten
- **teamRules.ts**: Conway-ähnliche Automaten-Regeln
- **script.ts**: Hauptanwendungslogik und WebGL-Setup
- **server.ts**: Express-Server für statische Dateien

## Browser-Kompatibilität

- **WebGL 2.0** erforderlich
- **ES2020** Module-Unterstützung
- **Moderne Browser**: Chrome, Firefox, Safari, Edge

## Lizenz

MIT License
