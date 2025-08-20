/**
 * Template 3: Ring-Formation
 * 
 * Übersicht:
 * - Name: "Ring-Formation"
 * - Index: 2
 * - Kategorie: Grundlegend
 * - Beschreibung: Zellen sind in konzentrischen Ringen um das Zentrum angeordnet
 * 
 * Verhalten:
 * Verschiedene Teams in verschiedenen Ringen mit tangentialer Bewegung.
 * Dies erzeugt organisierte, strukturierte Startzustände mit klaren Team-Grenzen.
 * 
 * Technische Details:
 * 
 * Ring-Struktur:
 * - Anzahl der Ringe: 8 konzentrische Ringe
 * - Radius-Schritt: 20 Pixel zwischen den Ringen
 * - Zellendichte: 0.5 * 2π * radius pro Ring
 * 
 * Team-Zuordnung:
 * Jeder Ring bekommt ein eigenes Team:
 * const teamId = ring % 7; // Verschiedene Teams für verschiedene Ringe
 * 
 * Tangentiale Bewegung:
 * Zellen bewegen sich tangential um das Zentrum:
 * // Tangentiale Bewegung
 * const dirX = Math.sign(-Math.sin(angle));
 * const dirY = Math.sign(Math.cos(angle));
 * 
 * Verwendung:
 * - Organisierte Startzustände mit klaren Strukturen
 * - Team-basierte Experimente mit definierten Grenzen
 * - Strukturierte Simulationen für kontrollierte Studien
 * 
 * Code-Ausschnitt:
 * private generateRingFormation(width: number, height: number): Uint8Array {
 *     const initialData = new Uint8Array(width * height * 4);
 *     const centerX = Math.floor(width / 2);
 *     const centerY = Math.floor(height / 2);
 *     const maxRings = 8;
 *     
 *     for (let ring = 1; ring <= maxRings; ring++) {
 *         const radius = ring * 20;
 *         const cellCount = Math.floor(radius * 2 * Math.PI * 0.5);
 *         
 *         for (let i = 0; i < cellCount; i++) {
 *             const angle = (i / cellCount) * 2 * Math.PI;
 *             const x = Math.floor(centerX + Math.cos(angle) * radius);
 *             const y = Math.floor(centerY + Math.sin(angle) * radius);
 *             // ... weitere Logik
 *         }
 *     }
 *     
 *     return initialData;
 * }
 * 
 * Besonderheiten:
 * - Team-Separation: Jeder Ring hat ein eigenes Team
 * - Tangentiale Bewegung: Zellen kreisen um das Zentrum
 * - Strukturierte Anordnung: Klare, vorhersagbare Muster
 * - Kontrollierte Komplexität: 8 definierte Ringe mit definierten Eigenschaften
 */

export const templateInfo = {
    name: "Ring-Formation",
    index: 2,
    category: "Grundlegend",
    description: "Zellen sind in konzentrischen Ringen um das Zentrum angeordnet"
};

/**
 * Generiert konzentrische Ringe mit verschiedenen Teams
 */
export function generateRingFormation(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);
    const centerX = Math.floor(width / 2);
    const centerY = Math.floor(height / 2);
    const maxRings = 8;

    for (let ring = 1; ring <= maxRings; ring++) {
        const radius = ring * 20;
        const cellCount = Math.floor(radius * 2 * Math.PI * 0.5);
        const teamId = ring % 7;

        for (let i = 0; i < cellCount; i++) {
            const angle = (i / cellCount) * 2 * Math.PI;
            const x = Math.floor(centerX + Math.cos(angle) * radius);
            const y = Math.floor(centerY + Math.sin(angle) * radius);

            if (x < 0 || x >= width || y < 0 || y >= height) continue;

            const j = (y * width + x) * 4;
            const cellType = Math.floor(Math.random() * 28);

            // Tangentiale Bewegung
            const dirX = Math.sign(-Math.sin(angle));
            const dirY = Math.sign(Math.cos(angle));
            const direction = getDirectionFromVelocity(dirX, dirY);

            initialData[j] = cellType;
            initialData[j + 1] = (teamId << 4) | direction;
            initialData[j + 2] = 0x00; // Standard maxAge
            initialData[j + 3] = 0x00;
        }
    }

    return initialData;
}

function getDirectionFromVelocity(vx: number, vy: number): number {
    if (vx === 0 && vy === 0) return 0;
    if (vx === 1 && vy === 0) return 1;   // East
    if (vx === 1 && vy === 1) return 2;   // Southeast
    if (vx === 0 && vy === 1) return 3;   // South
    if (vx === -1 && vy === 1) return 4;  // Southwest
    if (vx === -1 && vy === 0) return 5;  // West
    if (vx === -1 && vy === -1) return 6; // Northwest
    if (vx === 0 && vy === -1) return 7;  // North
    if (vx === 1 && vy === -1) return 8;  // Northeast
    return 0;
}
