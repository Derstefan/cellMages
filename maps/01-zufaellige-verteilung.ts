/**
 * Template 1: Zufällige Verteilung
 * 
 * Übersicht:
 * - Name: "Zufällige Verteilung"
 * - Index: 0
 * - Kategorie: Grundlegend
 * - Beschreibung: Klassische zufällige Verteilung von Zellen mit verschiedenen Elementen
 * 
 * Verhalten:
 * Zellen werden zufällig über die gesamte Karte verteilt, jede mit zufälligem Typ, Team und Richtung.
 * Dies ist das ursprüngliche Template, das die Basis für alle anderen bildet.
 * 
 * Technische Details:
 * 
 * Zellgenerierung:
 * - Startdichte: 0.001 (0.1% der Pixel werden zu Zellen)
 * - Zelltyp: Zufällig aus 28 möglichen Typen (0-27)
 * - Team-ID: Zufällig aus 7 Teams (0-6)
 * - Richtung: 9 diskrete Richtungen (none + 8 Nachbarn)
 * 
 * Richtungsvektoren:
 * const dirs = [
 *     { x: 0, y: 0 },   // none
 *     { x: 0, y: -1 },  // up
 *     { x: -1, y: 0 },  // left
 *     { x: 0, y: 1 },   // down
 *     { x: 1, y: 0 },   // right
 *     { x: -1, y: -1 }, // up-left
 *     { x: 1, y: -1 },  // up-right
 *     { x: -1, y: 1 },  // down-left
 *     { x: 1, y: 1 }    // down-right
 * ];
 * 
 * Cluster-Formation:
 * Jede generierte Zelle erzeugt einen gefüllten Kreis mit Radius 10 um ihr Zentrum,
 * was zu natürlichen Cluster-Formationen führt.
 * 
 * Lebensdauer:
 * Verwendet die Standard-maxAge-Werte für jeden Zelltyp aus cell-types-loader.js.
 * 
 * Verwendung:
 * - Standard-Template beim Spielstart
 * - Basis für Experimente und Modifikationen
 * - Referenz-Implementation für neue Templates
 * 
 * Code-Ausschnitt:
 * private generateRandomDistribution(width: number, height: number): Uint8Array {
 *     const initialData = new Uint8Array(width * height * 4);
 *     
 *     for (let i = 0; i < initialData.length; i += 4) {
 *         if (Math.random() < 0.001) { // Startdichte
 *             const cellType = Math.floor(Math.random() * 28);
 *             const teamId = Math.floor(Math.random() * 7);
 *             // ... weitere Logik
 *         }
 *     }
 *     
 *     return initialData;
 * }
 * 
 * Besonderheiten:
 * - Echte Zufälligkeit: Jeder Lauf erzeugt eine andere Verteilung
 * - Natürliche Cluster: Durch den Radius-10-Mechanismus
 * - Vollständige Abdeckung: Alle 28 Zelltypen sind möglich
 * - Team-Vielfalt: 7 verschiedene Teams für Interaktionen
 */

export const templateInfo = {
    name: "Zufällige Verteilung",
    index: 0,
    category: "Grundlegend",
    description: "Klassische zufällige Verteilung von Zellen mit verschiedenen Elementen"
};

/**
 * Generiert eine zufällige Verteilung von Zellen über die gesamte Karte
 */
export function generateRandomDistribution(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);

    for (let i = 0; i < initialData.length; i += 4) {
        if (Math.random() < 0.001) { // Startdichte
            const cellType = Math.floor(Math.random() * 28);
            const teamId = Math.floor(Math.random() * 7);
            const direction = Math.floor(Math.random() * 9);

            // Zelle an Position i/4 setzen
            const x = (i / 4) % width;
            const y = Math.floor((i / 4) / width);

            // Cluster um die Zelle herum generieren
            for (let dy = -10; dy <= 10; dy++) {
                for (let dx = -10; dx <= 10; dx++) {
                    if (dx * dx + dy * dy > 100) continue; // Radius 10

                    const clusterX = x + dx;
                    const clusterY = y + dy;

                    if (clusterX < 0 || clusterX >= width || clusterY < 0 || clusterY >= height) continue;

                    const j = (clusterY * width + clusterX) * 4;

                    initialData[j] = cellType;
                    initialData[j + 1] = (teamId << 4) | direction;
                    initialData[j + 2] = 0x00; // Standard maxAge
                    initialData[j + 3] = 0x00;
                }
            }
        }
    }

    return initialData;
}
