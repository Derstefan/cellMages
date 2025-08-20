/**
 * Template 2: Zentrierte Explosion
 * 
 * Übersicht:
 * - Name: "Zentrierte Explosion"
 * - Index: 1
 * - Kategorie: Grundlegend
 * - Beschreibung: Alle Zellen starten vom Zentrum aus in alle Richtungen
 * 
 * Verhalten:
 * Zellen sind in konzentrischen Kreisen angeordnet und bewegen sich radial vom Zentrum weg.
 * Dies erzeugt einen explosiven, chaotischen Startzustand, der sich dynamisch entwickelt.
 * 
 * Technische Details:
 * 
 * Kreis-Generierung:
 * - Maximaler Radius: 1/3 der kleineren Bildschirmdimension
 * - Radius-Schritt: 5 Pixel zwischen den Kreisen
 * - Zellendichte: Nimmt mit dem Radius zu (0.3 * 2π * radius)
 * 
 * Bewegungsrichtung:
 * Jede Zelle bewegt sich radial vom Zentrum weg:
 * // Richtung vom Zentrum weg
 * const dirX = Math.sign(Math.cos(angle));
 * const dirY = Math.sign(Math.sin(angle));
 * 
 * Zellverteilung:
 * - Zelltyp: Zufällig aus 28 möglichen Typen
 * - Team-ID: Zufällig aus 7 Teams
 * - Position: Auf konzentrischen Kreisen um das Zentrum
 * 
 * Verwendung:
 * - Explosive Startzustände für dynamische Simulationen
 * - Zentrierte Experimente mit radialer Ausbreitung
 * - Chaotische Systeme mit vorhersagbarer Ausgangsposition
 * 
 * Code-Ausschnitt:
 * private generateCenteredExplosion(width: number, height: number): Uint8Array {
 *     const initialData = new Uint8Array(width * height * 4);
 *     const centerX = Math.floor(width / 2);
 *     const centerY = Math.floor(height / 2);
 *     const maxRadius = Math.min(width, height) / 3;
 *     
 *     for (let radius = 0; radius < maxRadius; radius += 5) {
 *         const cellCount = Math.floor(radius * 2 * Math.PI * 0.3);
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
 * - Radiale Bewegung: Alle Zellen bewegen sich vom Zentrum weg
 * - Konzentrische Struktur: Klare Kreis-Formationen
 * - Dynamische Entwicklung: Explosive Ausbreitung vom Zentrum
 * - Vorhersagbare Muster: Trotz Zufälligkeit in der Struktur erkennbar
 */

export const templateInfo = {
    name: "Zentrierte Explosion",
    index: 1,
    category: "Grundlegend",
    description: "Alle Zellen starten vom Zentrum aus in alle Richtungen"
};

/**
 * Generiert eine zentrierte Explosion mit Zellen in konzentrischen Kreisen
 */
export function generateCenteredExplosion(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);
    const centerX = Math.floor(width / 2);
    const centerY = Math.floor(height / 2);
    const maxRadius = Math.min(width, height) / 3;

    for (let radius = 0; radius < maxRadius; radius += 5) {
        const cellCount = Math.floor(radius * 2 * Math.PI * 0.3);

        for (let i = 0; i < cellCount; i++) {
            const angle = (i / cellCount) * 2 * Math.PI;
            const x = Math.floor(centerX + Math.cos(angle) * radius);
            const y = Math.floor(centerY + Math.sin(angle) * radius);

            if (x < 0 || x >= width || y < 0 || y >= height) continue;

            const j = (y * width + x) * 4;
            const cellType = Math.floor(Math.random() * 28);
            const teamId = Math.floor(Math.random() * 7);

            // Richtung vom Zentrum weg
            const dirX = Math.sign(Math.cos(angle));
            const dirY = Math.sign(Math.sin(angle));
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
