# Map-Templates für CellMages

## Übersicht

Die `MapGenerator`-Klasse bietet 4 verschiedene Map-Templates, um verschiedene Startzustände für die Zelluläre Automaten-Simulation zu erstellen.

## Verfügbare Templates

### 1. Zufällige Verteilung (Template 0)
- **Name**: "Zufällige Verteilung"
- **Beschreibung**: Klassische zufällige Verteilung von Zellen mit verschiedenen Elementen
- **Verhalten**: Zellen werden zufällig über die gesamte Karte verteilt, jede mit zufälligem Typ, Team und Richtung
- **Verwendung**: Standard-Template beim Spielstart

### 2. Zentrierte Explosion (Template 1)
- **Name**: "Zentrierte Explosion"
- **Beschreibung**: Alle Zellen starten vom Zentrum aus in alle Richtungen
- **Verhalten**: Zellen sind in konzentrischen Kreisen angeordnet und bewegen sich radial vom Zentrum weg
- **Verwendung**: Für explosive, chaotische Startzustände

### 3. Ring-Formation (Template 2)
- **Name**: "Ring-Formation"
- **Beschreibung**: Zellen sind in konzentrischen Ringen um das Zentrum angeordnet
- **Verhalten**: Verschiedene Teams in verschiedenen Ringen, tangentiale Bewegung
- **Verwendung**: Für organisierte, strukturierte Startzustände

### 4. Chaos-Cluster (Template 3)
- **Name**: "Chaos-Cluster"
- **Beschreibung**: Mehrere zufällige Cluster mit hoher Dichte
- **Verhalten**: 5 zufällige Cluster mit hoher Zellendichte, jedes Cluster hat ein eigenes Team
- **Verwendung**: Für komplexe, mehrpolige Startzustände

### 5. Vulkan-Land (Template 4)
- **Name**: "Vulkan-Land"
- **Beschreibung**: Ein vulkanisches Gebiet mit Lava, Stein und Feuer - unsterbliche Zellen
- **Verhalten**: Zentrale Lava-Quelle, umgeben von Feuer und Stein, alle Zellen sind unsterblich (maxAge 2^16)
- **Verwendung**: Für permanente vulkanische Landschaften

### 6. Festung mit Mauern (Template 5)
- **Name**: "Festung mit Mauern"
- **Beschreibung**: Eine befestigte Anlage mit Steinmauern und Verteidigungsanlagen
- **Verhalten**: Quadratische Festung mit dicken Mauern, Ecktürmen aus Metall, alle Strukturen sind unsterblich
- **Verwendung**: Für permanente Verteidigungsanlagen

### 7. Dorf (Template 6)
- **Name**: "Dorf"
- **Beschreibung**: Ein friedliches Dorf mit Häusern und Pflanzen
- **Verhalten**: Zentraler Dorfplatz, 6 Häuser im Kreis, umgeben von Bäumen und Pflanzen, alle sind unsterblich
- **Verwendung**: Für permanente Siedlungen

### 8. Landschaft (Template 7)
- **Name**: "Landschaft"
- **Beschreibung**: Eine natürliche Landschaft mit Bergen, Wasser und Wäldern
- **Verhalten**: Bergkette im Hintergrund, Fluss durch die Mitte, Wälder an den Seiten, alle natürlichen Elemente sind unsterblich
- **Verwendung**: Für permanente natürliche Landschaften

### 9. Spiral-Galaxie (Template 8)
- **Name**: "Spiral-Galaxie"
- **Beschreibung**: Eine spiralförmige Galaxie mit Sternen und Nebeln
- **Verhalten**: 4 Spiralarme mit Sternen, zentrale Sternenansammlung, alle Himmelskörper sind unsterblich
- **Verwendung**: Für kosmische, galaktische Szenarien

### 10. Unterwasser-Welt (Template 9)
- **Name**: "Unterwasser-Welt"
- **Beschreibung**: Eine Unterwasserlandschaft mit Korallen, Algen und Meereslebewesen
- **Verhalten**: Wasser-Hintergrund, welliger Meeresboden, Korallenriffe, Algen, alle sind unsterblich
- **Verwendung**: Für maritime, Unterwasser-Umgebungen

### 11. Kristall-Höhle (Template 10)
- **Name**: "Kristall-Höhle"
- **Beschreibung**: Eine Höhle voller funkelnder Kristalle und Edelsteine
- **Verhalten**: Steinwände, verschiedene Kristallarten (CRYSTAL, GOLD, DIAMOND), glitzernde Partikel, alle sind unsterblich
- **Verwendung**: Für mystische, unterirdische Höhlen

### 12. Cyberpunk-Stadt (Template 11)
- **Name**: "Cyberpunk-Stadt"
- **Beschreibung**: Eine futuristische Stadt mit Hochhäusern, Straßen und Technologie
- **Verhalten**: Rasterförmige Straßen, Hochhäuser, Neon-Lichter, alle Strukturen sind unsterblich
- **Verwendung**: Für futuristische, urbane Szenarien

### 13. Magischer Wald (Template 12)
- **Name**: "Magischer Wald"
- **Beschreibung**: Ein verzauberter Wald mit mystischen Kreaturen und magischen Elementen
- **Verhalten**: Magische Bäume, Kristalle, magische Feuer, alle Elemente sind unsterblich
- **Verwendung**: Für fantastische, verzauberte Umgebungen

### 14. Wüsten-Oase (Template 13)
- **Name**: "Wüsten-Oase"
- **Beschreibung**: Eine Oase in der Wüste mit Wasser, Palmen und Sanddünen
- **Verhalten**: Sand-Hintergrund, wellige Dünen, zentrale Oase mit Wasser, Gras und Palmen, alle sind unsterblich
- **Verwendung**: Für wüstenartige, trockene Landschaften

### 15. Eis-Palast (Template 14)
- **Name**: "Eis-Palast"
- **Beschreibung**: Ein majestätischer Palast aus Eis und Schnee
- **Verhalten**: Hauptgebäude aus Eis, 4 Ecktürme, Schnee am Boden, alle Strukturen sind unsterblich
- **Verwendung**: Für winterliche, eisige Umgebungen

### 16. Vulkan-Archipel (Template 15)
- **Name**: "Vulkan-Archipel"
- **Beschreibung**: Eine Inselgruppe mit aktiven Vulkanen und Lava-Strömen
- **Verhalten**: Wasser-Hintergrund, 6 Vulkan-Inseln mit Lava, Feuer und Stein, alle sind unsterblich
- **Verwendung**: Für vulkanische, insulare Landschaften

### 17. Zeit-Portal (Template 16)
- **Name**: "Zeit-Portal"
- **Beschreibung**: Ein mystisches Portal, das verschiedene Zeitalter verbindet
- **Verhalten**: Zentrale Portal-Struktur, umgebende Zeit-Kristalle, Zeit-Energie, alle sind unsterblich
- **Verwendung**: Für mystische, zeitliche Portale

### 18. Quanten-Dimension (Template 17)
- **Name**: "Quanten-Dimension"
- **Beschreibung**: Eine andere Dimension mit seltsamen Quanten-Phänomenen
- **Verhalten**: Quanten-Partikel, wellenförmige Energie, Quanten-Felder, alle sind unsterblich
- **Verwendung**: Für wissenschaftliche, andere Dimensionen

## Steuerung

### Tastenkombinationen

- **M**: Wechselt zu einem zufälligen Map-Template
- **N**: Zeigt alle verfügbaren Map-Templates in der Konsole an

### Beispiel-Verwendung

```typescript
// MapGenerator importieren
import { MapGenerator } from './mapGenerator.js';

// MapGenerator initialisieren
const mapGenerator = new MapGenerator();

// Bestimmtes Template laden
const template = mapGenerator.getTemplate(1); // Zentrierte Explosion
const mapData = template.generate(512, 512);

// Unsterbliches Vulkan-Land laden
const volcanicTemplate = mapGenerator.getTemplate(4); // Vulkan-Land
const volcanicMap = volcanicTemplate.generate(512, 512);

// Alle Templates anzeigen
const allTemplates = mapGenerator.getAllTemplates();
console.log(`Verfügbare Templates: ${mapGenerator.getTemplateCount()}`);
```

## Technische Details

### Datenstruktur

Jede Zelle wird durch 4 Bytes repräsentiert:
- **R (Rot)**: Zelltyp (0-27)
- **G (Grün)**: Team-ID + Richtung (0-8)
- **B (Blau)**: Steps Left höhere 8 Bits
- **A (Alpha)**: Steps Left niedere 8 Bits

### Unsterbliche Zellen

Templates 4-17 verwenden `maxAge = 2^16 - 1` (0xFFFF), was bedeutet, dass diese Zellen niemals sterben. Dies ist nützlich für:
- Permanente Landschaftselemente (Berge, Flüsse, Mauern)
- Strukturen, die nicht zerstört werden sollen
- Thematische Maps, die ihre Form behalten sollen
- Kosmische und mystische Elemente
- Futuristische und fantastische Umgebungen

### Richtungscodierung

- 0: Keine Bewegung
- 1: Osten
- 2: Südosten
- 3: Süden
- 4: Südwesten
- 5: Westen
- 6: Nordwesten
- 7: Norden
- 8: Nordosten

## Erweiterung

Neue Templates können einfach hinzugefügt werden, indem sie in der `initializeTemplates()`-Methode der `MapGenerator`-Klasse implementiert werden.
