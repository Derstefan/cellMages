/**
 * Template 5: Vulkan-Land
 * 
 * Übersicht:
 * - Name: "Vulkan-Land"
 * - Index: 4
 * - Kategorie: Thematisch
 * - Beschreibung: Ein vulkanisches Gebiet mit Lava, Stein und Feuer - unsterbliche Zellen
 * 
 * Verhalten:
 * Zentrale Lava-Quelle, umgeben von Feuer und Stein. Alle Zellen sind unsterblich (maxAge 2^16),
 * was eine permanente vulkanische Landschaft erzeugt.
 * 
 * Technische Details:
 * 
 * Vulkan-Struktur:
 * - Vulkan-Radius: 30 Pixel um das Zentrum
 * - Lava-Zentrum: Innerhalb von 15 Pixel Radius
 * - Feuer-Ring: 15-25 Pixel vom Zentrum
 * - Stein-Außenbereich: 25-30 Pixel vom Zentrum
 * 
 * Zelltypen:
 * if (distance < 15) {
 *     initialData[j] = 8; // LAVA
 * } else if (distance < 25) {
 *     initialData[j] = 1; // FIRE
 * } else {
 *     initialData[j] = 6; // STONE
 * }
 * 
 * Unsterbliche Zellen:
 * Alle Zellen verwenden maxAge = 2^16 - 1 (0xFFFF):
 * initialData[j + 2] = 0xFF; // Unsterblich (2^16 - 1)
 * initialData[j + 3] = 0xFF;
 * 
 * Zusätzliche Cluster:
 * 8 Feuer- und Stein-Cluster in einem Radius von 80-120 Pixel um das Zentrum.
 * 
 * Verwendung:
 * - Permanente vulkanische Landschaften
 * - Unzerstörbare Umgebungen
 * - Thematische Maps für Vulkan-Szenarien
 * 
 * Code-Ausschnitt:
 * private generateVolcanicLand(width: number, height: number): Uint8Array {
 *     const initialData = new Uint8Array(width * height * 4);
 *     const centerX = Math.floor(width / 2);
 *     const centerY = Math.floor(height / 2);
 *     
 *     // Vulkan-Zentrum mit Lava
 *     const volcanoRadius = 30;
 *     for (let dy = -volcanoRadius; dy <= volcanoRadius; dy++) {
 *         for (let dx = -volcanoRadius; dx <= volcanoRadius; dx++) {
 *             if (dx * dx + dy * dy > volcanoRadius * volcanoRadius) continue;
 *             
 *             const distance = Math.sqrt(dx * dx + dy * dy);
 *             // ... Zelltyp-Zuordnung basierend auf Distanz
 *         }
 *     }
 *     
 *     return initialData;
 * }
 * 
 * Besonderheiten:
 * - Unsterbliche Zellen: Alle Zellen haben maxAge 2^16
 * - Realistische Vulkan-Struktur: Lava → Feuer → Stein
 * - Zusätzliche Cluster: 8 weitere vulkanische Bereiche
 * - Permanente Landschaft: Bleibt unverändert während der Simulation
 */

export const templateInfo = {
    name: "Vulkan-Land",
    index: 4,
    category: "Thematisch",
    description: "Ein vulkanisches Gebiet mit Lava, Stein und Feuer - unsterbliche Zellen"
};

/**
 * Generiert ein vulkanisches Gebiet mit Lava, Feuer und Stein
 */
export function generateVolcanicLand(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);
    const centerX = Math.floor(width / 2);
    const centerY = Math.floor(height / 2);

    // Vulkan-Zentrum mit Lava
    const volcanoRadius = 30;
    for (let dy = -volcanoRadius; dy <= volcanoRadius; dy++) {
        for (let dx = -volcanoRadius; dx <= volcanoRadius; dx++) {
            if (dx * dx + dy * dy > volcanoRadius * volcanoRadius) continue;

            const x = centerX + dx;
            const y = centerY + dy;

            if (x < 0 || x >= width || y < 0 || y >= height) continue;

            const distance = Math.sqrt(dx * dx + dy * dy);
            const j = (y * width + x) * 4;
            let cellType: number;

            if (distance < 15) {
                cellType = 8; // LAVA
            } else if (distance < 25) {
                cellType = 1; // FIRE
            } else {
                cellType = 6; // STONE
            }

            const teamId = Math.floor(Math.random() * 7);
            const direction = Math.floor(Math.random() * 9);

            initialData[j] = cellType;
            initialData[j + 1] = (teamId << 4) | direction;
            initialData[j + 2] = 0xFF; // Unsterblich (2^16 - 1)
            initialData[j + 3] = 0xFF;
        }
    }

    // Zusätzliche Feuer- und Stein-Cluster
    for (let i = 0; i < 8; i++) {
        const clusterX = centerX + (Math.random() - 0.5) * 200;
        const clusterY = centerY + (Math.random() - 0.5) * 200;
        const clusterRadius = 10 + Math.random() * 15;

        for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
            for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
                if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;

                const x = Math.floor(clusterX + dx);
                const y = Math.floor(clusterY + dy);

                if (x < 0 || x >= width || y < 0 || y >= height) continue;

                const j = (y * width + x) * 4;
                const cellType = Math.random() < 0.6 ? 1 : 6; // 60% Feuer, 40% Stein
                const teamId = i % 7;
                const direction = Math.floor(Math.random() * 9);

                initialData[j] = cellType;
                initialData[j + 1] = (teamId << 4) | direction;
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    return initialData;
}
