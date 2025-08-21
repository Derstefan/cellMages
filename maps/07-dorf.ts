/**
 * Template 7: Dorf
 * 
 * Übersicht:
 * - Name: "Dorf"
 * - Index: 6
 * - Kategorie: Thematisch
 * - Beschreibung: Ein friedliches Dorf mit Häusern und Pflanzen
 * 
 * Verhalten:
 * Zentraler Dorfplatz, 6 Häuser im Kreis, umgeben von Bäumen und Pflanzen.
 * Alle sind unsterblich und bilden eine permanente Siedlung.
 * 
 * Technische Details:
 * 
 * Dorf-Struktur:
 * - Dorfplatz-Radius: 25 Pixel im Zentrum
 * - Haus-Anzahl: 6 Häuser im Kreis um den Platz
 * - Haus-Größe: 8x8 Pixel
 * - Haus-Radius: 40 Pixel vom Zentrum
 * 
 * Materialien:
 * - Dorfplatz: DIRT (Zelltyp 12)
 * - Häuser: WOOD (Zelltyp 5)
 * - Pflanzen: PLANT (Zelltyp 16) oder WOOD (Zelltyp 5)
 * 
 * Team-System:
 * - Dorfplatz: Team 0
 * - Häuser: Teams 1-6 (jedes Haus ein eigenes Team)
 * - Pflanzen: Teams 5-8 (i % 4 + 5)
 * 
 * Verwendung:
 * - Permanente Siedlungen
 * - Friedliche Umgebungen
 * - Dorf-Szenarien
 */

export const templateInfo = {
    name: "Dorf",
    index: 6,
    category: "Thematisch",
    description: "Ein friedliches Dorf mit Häusern und Pflanzen"
};

/**
 * Generiert ein friedliches Dorf mit Häusern und Pflanzen
 */
export function generateVillage(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);
    const centerX = Math.floor(width / 2);
    const centerY = Math.floor(height / 2);

    // Dorfplatz
    const villageRadius = 25;
    for (let dy = -villageRadius; dy <= villageRadius; dy++) {
        for (let dx = -villageRadius; dx <= villageRadius; dx++) {
            if (dx * dx + dy * dy > villageRadius * villageRadius) continue;

            const x = centerX + dx;
            const y = centerY + dy;

            if (x < 0 || x >= width || y < 0 || y >= height) continue;

            const j = (y * width + x) * 4;
            initialData[j] = 12; // DIRT
            initialData[j + 1] = 0x00; // Team 0, keine Bewegung
            initialData[j + 2] = 0xFF; // Unsterblich
            initialData[j + 3] = 0xFF;
        }
    }

    // Häuser im Kreis
    const houseRadius = 40;
    const houseSize = 8;
    for (let house = 0; house < 6; house++) {
        const angle = (house / 6) * 2 * Math.PI;
        const houseX = Math.floor(centerX + Math.cos(angle) * houseRadius);
        const houseY = Math.floor(centerY + Math.sin(angle) * houseRadius);

        for (let dy = -houseSize / 2; dy < houseSize / 2; dy++) {
            for (let dx = -houseSize / 2; dx < houseSize / 2; dx++) {
                const x = houseX + dx;
                const y = houseY + dy;

                if (x < 0 || x >= width || y < 0 || y >= height) continue;

                const j = (y * width + x) * 4;
                initialData[j] = 5; // WOOD
                initialData[j + 1] = ((house + 1) << 4) | 0x00; // Team house+1, keine Bewegung
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    // Pflanzen um das Dorf
    for (let i = 0; i < 20; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const distance = 60 + Math.random() * 40;
        const x = Math.floor(centerX + Math.cos(angle) * distance);
        const y = Math.floor(centerY + Math.sin(angle) * distance);

        if (x < 0 || x >= width || y < 0 || y >= height) continue;

        const j = (y * width + x) * 4;
        const plantType = Math.random() < 0.7 ? 16 : 5; // 70% PLANT, 30% WOOD
        const teamId = (i % 4) + 5;

        initialData[j] = plantType;
        initialData[j + 1] = (teamId << 4) | 0x00; // Keine Bewegung
        initialData[j + 2] = 0xFF; // Unsterblich
        initialData[j + 3] = 0xFF;
    }

    return initialData;
}
