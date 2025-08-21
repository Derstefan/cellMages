/**
 * Template 9: Spiral-Galaxie
 * 
 * Übersicht:
 * - Name: "Spiral-Galaxie"
 * - Index: 8
 * - Kategorie: Kreativ
 * - Beschreibung: Eine spiralförmige Galaxie mit Sternen und Nebeln
 * 
 * Verhalten:
 * 4 Spiralarme mit Sternen, zentrale Sternenansammlung. Alle Himmelskörper sind unsterblich
 * und bilden eine permanente kosmische Landschaft.
 * 
 * Technische Details:
 * 
 * Galaxie-Struktur:
 * - Spiralarme: 4 Arme, die sich vom Zentrum auswinden
 * - Maximaler Radius: 1/2.5 der kleineren Bildschirmdimension
 * - Radius-Schritt: 3 Pixel zwischen den Sternen
 * 
 * Spiral-Mathematik:
 * const spiralAngle = armAngle + (radius / 50) * 2 * Math.PI;
 * const x = Math.floor(centerX + Math.cos(spiralAngle) * radius);
 * const y = Math.floor(centerY + Math.sin(spiralAngle) * radius);
 * 
 * Zelltypen:
 * - Sterne: CRYSTAL (Zelltyp 17) - 80% Wahrscheinlichkeit
 * - Nebel: SMOKE (Zelltyp 10) - 30% Wahrscheinlichkeit um Sterne
 * - Zentrale Sterne: GOLD (Zelltyp 24) - 60% Wahrscheinlichkeit
 * 
 * Team-System:
 * - Spiralarme: Jeder Arm hat sein eigenes Team (0-3)
 * - Nebel: Teams 4-7 (arm + 4)
 * - Zentrale Sterne: Team 8
 * 
 * Verwendung:
 * - Kosmische, galaktische Szenarien
 * - Permanente Himmelslandschaften
 * - Wissenschaftliche Visualisierungen
 */

export const templateInfo = {
    name: "Spiral-Galaxie",
    index: 8,
    category: "Kreativ",
    description: "Eine spiralförmige Galaxie mit Sternen und Nebeln"
};

/**
 * Generiert eine spiralförmige Galaxie mit Sternen und Nebeln
 */
export function generateSpiralGalaxy(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);
    const centerX = Math.floor(width / 2);
    const centerY = Math.floor(height / 2);

    // Spiralarme der Galaxie
    const spiralArms = 4;
    const maxRadius = Math.min(width, height) / 2.5;

    for (let arm = 0; arm < spiralArms; arm++) {
        const armAngle = (arm / spiralArms) * 2 * Math.PI;

        for (let radius = 20; radius < maxRadius; radius += 3) {
            const spiralAngle = armAngle + (radius / 50) * 2 * Math.PI;
            const x = Math.floor(centerX + Math.cos(spiralAngle) * radius);
            const y = Math.floor(centerY + Math.sin(spiralAngle) * radius);

            if (x < 0 || x >= width || y < 0 || y >= height) continue;

            const j = (y * width + x) * 4;

            if (Math.random() < 0.8) { // 80% Wahrscheinlichkeit für Sterne
                initialData[j] = 17; // CRYSTAL (Sterne)
                initialData[j + 1] = (arm << 4) | 0x00; // Team des Arms, keine Bewegung
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;

                // Nebel um Sterne (30% Wahrscheinlichkeit)
                if (Math.random() < 0.3) {
                    for (let dy = -2; dy <= 2; dy++) {
                        for (let dx = -2; dx <= 2; dx++) {
                            if (dx * dx + dy * dy > 4) continue;

                            const nebulaX = x + dx;
                            const nebulaY = y + dy;

                            if (nebulaX < 0 || nebulaX >= width || nebulaY < 0 || nebulaY >= height) continue;

                            const nebulaJ = (nebulaY * width + nebulaX) * 4;
                            initialData[nebulaJ] = 10; // SMOKE (Nebel)
                            initialData[nebulaJ + 1] = ((arm + 4) << 4) | 0x00; // Team arm+4
                            initialData[nebulaJ + 2] = 0xFF; // Unsterblich
                            initialData[nebulaJ + 3] = 0xFF;
                        }
                    }
                }
            }
        }
    }

    // Zentrale Sternenansammlung
    for (let i = 0; i < 50; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const radius = Math.random() * 30;
        const x = Math.floor(centerX + Math.cos(angle) * radius);
        const y = Math.floor(centerY + Math.sin(angle) * radius);

        if (x < 0 || x >= width || y < 0 || y >= height) continue;

        if (Math.random() < 0.6) { // 60% Wahrscheinlichkeit für zentrale Sterne
            const j = (y * width + x) * 4;
            initialData[j] = 24; // GOLD (Zentrale Sterne)
            initialData[j + 1] = 0x80; // Team 8, keine Bewegung
            initialData[j + 2] = 0xFF; // Unsterblich
            initialData[j + 3] = 0xFF;
        }
    }

    return initialData;
}
