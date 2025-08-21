/**
 * Template 8: Landschaft
 * 
 * Übersicht:
 * - Name: "Landschaft"
 * - Index: 7
 * - Kategorie: Thematisch
 * - Beschreibung: Eine natürliche Landschaft mit Bergen, Wasser und Wäldern
 * 
 * Verhalten:
 * Bergkette im Hintergrund, Fluss durch die Mitte, Wälder an den Seiten.
 * Alle natürlichen Elemente sind unsterblich und bilden eine permanente Landschaft.
 * 
 * Technische Details:
 * 
 * Landschaft-Struktur:
 * - Berge: Alle 20 Pixel, wellenförmige Höhen (sinus-basiert)
 * - Fluss: Durch die Mitte, 8 Pixel breit
 * - Wälder: 15 zufällige Baum-Cluster an den Seiten
 * 
 * Materialien:
 * - Berge: CRYSTAL (Schnee), GRANITE, STONE
 * - Fluss: WATER (Zelltyp 2)
 * - Wälder: PLANT (Zelltyp 16) oder WOOD (Zelltyp 5)
 * 
 * Team-System:
 * - Berge: Teams 0-2 (basierend auf Höhe)
 * - Fluss: Team 3
 * - Wälder: Teams 4-8 (i % 5 + 4)
 * 
 * Verwendung:
 * - Permanente natürliche Landschaften
 * - Umgebungs-Szenarien
 * - Natürliche Maps
 */

export const templateInfo = {
    name: "Landschaft",
    index: 7,
    category: "Thematisch",
    description: "Eine natürliche Landschaft mit Bergen, Wasser und Wäldern"
};

/**
 * Generiert eine natürliche Landschaft mit Bergen, Fluss und Wäldern
 */
export function generateLandscape(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);

    // Bergkette im Hintergrund
    for (let x = 0; x < width; x += 20) {
        const waveHeight = Math.sin(x * 0.05) * 30;
        const mountainY = Math.floor(height * 0.2) + waveHeight;

        for (let y = 0; y < mountainY; y++) {
            const j = (y * width + x) * 4;
            let mountainType: number;

            if (y < mountainY * 0.3) {
                mountainType = 17; // CRYSTAL (Schnee)
            } else if (y < mountainY * 0.7) {
                mountainType = 14; // GRANITE
            } else {
                mountainType = 6; // STONE
            }

            const teamId = Math.floor(y / (mountainY / 3));

            initialData[j] = mountainType;
            initialData[j + 1] = (teamId << 4) | 0x00; // Keine Bewegung
            initialData[j + 2] = 0xFF; // Unsterblich
            initialData[j + 3] = 0xFF;
        }
    }

    // Fluss durch die Mitte
    const riverY = Math.floor(height / 2);
    const riverWidth = 8;

    for (let x = 0; x < width; x++) {
        for (let y = riverY - riverWidth / 2; y < riverY + riverWidth / 2; y++) {
            if (y < 0 || y >= height) continue;

            const j = (y * width + x) * 4;
            initialData[j] = 2; // WATER
            initialData[j + 1] = 0x30; // Team 3, keine Bewegung
            initialData[j + 2] = 0xFF; // Unsterblich
            initialData[j + 3] = 0xFF;
        }
    }

    // Wälder an den Seiten
    for (let i = 0; i < 15; i++) {
        const side = i % 2 === 0 ? 0 : width - 1; // Links oder rechts
        const x = side + (Math.random() - 0.5) * 100;
        const y = Math.random() * height;

        if (x < 0 || x >= width || y < 0 || y >= height) continue;

        const clusterRadius = 15 + Math.random() * 20;

        for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
            for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
                if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;

                const treeX = Math.floor(x + dx);
                const treeY = Math.floor(y + dy);

                if (treeX < 0 || treeX >= width || treeY < 0 || treeY >= height) continue;

                const j = (treeY * width + treeX) * 4;
                const treeType = Math.random() < 0.6 ? 16 : 5; // 60% PLANT, 40% WOOD
                const teamId = (i % 5) + 4;

                initialData[j] = treeType;
                initialData[j + 1] = (teamId << 4) | 0x00; // Keine Bewegung
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    return initialData;
}
