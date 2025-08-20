/**
 * Template 15: Eis-Palast
 * 
 * Übersicht:
 * - Name: "Eis-Palast"
 * - Index: 14
 * - Kategorie: Kreativ
 * - Beschreibung: Ein majestätischer Palast aus Eis und Schnee
 * 
 * Verhalten:
 * Eiswände, Schnee-Dekorationen, kristalline Strukturen. Alle sind unsterblich
 * und bilden eine permanente eisige Palastanlage.
 * 
 * Technische Details:
 * 
 * Palast-Struktur:
 * - Palast-Größe: 100x80 Pixel
 * - Eiswände: 6 Pixel dick
 * - Zentrum: Mittig auf der Karte
 * 
 * Materialien:
 * - Wände: ICE (Zelltyp 7)
 * - Dekorationen: CRYSTAL (Zelltyp 17)
 * - Schnee: SNOW (Zelltyp 3)
 * 
 * Team-System:
 * - Wände: Team 0
 * - Dekorationen: Teams 1-7 (i % 7 + 1)
 * - Schnee: Teams 8-10 (i % 3 + 8)
 * 
 * Verwendung:
 * - Eisige, winterliche Umgebungen
 * - Palast-Szenarien
 * - Winter-Maps
 */

export const templateInfo = {
    name: "Eis-Palast",
    index: 14,
    category: "Kreativ",
    description: "Ein majestätischer Palast aus Eis und Schnee"
};

/**
 * Generiert einen Eis-Palast mit kristallinen Strukturen
 */
export function generateIcePalace(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);
    const centerX = Math.floor(width / 2);
    const centerY = Math.floor(height / 2);

    // Palast-Grundstruktur
    const palaceWidth = 100;
    const palaceHeight = 80;
    const wallThickness = 6;

    for (let y = centerY - palaceHeight / 2; y <= centerY + palaceHeight / 2; y++) {
        for (let x = centerX - palaceWidth / 2; x <= centerX + palaceWidth / 2; x++) {
            if (x < 0 || x >= width || y < 0 || y >= height) continue;

            const j = (y * width + x) * 4;
            const isOuterWall = (x <= centerX - palaceWidth / 2 + wallThickness ||
                x >= centerX + palaceWidth / 2 - wallThickness ||
                y <= centerY - palaceHeight / 2 + wallThickness ||
                y >= centerY + palaceHeight / 2 - wallThickness);

            if (isOuterWall) {
                initialData[j] = 7; // ICE (Eiswände)
                initialData[j + 1] = 0x00; // Team 0, keine Bewegung
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    // Kristall-Dekorationen
    for (let i = 0; i < 20; i++) {
        const x = centerX + (Math.random() - 0.5) * (palaceWidth - wallThickness * 2);
        const y = centerY + (Math.random() - 0.5) * (palaceHeight - wallThickness * 2);
        const clusterRadius = 3 + Math.random() * 5;

        for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
            for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
                if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;

                const crystalX = Math.floor(x + dx);
                const crystalY = Math.floor(y + dy);

                if (crystalX < 0 || crystalX >= width || crystalY < 0 || crystalY >= height) continue;

                const j = (crystalY * width + crystalX) * 4;
                const teamId = (i % 7) + 1;

                initialData[j] = 17; // CRYSTAL (Dekorationen)
                initialData[j + 1] = (teamId << 4) | 0x00; // Teams 1-7
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    // Schnee-Dekorationen
    for (let i = 0; i < 15; i++) {
        const x = centerX + (Math.random() - 0.5) * (palaceWidth + 50);
        const y = centerY + (Math.random() - 0.5) * (palaceHeight + 50);
        const clusterRadius = 2 + Math.random() * 4;

        for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
            for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
                if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;

                const snowX = Math.floor(x + dx);
                const snowY = Math.floor(y + dy);

                if (snowX < 0 || snowX >= width || snowY < 0 || snowY >= height) continue;

                const j = (snowY * width + snowX) * 4;
                const teamId = (i % 3) + 8;

                initialData[j] = 3; // SNOW
                initialData[j + 1] = (teamId << 4) | 0x00; // Teams 8-10
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    return initialData;
}
