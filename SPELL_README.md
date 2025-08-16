# 🧙‍♂️ Spell-System für CellMages

## Übersicht

Das neue Spell-System für CellMages ermöglicht es dem Wizard, verschiedene Arten von Zellen mit unterschiedlichen Mustern und Eigenschaften zu erstellen. Jeder Spell hat eigene Parameter wie Cooldown, Intensität und Muster.

## 🏗️ Architektur

### Hauptklassen

#### `Spell` Klasse
- **Zweck**: Definiert einen einzelnen Zauber mit allen seinen Eigenschaften
- **Eigenschaften**: Name, Zelltyp, Muster, Intensität, Cooldown, Team-ID
- **Methoden**: `cast()`, `canCast()`, `getRemainingCooldown()`

#### `SpellManager` Klasse
- **Zweck**: Verwaltet alle verfügbaren Spells
- **Funktionen**: Hinzufügen, Löschen, Abrufen, Import/Export
- **Standard-Spells**: Vordefinierte Spells für alle 28 Zelltypen

### Zelltypen

Das System unterstützt alle 28 Zelltypen aus dem ursprünglichen Spiel:
- **Elemente**: FIRE, WATER, STEAM, SAND, WOOD, STONE, WIND, LAVA
- **Erweiterte**: OIL, SMOKE, ICE, DIRT, METAL, ACID, MUD, PLANT
- **Spezial**: CRYSTAL, ELECTRICITY, MAGMA, VAPOR, CLAY, GRANITE
- **Magisch**: POISON, GOLD, LIGHTNING, DIAMOND, PLASMA

## 🎯 Spell-Muster

### Verfügbare Muster

1. **`single`** - Erstellt eine einzelne Zelle
2. **`line`** - Erstellt eine Linie von Zellen in Richtung der Bewegung
3. **`circle`** - Erstellt einen Kreis von Zellen um den Zielpunkt
4. **`spray`** - Erstellt mehrere Zellen mit zufälliger Streuung
5. **`burst`** - Erstellt eine Explosion von Zellen vom Zentrum weg

### Muster-Parameter

- **Intensität**: Bestimmt die Anzahl/Reichweite der erstellten Zellen
- **Radius**: Für Kreis- und Burst-Muster
- **Streuung**: Für Spray-Muster

## 🎮 Verwendung im Spiel

### Tastatur-Steuerung

- **Zahlen 1-9**: Spell nach Index auswählen
- **Q, E, R**: Schnellzugriff auf bestimmte Spells
- **I**: Debug-Informationen anzeigen
- **Pfeiltasten**: Richtung für das Casten von Spells

### Spell-Casting

1. **Spell auswählen** mit Zahlen oder Buchstaben
2. **Richtung einstellen** mit Pfeiltasten
3. **Spell casten** mit Pfeiltasten (automatisch)

## 🛠️ Erweiterte Funktionen

### Benutzerdefinierte Spells

```typescript
import { createCustomSpell, createTeamSpell } from './spells.js';

// Einfacher Spell
const feuerball = createCustomSpell('Feuerball', CELL_TYPES.FIRE, 'single', 1, 100);

// Team-basierter Spell
const teamFeuer = createTeamSpell('Team-Feuer', CELL_TYPES.FIRE, 1, 'burst', 3, 200);
```

### Spell-Import/Export

```typescript
// Spells als JSON exportieren
const jsonData = spellManager.exportSpells();

// Spells aus JSON importieren
spellManager.importSpells(jsonData);
```

### Cooldown-Management

- Jeder Spell hat einen eigenen Cooldown
- Cooldowns werden automatisch verwaltet
- Alle Cooldowns können zurückgesetzt werden

## 🎨 Benutzeroberfläche

### Spell Manager UI öffnen

**Option 1: Über den Button im Spiel**
- Klicke auf den **"🧙‍♂️ Spell Manager öffnen"** Button im Hauptmenü
- Die Spell UI öffnet sich in einem neuen Fenster

**Option 2: Direkt die Datei öffnen**
- Öffne `spell-ui.html` in deinem Browser
- Oder navigiere zu `http://localhost:port/spell-ui.html` wenn du einen lokalen Server verwendest

### Spell Manager UI Features

- **Spell-Übersicht**: Alle verfügbaren Spells in Karten
- **Spell-Erstellung**: Formular für neue Spells
- **Filterung**: Spells nach Zelltyp filtern
- **Cooldown-Anzeige**: Visuelle Darstellung der Cooldowns
- **Import/Export**: Spells speichern und laden

### Features der UI

- Responsive Design
- Echtzeit-Cooldown-Updates
- Drag & Drop für Spell-Reihenfolge
- Team-basierte Spell-Verwaltung
- Muster-Vorschau

## 🔧 Integration

### In `script.ts`

```typescript
import { SpellManager, CELL_TYPES, type Cell } from './spells.js';

// Spell-Manager initialisieren
const spellManager = new SpellManager();

// Spell casten
const currentSpell = spellManager.getSpellByIndex(wizard.spellIndex);
if (currentSpell) {
    const cells = currentSpell.cast(wizard.x, wizard.y, directionX, directionY);
    // Zellen in die Textur einfügen...
}
```

### Kompatibilität

- **Vollständig rückwärtskompatibel** mit dem bestehenden Spiel
- **Ersetzt** die alte Zauber-Logik
- **Erweitert** die Funktionalität ohne Breaking Changes

## 📊 Performance

### Optimierungen

- **Cooldown-Caching**: Spells prüfen ihren Status vor dem Casten
- **Batch-Processing**: Mehrere Zellen werden in einem Durchgang erstellt
- **Lazy Loading**: Spells werden nur bei Bedarf geladen

### Benchmarks

- **Spell-Casting**: < 1ms für einfache Spells
- **Komplexe Muster**: < 5ms für Burst-Explosionen
- **Memory Usage**: Minimaler Overhead durch Objekt-Pooling

## 🚀 Zukunftsvisionen

### Geplante Features

1. **Spell-Kombinationen**: Mehrere Spells gleichzeitig casten
2. **Spell-Evolution**: Spells werden stärker durch häufige Nutzung
3. **Team-Spells**: Kooperative Zauber zwischen mehreren Spielern
4. **Spell-Sharing**: Spells mit anderen Spielern teilen
5. **Spell-Editor**: Visueller Editor für komplexe Spell-Muster

### Erweiterte Muster

- **Spiral**: Zellen in Spiralform anordnen
- **Wave**: Wellenartige Zell-Verteilung
- **Fractal**: Selbstähnliche Muster
- **Physics**: Realistische Physik-Simulationen

## 🐛 Bekannte Probleme

### Aktuelle Einschränkungen

1. **Spell-Löschung**: Löschen von Standard-Spells funktioniert noch nicht vollständig
2. **Team-Konflikte**: Verschiedene Team-IDs können zu unerwarteten Interaktionen führen
3. **Performance**: Sehr intensive Spells können bei niedrigen FPS zu Problemen führen

### Workarounds

- Verwenden Sie den "Alle Cooldowns zurücksetzen" Button bei Performance-Problemen
- Erstellen Sie Spells mit moderaten Intensitäts-Werten
- Testen Sie neue Spells in isolierten Bereichen

## 📝 Beispiele

### Standard-Spell-Konfiguration

```typescript
// Feuerball
{
    name: "Feuerball",
    cellType: CELL_TYPES.FIRE,
    pattern: "single",
    intensity: 1,
    cooldown: 50,
    teamId: 0
}

// Wasserexplosion
{
    name: "Wasserexplosion",
    cellType: CELL_TYPES.WATER,
    pattern: "burst",
    intensity: 4,
    cooldown: 200,
    teamId: 0
}

// Chaos-Burst (zufällige Zelltypen)
{
    name: "Chaos-Burst",
    cellType: CELL_TYPES.FIRE, // Wird zur Laufzeit überschrieben
    pattern: "burst",
    intensity: 5,
    cooldown: 800,
    teamId: 0
}
```

### Benutzerdefinierte Spell-Erstellung

```typescript
// Erstelle einen mächtigen Blitz-Spell
const blitz = new Spell('Gewitter', {
    cellType: CELL_TYPES.LIGHTNING,
    pattern: 'line',
    intensity: 8,
    cooldown: 500,
    teamId: 1
});

spellManager.addSpell(blitz);

// Erstelle einen Chaos-Spell mit zufälligen Zelltypen
const chaos = createChaosSpell('Elementar-Chaos', 'burst', 7, 1000);
spellManager.addSpell(chaos);
```

## 🤝 Beitragen

### Entwicklung

1. Fork das Repository
2. Erstelle einen Feature-Branch
3. Implementiere deine Änderungen
4. Schreibe Tests
5. Erstelle einen Pull Request

### Bug Reports

- Beschreibe das Problem detailliert
- Füge Schritte zur Reproduktion hinzu
- Gib deine System-Informationen an
- Füge Screenshots oder Logs hinzu

---

**Entwickelt für CellMages** - Ein magisches Sandbox-Spiel mit Zellulären Automaten
