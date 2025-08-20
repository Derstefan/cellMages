/**
 * Template 11: Kristall-Höhle
 * 
 * Übersicht:
 * - Name: "Kristall-Höhle"
 * - Index: 10
 * - Kategorie: Kreativ
 * - Beschreibung: Eine Höhle voller funkelnder Kristalle und Edelsteine
 * 
 * Verhalten:
 * Steinwände, verschiedene Kristallarten (CRYSTAL, GOLD, DIAMOND), glitzernde Partikel.
 * Alle sind unsterblich und bilden eine permanente mystische Höhle.
 * 
 * Technische Details:
 * 
 * Höhlen-Struktur:
 * - Wände: Vollständiger Stein-Hintergrund
 * - Kristalle: 30 zufällige Cluster
 * - Glitzer: 50 zufällige Partikel
 * 
 * Materialien:
 * - Wände: STONE (Zelltyp 6)
 * - Kristalle: CRYSTAL (17), GOLD (24), DIAMOND (26)
 * - Glitzer: CRYSTAL (Zelltyp 17)
 * 
 * Team-System:
 * - Wände: Team 0
 * - Kristalle: Teams 1-7 (i % 7 + 1)
 * - Glitzer: Teams 8-12 (i % 5 + 8)
 * 
 * Verwendung:
 * - Mystische, unterirdische Höhlen
 * - Schatz-Szenarien
 * - Kristall-Exploration
 */

export const templateInfo = {
    name: "Kristall-Höhle",
    index: 10,
    category: "Kreativ",
    description: "Eine Höhle voller funkelnder Kristalle und Edelsteine"
};

/**
 * Generiert eine Kristallhöhle mit verschiedenen Edelsteinen
 */
export function generateCrystalCave(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);

    // Steinwände als Hintergrund
    for (let i = 0; i < initialData.length; i += 4) {
        initialData[i] = 6; // STONE
        initialData[i + 1] = 0x00; // Team 0, keine Bewegung
        initialData[i + 2] = 0xFF; // Unsterblich
        initialData[i + 3] = 0xFF;
    }

    // Kristall-Cluster
    for (let i = 0; i < 30; i++) {
        const x = Math.floor(Math.random() * width);
        const y = Math.floor(Math.random() * height);
        const clusterRadius = 10 + Math.random() * 15;

        for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
            for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
                if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;

                const crystalX = x + dx;
                const crystalY = y + dy;

                if (crystalX < 0 || crystalX >= width || crystalY < 0 || crystalY >= height) continue;

                const j = (crystalY * width + crystalX) * 4;
                const crystalTypes = [17, 24, 26]; // CRYSTAL, GOLD, DIAMOND
                const crystalType = crystalTypes[Math.floor(Math.random() * crystalTypes.length)];
                const teamId = (i % 7) + 1;

                initialData[j] = crystalType;
                initialData[j + 1] = (teamId << 4) | 0x00; // Teams 1-7
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    // Glitzer-Partikel
    for (let i = 0; i < 50; i++) {
        const x = Math.floor(Math.random() * width);
        const y = Math.floor(Math.random() * height);

        if (x < 0 || x >= width || y < 0 || y >= height) continue;

        const j = (y * width + x) * 4;
        const teamId = (i % 5) + 8;

        initialData[j] = 17; // CRYSTAL (Glitzer)
        initialData[j + 1] = (teamId << 4) | 0x00; // Teams 8-12
        initialData[j + 2] = 0xFF; // Unsterblich
        initialData[j + 3] = 0xFF;
    }

    return initialData;
}
