/**
 * Template 14: Wüsten-Oase
 * 
 * Übersicht:
 * - Name: "Wüsten-Oase"
 * - Index: 13
 * - Kategorie: Kreativ
 * - Beschreibung: Eine Oase in der Wüste mit Wasser, Palmen und Sanddünen
 * 
 * Verhalten:
 * Sand-Hintergrund, wellige Dünen, zentrale Oase mit Wasser, Gras und Palmen.
 * Alle sind unsterblich und bilden eine permanente Wüstenlandschaft.
 * 
 * Technische Details:
 * 
 * Wüsten-Struktur:
 * - Sand: Vollständiger Hintergrund
 * - Dünen: Wellenförmig alle 15 Pixel (sinus-basiert)
 * - Oase: Zentrale Wasserquelle mit 35 Pixel Radius
 * 
 * Materialien:
 * - Sand: SAND (Zelltyp 4)
 * - Wasser: WATER (Zelltyp 2)
 * - Gras: PLANT (Zelltyp 16)
 * - Palmen: WOOD (Zelltyp 5)
 * 
 * Team-System:
 * - Sand: Teams 0-1
 * - Wasser: Team 2
 * - Gras: Team 3
 * - Palmen: Team 4
 * 
 * Verwendung:
 * - Wüstenartige, trockene Landschaften
 * - Oasen-Szenarien
 * - Wüsten-Exploration
 */

export const templateInfo = {
    name: "Wüsten-Oase",
    index: 13,
    category: "Kreativ",
    description: "Eine Oase in der Wüste mit Wasser, Palmen und Sanddünen"
};

/**
 * Generiert eine Wüsten-Oase mit Sanddünen und Wasser
 */
export function generateDesertOasis(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);
    const centerX = Math.floor(width / 2);
    const centerY = Math.floor(height / 2);

    // Sand-Hintergrund
    for (let i = 0; i < initialData.length; i += 4) {
        initialData[i] = 4; // SAND
        initialData[i + 1] = (Math.floor(Math.random() * 2) << 4) | 0x00; // Teams 0-1
        initialData[i + 2] = 0xFF; // Unsterblich
        initialData[i + 3] = 0xFF;
    }

    // Wellige Sanddünen
    for (let x = 0; x < width; x += 15) {
        const waveHeight = Math.sin(x * 0.1) * 15;
        const duneY = Math.floor(height * 0.3) + waveHeight;

        for (let y = duneY; y < height; y++) {
            const j = (y * width + x) * 4;
            initialData[j] = 4; // SAND (Dünen)
            initialData[j + 1] = 0x10; // Team 1, keine Bewegung
            initialData[j + 2] = 0xFF; // Unsterblich
            initialData[j + 3] = 0xFF;
        }
    }

    // Zentrale Oase
    const oasisRadius = 35;
    for (let dy = -oasisRadius; dy <= oasisRadius; dy++) {
        for (let dx = -oasisRadius; dx <= oasisRadius; dx++) {
            if (dx * dx + dy * dy > oasisRadius * oasisRadius) continue;

            const x = centerX + dx;
            const y = centerY + dy;

            if (x < 0 || x >= width || y < 0 || y >= height) continue;

            const j = (y * width + x) * 4;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 20) {
                initialData[j] = 2; // WATER
                initialData[j + 1] = 0x20; // Team 2, keine Bewegung
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            } else if (distance < 30) {
                initialData[j] = 16; // PLANT (Gras)
                initialData[j + 1] = 0x30; // Team 3, keine Bewegung
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            } else {
                initialData[j] = 5; // WOOD (Palmen)
                initialData[j + 1] = 0x40; // Team 4, keine Bewegung
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    return initialData;
}
