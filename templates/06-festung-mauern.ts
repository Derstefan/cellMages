/**
 * Template 6: Festung mit Mauern
 * 
 * Übersicht:
 * - Name: "Festung mit Mauern"
 * - Index: 5
 * - Kategorie: Thematisch
 * - Beschreibung: Eine befestigte Anlage mit Steinmauern und Verteidigungsanlagen
 * 
 * Verhalten:
 * Quadratische Festung mit dicken Mauern, Ecktürmen aus Metall. Alle Strukturen sind unsterblich
 * und bilden eine permanente Verteidigungsanlage.
 * 
 * Technische Details:
 * 
 * Festungs-Struktur:
 * - Festungs-Größe: 120x120 Pixel
 * - Mauer-Dicke: 8 Pixel
 * - Zentrum: Mittig auf der Karte
 * 
 * Mauer-System:
 * const isOuterWall = (x <= centerX - fortressSize + wallThickness || 
 *                      x >= centerX + fortressSize - wallThickness ||
 *                      y <= centerY - fortressSize + wallThickness || 
 *                      y >= centerY + fortressSize - wallThickness);
 * 
 * const isInnerWall = (x >= centerX - fortressSize + wallThickness * 2 && 
 *                      x <= centerX + fortressSize - wallThickness * 2 &&
 *                      y >= centerY - fortressSize + wallThickness * 2 && 
 *                      y <= centerY + fortressSize - wallThickness * 2);
 * 
 * Materialien:
 * - Äußere Mauern: STONE (Zelltyp 6)
 * - Innere Verstärkungen: METAL (Zelltyp 13) - 30% Wahrscheinlichkeit
 * - Ecktürme: METAL (Zelltyp 13)
 * 
 * Ecktürme:
 * 4 Türme an den Ecken der Festung:
 * - Turm-Radius: 12 Pixel
 * - Material: METAL
 * - Verschiedene Teams: Jeder Turm hat ein eigenes Team
 * 
 * Verwendung:
 * - Permanente Verteidigungsanlagen
 * - Strategische Karten
 * - Unzerstörbare Strukturen
 * 
 * Code-Ausschnitt:
 * private generateFortress(width: number, height: number): Uint8Array {
 *     const initialData = new Uint8Array(width * height * 4);
 *     const centerX = Math.floor(width / 2);
 *     const centerY = Math.floor(height / 2);
 *     
 *     // Äußere Mauer
 *     const wallThickness = 8;
 *     const fortressSize = 120;
 *     
 *     for (let y = centerY - fortressSize; y <= centerY + fortressSize; y++) {
 *         for (let x = centerX - fortressSize; x <= centerX + fortressSize; x++) {
 *             // ... Mauer-Logik
 *         }
 *     }
 *     
 *     return initialData;
 * }
 * 
 * Besonderheiten:
 * - Unsterbliche Strukturen: Alle Zellen haben maxAge 2^16
 * - Realistische Festungs-Architektur: Mauern, Türme, Verstärkungen
 * - Team-System: Verschiedene Teams für verschiedene Bereiche
 * - Permanente Anlage: Bleibt unverändert während der Simulation
 */

export const templateInfo = {
    name: "Festung mit Mauern",
    index: 5,
    category: "Thematisch",
    description: "Eine befestigte Anlage mit Steinmauern und Verteidigungsanlagen"
};

/**
 * Generiert eine Festung mit Mauern und Türmen
 */
export function generateFortress(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);
    const centerX = Math.floor(width / 2);
    const centerY = Math.floor(height / 2);

    // Äußere Mauer
    const wallThickness = 8;
    const fortressSize = 120;

    for (let y = centerY - fortressSize; y <= centerY + fortressSize; y++) {
        for (let x = centerX - fortressSize; x <= centerX + fortressSize; x++) {
            if (x < 0 || x >= width || y < 0 || y >= height) continue;

            const j = (y * width + x) * 4;
            const isOuterWall = (x <= centerX - fortressSize + wallThickness ||
                x >= centerX + fortressSize - wallThickness ||
                y <= centerY - fortressSize + wallThickness ||
                y >= centerY + fortressSize - wallThickness);

            const isInnerWall = (x >= centerX - fortressSize + wallThickness * 2 &&
                x <= centerX + fortressSize - wallThickness * 2 &&
                y >= centerY - fortressSize + wallThickness * 2 &&
                y <= centerY + fortressSize - wallThickness * 2);

            if (isOuterWall) {
                initialData[j] = 6; // STONE
                initialData[j + 1] = 0x00; // Team 0, keine Bewegung
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            } else if (isInnerWall && Math.random() < 0.3) {
                initialData[j] = 13; // METAL (Verstärkung)
                initialData[j + 1] = 0x10; // Team 1, keine Bewegung
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    // Ecktürme
    const towerRadius = 12;
    const towerPositions = [
        { x: centerX - fortressSize + wallThickness, y: centerY - fortressSize + wallThickness },
        { x: centerX + fortressSize - wallThickness, y: centerY - fortressSize + wallThickness },
        { x: centerX - fortressSize + wallThickness, y: centerY + fortressSize - wallThickness },
        { x: centerX + fortressSize - wallThickness, y: centerY + fortressSize - wallThickness }
    ];

    for (let i = 0; i < towerPositions.length; i++) {
        const tower = towerPositions[i];

        for (let dy = -towerRadius; dy <= towerRadius; dy++) {
            for (let dx = -towerRadius; dx <= towerRadius; dx++) {
                if (dx * dx + dy * dy > towerRadius * towerRadius) continue;

                const x = tower.x + dx;
                const y = tower.y + dy;

                if (x < 0 || x >= width || y < 0 || y >= height) continue;

                const j = (y * width + x) * 4;
                initialData[j] = 13; // METAL
                initialData[j + 1] = ((i + 2) << 4) | 0x00; // Team i+2, keine Bewegung
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    return initialData;
}
