/**
 * Template 16: Vulkan-Archipel
 * 
 * Übersicht:
 * - Name: "Vulkan-Archipel"
 * - Index: 15
 * - Kategorie: Kreativ
 * - Beschreibung: Eine Inselgruppe mit aktiven Vulkanen und vulkanischen Inseln
 * 
 * Verhalten:
 * 5 vulkanische Inseln, jede mit Lava, Feuer und Stein. Alle sind unsterblich
 * und bilden eine permanente vulkanische Inselgruppe.
 * 
 * Technische Details:
 * 
 * Archipel-Struktur:
 * - Anzahl Inseln: 5 zufällig platzierte Inseln
 * - Insel-Radius: 20-40 Pixel (zufällig)
 * - Insel-Abstand: Mindestens 60 Pixel zwischen den Zentren
 * 
 * Materialien:
 * - Inseln: STONE (Zelltyp 6)
 * - Lava: LAVA (Zelltyp 8)
 * - Feuer: FIRE (Zelltyp 1)
 * 
 * Team-System:
 * - Jede Insel: Eigenes Team (0-4)
 * - Lava: Team der Insel + 5
 * - Feuer: Team der Insel + 10
 * 
 * Verwendung:
 * - Vulkanische Inselgruppen
 * - Archipel-Szenarien
 * - Vulkan-Exploration
 */

export const templateInfo = {
    name: "Vulkan-Archipel",
    index: 15,
    category: "Kreativ",
    description: "Eine Inselgruppe mit aktiven Vulkanen und vulkanischen Inseln"
};

/**
 * Generiert ein vulkanisches Archipel mit mehreren Inseln
 */
export function generateVolcanicArchipelago(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);
    const centerX = Math.floor(width / 2);
    const centerY = Math.floor(height / 2);

    // 5 vulkanische Inseln
    const islandPositions: Array<{ x: number, y: number, radius: number }> = [];

    for (let i = 0; i < 5; i++) {
        let attempts = 0;
        let x: number, y: number;

        // Versuche, eine Insel zu platzieren, die nicht zu nah an anderen liegt
        do {
            x = Math.floor(Math.random() * width);
            y = Math.floor(Math.random() * height);
            attempts++;
        } while (attempts < 100 && islandPositions.some(island =>
            Math.sqrt((island.x - x) ** 2 + (island.y - y) ** 2) < 60
        ));

        const radius = 20 + Math.random() * 20;
        islandPositions.push({ x, y, radius });

        // Insel generieren
        for (let dy = -radius; dy <= radius; dy++) {
            for (let dx = -radius; dx <= radius; dx++) {
                if (dx * dx + dy * dy > radius * radius) continue;

                const islandX = x + dx;
                const islandY = y + dy;

                if (islandX < 0 || islandX >= width || islandY < 0 || islandY >= height) continue;

                const j = (islandY * width + islandX) * 4;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < radius * 0.3) {
                    initialData[j] = 8; // LAVA (Vulkan-Zentrum)
                    initialData[j + 1] = ((i + 5) << 4) | 0x00; // Team der Insel + 5
                    initialData[j + 2] = 0xFF; // Unsterblich
                    initialData[j + 3] = 0xFF;
                } else if (distance < radius * 0.7) {
                    initialData[j] = 1; // FIRE (Feuer-Ring)
                    initialData[j + 1] = ((i + 10) << 4) | 0x00; // Team der Insel + 10
                    initialData[j + 2] = 0xFF; // Unsterblich
                    initialData[j + 3] = 0xFF;
                } else {
                    initialData[j] = 6; // STONE (Insel-Rand)
                    initialData[j + 1] = (i << 4) | 0x00; // Team der Insel
                    initialData[j + 2] = 0xFF; // Unsterblich
                    initialData[j + 3] = 0xFF;
                }
            }
        }
    }

    return initialData;
}
