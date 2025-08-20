/**
 * Template 13: Magischer Wald
 * 
 * Übersicht:
 * - Name: "Magischer Wald"
 * - Index: 12
 * - Kategorie: Kreativ
 * - Beschreibung: Ein verzauberter Wald mit mystischen Kreaturen und magischen Elementen
 * 
 * Verhalten:
 * Magische Bäume, Kristalle, magische Feuer. Alle Elemente sind unsterblich
 * und bilden eine permanente verzauberte Umgebung.
 * 
 * Technische Details:
 * 
 * Wald-Struktur:
 * - Magische Bäume: 25 zufällige Cluster
 * - Kristalle: 15 zufällige Cluster
 * - Magische Feuer: 8 zufällige Cluster
 * 
 * Materialien:
 * - Bäume: WOOD (Zelltyp 5)
 * - Kristalle: CRYSTAL (Zelltyp 17)
 * - Feuer: FIRE (Zelltyp 1)
 * 
 * Team-System:
 * - Bäume: Teams 1-7 (i % 7 + 1)
 * - Kristalle: Teams 8-12 (i % 5 + 8)
 * - Feuer: Teams 12-15 (i % 4 + 12)
 * 
 * Verwendung:
 * - Fantastische, verzauberte Umgebungen
 * - Magische Szenarien
 * - Mystische Wälder
 */

export const templateInfo = {
    name: "Magischer Wald",
    index: 12,
    category: "Kreativ",
    description: "Ein verzauberter Wald mit mystischen Kreaturen und magischen Elementen"
};

/**
 * Generiert einen magischen Wald mit mystischen Elementen
 */
export function generateMagicalForest(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);

    // Magische Bäume
    for (let i = 0; i < 25; i++) {
        const x = Math.floor(Math.random() * width);
        const y = Math.floor(Math.random() * height);
        const clusterRadius = 12 + Math.random() * 18;

        for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
            for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
                if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;

                const treeX = x + dx;
                const treeY = y + dy;

                if (treeX < 0 || treeX >= width || treeY < 0 || treeY >= height) continue;

                const j = (treeY * width + treeX) * 4;
                const teamId = (i % 7) + 1;

                initialData[j] = 5; // WOOD (magische Bäume)
                initialData[j + 1] = (teamId << 4) | 0x00; // Teams 1-7
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    // Kristalle
    for (let i = 0; i < 15; i++) {
        const x = Math.floor(Math.random() * width);
        const y = Math.floor(Math.random() * height);
        const clusterRadius = 8 + Math.random() * 12;

        for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
            for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
                if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;

                const crystalX = x + dx;
                const crystalY = y + dy;

                if (crystalX < 0 || crystalX >= width || crystalY < 0 || crystalY >= height) continue;

                const j = (crystalY * width + crystalX) * 4;
                const teamId = (i % 5) + 8;

                initialData[j] = 17; // CRYSTAL
                initialData[j + 1] = (teamId << 4) | 0x00; // Teams 8-12
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    // Magische Feuer
    for (let i = 0; i < 8; i++) {
        const x = Math.floor(Math.random() * width);
        const y = Math.floor(Math.random() * height);
        const clusterRadius = 6 + Math.random() * 10;

        for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
            for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
                if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;

                const fireX = x + dx;
                const fireY = y + dy;

                if (fireX < 0 || fireX >= width || fireY < 0 || fireY >= height) continue;

                const j = (fireY * width + fireX) * 4;
                const teamId = (i % 4) + 12;

                initialData[j] = 1; // FIRE (magisches Feuer)
                initialData[j + 1] = (teamId << 4) | 0x00; // Teams 12-15
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    return initialData;
}
