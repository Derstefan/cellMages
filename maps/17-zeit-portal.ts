/**
 * Template 17: Zeit-Portal
 * 
 * Übersicht:
 * - Name: "Zeit-Portal"
 * - Index: 16
 * - Kategorie: Kreativ
 * - Beschreibung: Ein mystisches Portal zwischen verschiedenen Zeitaltern
 * 
 * Verhalten:
 * Zentrale Portal-Struktur, Zeit-Ringe, mystische Energie. Alle sind unsterblich
 * und bilden eine permanente Zeit-Portal-Anlage.
 * 
 * Technische Details:
 * 
 * Portal-Struktur:
 * - Portal-Zentrum: 25 Pixel Radius
 * - Zeit-Ringe: 8 konzentrische Ringe um das Portal
 * - Ring-Abstand: 8 Pixel zwischen den Ringen
 * 
 * Materialien:
 * - Portal: PLASMA (Zelltyp 27)
 * - Zeit-Ringe: ELECTRICITY (Zelltyp 18)
 * - Mystische Energie: LIGHTNING (Zelltyp 25)
 * 
 * Team-System:
 * - Portal: Team 0
 * - Zeit-Ringe: Teams 1-8 (jeder Ring ein eigenes Team)
 * - Mystische Energie: Teams 9-15 (i % 7 + 9)
 * 
 * Verwendung:
 * - Mystische, zeitliche Portale
 * - Science-Fiction Szenarien
 * - Zeitreise-Maps
 */

export const templateInfo = {
    name: "Zeit-Portal",
    index: 16,
    category: "Kreativ",
    description: "Ein mystisches Portal zwischen verschiedenen Zeitaltern"
};

/**
 * Generiert ein mystisches Zeit-Portal mit konzentrischen Ringen
 */
export function generateTimePortal(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);
    const centerX = Math.floor(width / 2);
    const centerY = Math.floor(height / 2);

    // Portal-Zentrum
    const portalRadius = 25;
    for (let dy = -portalRadius; dy <= portalRadius; dy++) {
        for (let dx = -portalRadius; dx <= portalRadius; dx++) {
            if (dx * dx + dy * dy > portalRadius * portalRadius) continue;

            const x = centerX + dx;
            const y = centerY + dy;

            if (x < 0 || x >= width || y < 0 || y >= height) continue;

            const j = (y * width + x) * 4;
            initialData[j] = 27; // PLASMA (Portal)
            initialData[j + 1] = 0x00; // Team 0, keine Bewegung
            initialData[j + 2] = 0xFF; // Unsterblich
            initialData[j + 3] = 0xFF;
        }
    }

    // Zeit-Ringe
    const maxRings = 8;
    const ringSpacing = 8;

    for (let ring = 1; ring <= maxRings; ring++) {
        const ringRadius = portalRadius + ring * ringSpacing;
        const ringThickness = 2;

        for (let dy = -ringRadius - ringThickness; dy <= ringRadius + ringThickness; dy++) {
            for (let dx = -ringRadius - ringThickness; dx <= ringRadius + ringThickness; dx++) {
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < ringRadius - ringThickness || distance > ringRadius + ringThickness) continue;

                const x = centerX + dx;
                const y = centerY + dy;

                if (x < 0 || x >= width || y < 0 || y >= height) continue;

                const j = (y * width + x) * 4;
                initialData[j] = 18; // ELECTRICITY (Zeit-Ringe)
                initialData[j + 1] = (ring << 4) | 0x00; // Teams 1-8
                initialData[j + 2] = 0xFF; // Unsterblich
                initialData[j + 3] = 0xFF;
            }
        }
    }

    // Mystische Energie
    for (let i = 0; i < 30; i++) {
        const angle = Math.random() * 2 * Math.PI;
        const radius = portalRadius + 50 + Math.random() * 100;
        const x = Math.floor(centerX + Math.cos(angle) * radius);
        const y = Math.floor(centerY + Math.sin(angle) * radius);

        if (x < 0 || x >= width || y < 0 || y >= height) continue;

        const j = (y * width + x) * 4;
        const teamId = (i % 7) + 9;

        initialData[j] = 25; // LIGHTNING (mystische Energie)
        initialData[j + 1] = (teamId << 4) | 0x00; // Teams 9-15
        initialData[j + 2] = 0xFF; // Unsterblich
        initialData[j + 3] = 0xFF;
    }

    return initialData;
}
