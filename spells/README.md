# Spells-Modul

Dieses Modul verwaltet alle Spells für das CellMages-Spiel. Es ist so strukturiert, dass es eine große Menge an Spells effizient verwalten kann.

## Struktur

- **`types.ts`** - Alle TypeScript-Typen und Interfaces
- **`spell.ts`** - Die Hauptklasse für einzelne Spells
- **`spellManager.ts`** - Verwaltet alle Spells und organisiert sie nach Kategorien
- **`spellFactory.ts`** - Factory-Funktionen zum einfachen Erstellen von Spells
- **`index.ts`** - Hauptexport-Datei

## Verwendung

### Grundlegende Verwendung

```typescript
import { SpellManager, Spell } from './spells/index.js';

const manager = new SpellManager();

// Alle verfügbaren Spells abrufen
const allSpells = manager.getAllSpells();

// Spells nach Kategorie abrufen
const fireSpells = manager.getSpellsByCategory('Feuer');

// Einen bestimmten Spell abrufen
const fireball = manager.getSpell('Feuerball');
```

### Neue Spells hinzufügen

```typescript
import { createFireSpell, createWaterSpell } from './spells/spellFactory.js';

const newFireSpell = createFireSpell('Feuerblitz', 'line', 3, 120);
const newWaterSpell = createWaterSpell('Wasserschleier', 'circle', 2, 150);

manager.addSpell(newFireSpell);
manager.addSpell(newWaterSpell);
```

### Spells nach verschiedenen Kriterien filtern

```typescript
// Spells mit kurzem Cooldown
const quickSpells = manager.getSpellsByCooldown(100);

// Spells mit hoher Intensität
const powerfulSpells = manager.getSpellsByIntensity(4);

// Spells nach Zelltyp
const stoneSpells = manager.getSpellsByCellType(CELL_TYPES.STONE);
```

## Kategorien

Spells werden automatisch in folgende Kategorien organisiert:

- **Feuer** - Feuer-basierte Spells
- **Wasser** - Wasser-basierte Spells  
- **Erde** - Stein- und Sand-basierte Spells
- **Luft** - Luft-basierte Spells
- **Elementar** - Blitz, Plasma, Eis, Lava
- **Schatten** - Todes-basierte Spells
- **Licht** - Lebens-basierte Spells

## Spell-Muster

Verfügbare Spell-Muster:

- **`single`** - Einzelne Zelle
- **`line`** - Linienmuster
- **`circle`** - Kreismuster
- **`spray`** - Streumuster
- **`burst`** - Explosionsmuster

## Import/Export

```typescript
// Spells exportieren
const jsonData = manager.exportSpells();

// Spells importieren
manager.importSpells(jsonData);
```

## Statistiken

```typescript
const stats = manager.getSpellStats();
console.log(`Gesamtanzahl Spells: ${stats.totalSpells}`);
console.log(`Anzahl Kategorien: ${stats.categories}`);
console.log(`Durchschnittlicher Cooldown: ${stats.averageCooldown}`);
```
