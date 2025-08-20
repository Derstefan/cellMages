# Map-Templates Übersicht

## Einführung
Dieser Ordner enthält detaillierte Dokumentationen für alle 18 Map-Templates der `MapGenerator`-Klasse als TypeScript-Dateien.

## Template-Kategorien

### Grundlegende Templates (0-3)
- **[01-zufaellige-verteilung.ts](01-zufaellige-verteilung.ts)** - Klassische zufällige Verteilung
- **[02-zentrierte-explosion.ts](02-zentrierte-explosion.ts)** - Alle Zellen starten vom Zentrum
- **[03-ring-formation.ts](03-ring-formation.ts)** - Konzentrische Ringe mit verschiedenen Teams
- **[04-chaos-cluster.ts](04-chaos-cluster.ts)** - Mehrere dichte Cluster

### Thematische Templates (4-7)
- **[05-vulkan-land.ts](05-vulkan-land.ts)** - Vulkanisches Gebiet mit Lava, Feuer und Stein
- **[06-festung-mauern.ts](06-festung-mauern.ts)** - Befestigte Anlage mit Steinmauern und Türmen
- **[07-dorf.ts](07-dorf.ts)** - Friedliches Dorf mit Häusern und Pflanzen
- **[08-landschaft.ts](08-landschaft.ts)** - Natürliche Landschaft mit Bergen, Fluss und Wäldern

### Kreative Templates (8-17)
- **[09-spiral-galaxie.ts](09-spiral-galaxie.ts)** - Spiralförmige Galaxie mit Sternen und Nebeln
- **[10-unterwasser-welt.ts](10-unterwasser-welt.ts)** - Unterwasserlandschaft mit Korallen und Algen
- **[11-kristall-hoehe.ts](11-kristall-hoehe.ts)** - Höhle voller funkelnder Kristalle und Edelsteine
- **[12-cyberpunk-stadt.ts](12-cyberpunk-stadt.ts)** - Futuristische Stadt mit Hochhäusern und Neon
- **[13-magischer-wald.ts](13-magischer-wald.ts)** - Verzauberter Wald mit mystischen Elementen
- **[14-wuesten-oase.ts](14-wuesten-oase.ts)** - Oase in der Wüste mit Sanddünen und Palmen
- **[15-eis-palast.ts](15-eis-palast.ts)** - Majestätischer Palast aus Eis und Schnee
- **[16-vulkan-archipel.ts](16-vulkan-archipel.ts)** - Inselgruppe mit aktiven Vulkanen
- **[17-zeit-portal.ts](17-zeit-portal.ts)** - Mystisches Portal zwischen Zeitaltern
- **[18-quanten-dimension.ts](18-quanten-dimension.ts)** - Andere Dimension mit Quanten-Phänomenen

## Besondere Features

### Unsterbliche Zellen
Templates 4-17 verwenden `maxAge = 2^16 - 1` (0xFFFF), was bedeutet, dass diese Zellen niemals sterben.

### Team-System
Alle Templates verwenden ein Team-System mit 7 verschiedenen Teams (0-6) für Interaktionen und Gruppierungen.

### Verwendung
- **M-Taste**: Wechselt zu einem zufälligen Template
- **N-Taste**: Zeigt alle verfügbaren Templates in der Konsole an
- **Beim Spielstart**: Template 3 (Chaos-Cluster) wird geladen

## Technische Details

### Datenstruktur
Jede Zelle wird durch 4 Bytes repräsentiert:
- **R (Rot)**: Zelltyp (0-27)
- **G (Grün)**: Team-ID + Richtung (0-8)
- **B (Blau)**: Steps Left höhere 8 Bits
- **A (Alpha)**: Steps Left niedere 8 Bits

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

## Template-Informationen
Jede Template-Datei exportiert ein `templateInfo`-Objekt mit:
- `name`: Name des Templates
- `index`: Index des Templates (0-17)
- `category`: Kategorie (Grundlegend, Thematisch, Kreativ)
- `description`: Kurze Beschreibung des Templates
