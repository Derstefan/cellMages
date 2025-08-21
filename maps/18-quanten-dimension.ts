/**
 * Template 18: Quanten-Dimension
 * 
 * Übersicht:
 * - Name: "Quanten-Dimension"
 * - Index: 17
 * - Kategorie: Kreativ
 * - Beschreibung: Eine andere Dimension mit seltsamen Quanten-Phänomenen
 * 
 * Verhalten:
 * Quanten-Partikel, wellenförmige Energie, Quanten-Felder. Alle Elemente sind unsterblich
 * und bilden eine permanente andere Dimension.
 * 
 * Technische Details:
 * 
 * Quanten-Partikel:
 * - Anzahl: 100 zufällig verteilte Partikel
 * - Partikel-Typen: ELECTRICITY (18), LIGHTNING (25), PLASMA (27)
 * - Verteilung: Zufällig über die gesamte Karte
 * 
 * Quanten-Wellen:
 * // Quanten-Wellen
 * for (let x = 0; x < width; x += 8) {
 *     const waveHeight = Math.sin(x * 0.1) * 20;
 *     const waveY = Math.floor(height / 2) + waveHeight;
 *     
 *     for (let y = waveY - 5; y < waveY + 5; y++) {
 *         // Wellen-Elemente generieren
 *     }
 * }
 * 
 * Quanten-Felder:
 * - Anzahl: 8 zufällig platzierte Felder
 * - Feld-Radius: 15-35 Pixel (zufällig)
 * - Material: PLASMA (Zelltyp 27)
 * - Dichte: 40% Wahrscheinlichkeit
 * 
 * Team-System:
 * - Partikel: Teams 1-7 (i % 7 + 1)
 * - Wellen: Teams 2-8 ((x / 8) % 7 + 2)
 * - Felder: Teams 8-13 (i % 6 + 8)
 * 
 * Verwendung:
 * - Wissenschaftliche, andere Dimensionen
 * - Quanten-Physik Visualisierungen
 * - Futuristische Szenarien
 */

export const templateInfo = {
    name: "Quanten-Dimension",
    index: 17,
    category: "Kreativ",
    description: "Eine andere Dimension mit seltsamen Quanten-Phänomenen"
};

/**
 * Generiert eine Quanten-Dimension mit mystischen Phänomenen
 */
export function generateQuantumDimension(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);

    // Quanten-Partikel
    for (let i = 0; i < 100; i++) {
        const x = Math.floor(Math.random() * width);
        const y = Math.floor(Math.random() * height);

        if (x < 0 || x >= width || y < 0 || y >= height) continue;

        const j = (y * width + x) * 4;
        const particleTypes = [18, 25, 27]; // ELECTRICITY, LIGHTNING, PLASMA
        const particleType = particleTypes[Math.floor(Math.random() * particleTypes.length)];
        const teamId = (i % 7) + 1;

        initialData[j] = particleType;
        initialData[j + 1] = (teamId << 4) | 0x00; // Teams 1-7
        initialData[j + 2] = 0xFF; // Unsterblich
        initialData[j + 3] = 0xFF;
    }

    // Quanten-Wellen
    for (let x = 0; x < width; x += 8) {
        const waveHeight = Math.sin(x * 0.1) * 20;
        const waveY = Math.floor(height / 2) + waveHeight;

        for (let y = waveY - 5; y < waveY + 5; y++) {
            if (y < 0 || y >= height) continue;

            const j = (y * width + x) * 4;
            const teamId = ((x / 8) % 7) + 2;

            initialData[j] = 18; // ELECTRICITY (Wellen)
            initialData[j + 1] = (teamId << 4) | 0x00; // Teams 2-8
            initialData[j + 2] = 0xFF; // Unsterblich
            initialData[j + 3] = 0xFF;
        }
    }

    // Quanten-Felder
    for (let i = 0; i < 8; i++) {
        const x = Math.floor(Math.random() * width);
        const y = Math.floor(Math.random() * height);
        const fieldRadius = 15 + Math.random() * 20;

        for (let dy = -fieldRadius; dy <= fieldRadius; dy++) {
            for (let dx = -fieldRadius; dx <= fieldRadius; dx++) {
                if (dx * dx + dy * dy > fieldRadius * fieldRadius) continue;

                const fieldX = x + dx;
                const fieldY = y + dy;

                if (fieldX < 0 || fieldX >= width || fieldY < 0 || fieldY >= height) continue;

                if (Math.random() < 0.4) { // 40% Wahrscheinlichkeit
                    const j = (fieldY * width + fieldX) * 4;
                    const teamId = (i % 6) + 8;

                    initialData[j] = 27; // PLASMA (Quanten-Felder)
                    initialData[j + 1] = (teamId << 4) | 0x00; // Teams 8-13
                    initialData[j + 2] = 0xFF; // Unsterblich
                    initialData[j + 3] = 0xFF;
                }
            }
        }
    }

    return initialData;
}
