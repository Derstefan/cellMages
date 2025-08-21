/**
 * Template 10: Unterwasser-Welt
 * 
 * Übersicht:
 * - Name: "Unterwasser-Welt"
 * - Index: 9
 * - Kategorie: Kreativ
 * - Beschreibung: Eine Unterwasserlandschaft mit Korallen, Algen und Meereslebewesen
 * 
 * Verhalten:
 * Wasser-Hintergrund, welliger Meeresboden, Korallenriffe, Algen. Alle sind unsterblich
 * und bilden eine permanente maritime Umgebung.
 * 
 * Technische Details:
 * 
 * Unterwasser-Struktur:
 * - Wasser: Vollständiger Hintergrund
 * - Meeresboden: Wellenförmig (sinus-basiert) bei 80% der Höhe
 * - Korallenriffe: 15 zufällige Cluster
 * - Algen: 25 zufällige Pflanzen
 * 
 * Materialien:
 * - Wasser: WATER (Zelltyp 2)
 * - Meeresboden: DIRT (Zelltyp 12)
 * - Korallen: CRYSTAL (Zelltyp 17)
 * - Algen: PLANT (Zelltyp 16)
 * 
 * Team-System:
 * - Wasser: Team 0
 * - Meeresboden: Team 1
 * - Korallen: Teams 2-7 (i % 6 + 2)
 * - Algen: Teams 8-11 (i % 4 + 8)
 * 
 * Verwendung:
 * - Maritime, Unterwasser-Umgebungen
 * - Ozean-Szenarien
 * - Unterwasser-Exploration
 */

export const templateInfo = {
    name: "Unterwasser-Welt",
    index: 9,
    category: "Kreativ",
    description: "Eine Unterwasserlandschaft mit Korallen, Algen und Meereslebewesen"
};

/**
 * Generiert eine Unterwasserlandschaft mit Korallen und Algen
 */
export function generateUnderwaterWorld(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);

    // Wasser-Hintergrund
    for (let i = 0; i < initialData.length; i += 4) {
        initialData[i] = 2; // WATER
        initialData[i + 1] = 0x00; // Team 0, keine Bewegung
        initialData[i + 2] = 0xFF; // Unsterblich
        initialData[i + 3] = 0xFF;
    }

    // Welliger Meeresboden
    for (let x = 0; x < width; x++) {
        const waveHeight = Math.sin(x * 0.1) * 20;
        const seabedY = Math.floor(height * 0.8) + waveHeight;

        for (let y = seabedY; y < height; y++) {
            const j = (y * width + x) * 4;
            initialData[j] = 12; // DIRT (Meeresboden)
            initialData[j + 1] = 0x10; // Team 1, keine Bewegung
            initialData[j + 2] = 0xFF; // Unsterblich
            initialData[j + 3] = 0xFF;
        }
    }

    // Korallenriffe
    for (let i = 0; i < 15; i++) {
        const x = Math.floor(Math.random() * width);
        const y = Math.floor(Math.random() * height * 0.6) + height * 0.2;
        const clusterRadius = 8 + Math.random() * 12;

        for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
            for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
                if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;

                const coralX = x + dx;
                const coralY = y + dy;

                if (coralX < 0 || coralX >= width || coralY < 0 || coralY >= height) continue;

                const j = (coralY * width + coralX) * 4;
                initialData[j] = 17; // CRYSTAL (Korallen)
                initialData[j + 1] = ((i % 6 + 2) << 4) | 0x00; // Teams 2-7
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    // Algen
    for (let i = 0; i < 25; i++) {
        const x = Math.floor(Math.random() * width);
        const y = Math.floor(Math.random() * height * 0.4) + height * 0.6;
        const clusterRadius = 5 + Math.random() * 8;

        for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
            for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
                if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;

                const algaeX = x + dx;
                const algaeY = y + dy;

                if (algaeX < 0 || algaeX >= width || algaeY < 0 || algaeY >= height) continue;

                const j = (algaeY * width + algaeX) * 4;
                initialData[j] = 16; // PLANT (Algen)
                initialData[j + 1] = ((i % 4 + 8) << 4) | 0x00; // Teams 8-11
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    return initialData;
}
