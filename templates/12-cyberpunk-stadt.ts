/**
 * Template 12: Cyberpunk-Stadt
 * 
 * Übersicht:
 * - Name: "Cyberpunk-Stadt"
 * - Index: 11
 * - Kategorie: Kreativ
 * - Beschreibung: Eine futuristische Stadt mit Hochhäusern, Straßen und Technologie
 * 
 * Verhalten:
 * Rasterförmige Straßen, Hochhäuser, Neon-Lichter. Alle Strukturen sind unsterblich
 * und bilden eine permanente futuristische Stadt.
 * 
 * Technische Details:
 * 
 * Straßen-System:
 * - Straßen-Breite: 4 Pixel
 * - Raster-Abstand: 40 Pixel zwischen den Straßen
 * - Material: METAL (Zelltyp 13)
 * 
 * Hochhäuser:
 * - Gebäude-Breite: 30 Pixel
 * - Gebäude-Höhe: 20-50 Pixel (zufällig)
 * - Material: STONE (Zelltyp 6)
 * - Platzierung: In den Blöcken zwischen den Straßen
 * 
 * Neon-Lichter:
 * - Anzahl: 20 zufällig platzierte Neon-Lichter
 * - Neon-Radius: 2 Pixel
 * - Material: ELECTRICITY (Zelltyp 18)
 * - Dichte: 60% Wahrscheinlichkeit
 * 
 * Team-System:
 * - Straßen: Team 0
 * - Gebäude: Teams 1-7 basierend auf Position
 * - Neon-Lichter: Teams 2-7
 * 
 * Verwendung:
 * - Futuristische, urbane Szenarien
 * - Cyberpunk-Atmosphäre
 * - Permanente Stadtstrukturen
 */

export const templateInfo = {
    name: "Cyberpunk-Stadt",
    index: 11,
    category: "Kreativ",
    description: "Eine futuristische Stadt mit Hochhäusern, Straßen und Technologie"
};

/**
 * Generiert eine Cyberpunk-Stadt mit Hochhäusern und Neon-Lichtern
 */
export function generateCyberpunkCity(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);

    // Straßen im Raster
    const streetWidth = 4;
    for (let x = 0; x < width; x += 40) {
        for (let y = 0; y < height; y++) {
            const j = (y * width + x) * 4;
            initialData[j] = 13; // METAL (Straßen)
            initialData[j + 1] = 0x00; // Team 0, keine Bewegung
            initialData[j + 2] = 0xFF; // Unsterblich
            initialData[j + 3] = 0xFF;
        }
    }

    for (let y = 0; y < height; y += 40) {
        for (let x = 0; x < width; x++) {
            const j = (y * width + x) * 4;
            initialData[j] = 13; // METAL (Straßen)
            initialData[j + 1] = 0x00; // Team 0, keine Bewegung
            initialData[j + 2] = 0xFF; // Unsterblich
            initialData[j + 3] = 0xFF;
        }
    }

    // Hochhäuser
    for (let blockX = 0; blockX < width; blockX += 40) {
        for (let blockY = 0; blockY < height; blockY += 40) {
            if (blockX % 80 === 0 || blockY % 80 === 0) continue; // Straßen überspringen

            const buildingWidth = 30;
            const buildingHeight = 20 + Math.random() * 30;

            for (let y = blockY; y < blockY + buildingHeight; y++) {
                for (let x = blockX; x < blockX + buildingWidth; x++) {
                    if (x < 0 || x >= width || y < 0 || y >= height) continue;

                    const j = (y * width + x) * 4;
                    const teamId = ((blockX / 40) + (blockY / 40)) % 7 + 1;

                    initialData[j] = 6; // STONE (Gebäude)
                    initialData[j + 1] = (teamId << 4) | 0x00; // Teams 1-7
                    initialData[j + 2] = 0xFF; // Unsterblich
                    initialData[j + 3] = 0xFF;
                }
            }
        }
    }

    // Neon-Lichter
    for (let i = 0; i < 20; i++) {
        const x = Math.floor(Math.random() * width);
        const y = Math.floor(Math.random() * height);
        const neonRadius = 2;

        for (let dy = -neonRadius; dy <= neonRadius; dy++) {
            for (let dx = -neonRadius; dx <= neonRadius; dx++) {
                if (dx * dx + dy * dy > neonRadius * neonRadius) continue;

                const neonX = x + dx;
                const neonY = y + dy;

                if (neonX < 0 || neonX >= width || neonY < 0 || neonY >= height) continue;

                if (Math.random() < 0.6) { // 60% Wahrscheinlichkeit
                    const j = (neonY * width + neonX) * 4;
                    const teamId = (i % 6) + 2;

                    initialData[j] = 18; // ELECTRICITY (Neon)
                    initialData[j + 1] = (teamId << 4) | 0x00; // Teams 2-7
                    initialData[j + 2] = 0xFF; // Unsterblich
                    initialData[j + 3] = 0xFF;
                }
            }
        }
    }

    return initialData;
}
