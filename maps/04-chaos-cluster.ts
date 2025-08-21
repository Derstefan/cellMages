/**
 * Template 4: Chaos-Cluster
 * 
 * Übersicht:
 * - Name: "Chaos-Cluster"
 * - Index: 3
 * - Kategorie: Grundlegend
 * - Beschreibung: Mehrere zufällige Cluster mit hoher Dichte
 * 
 * Verhalten:
 * 5 zufällige Cluster mit hoher Zellendichte, jedes Cluster hat ein eigenes Team.
 * Dies erzeugt komplexe, mehrpolige Startzustände mit definierten Cluster-Zentren.
 * 
 * Technische Details:
 * 
 * Cluster-Struktur:
 * - Anzahl der Cluster: 5 zufällig platzierte Cluster
 * - Cluster-Radius: 15-35 Pixel (zufällig)
 * - Cluster-Dichte: 80-100% (0.8 + Math.random() * 0.2)
 * 
 * Team-Zuordnung:
 * Jedes Cluster bekommt ein eigenes Team:
 * const teamId = cluster % 7; // Jedes Cluster hat ein eigenes Team
 * 
 * Zufällige Richtungen:
 * Innerhalb jedes Clusters haben Zellen zufällige Richtungen:
 * // Zufällige Richtung innerhalb des Clusters
 * const dirX = Math.random() < 0.5 ? -1 : (Math.random() < 0.5 ? 0 : 1);
 * const dirY = Math.random() < 0.5 ? -1 : (Math.random() < 0.5 ? 0 : 1);
 * 
 * Verwendung:
 * - Komplexe Startzustände mit mehreren Zentren
 * - Team-basierte Cluster für Interaktionsstudien
 * - Mehrpolige Systeme mit definierten Cluster-Grenzen
 * 
 * Code-Ausschnitt:
 * private generateChaosClusters(width: number, height: number): Uint8Array {
 *     const initialData = new Uint8Array(width * height * 4);
 *     const clusterCount = 5;
 *     
 *     for (let cluster = 0; cluster < clusterCount; cluster++) {
 *         const clusterX = Math.floor(Math.random() * width);
 *         const clusterY = Math.floor(Math.random() * height);
 *         const clusterRadius = 15 + Math.random() * 20;
 *         const clusterDensity = 0.8 + Math.random() * 0.2;
 *         
 *         for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
 *             for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
 *                 if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;
 *                 // ... weitere Logik
 *             }
 *         }
 *     }
 *     
 *     return initialData;
 * }
 * 
 * Besonderheiten:
 * - Mehrere Zentren: 5 unabhängige Cluster
 * - Hohe Dichte: 80-100% Zellendichte in den Clustern
 * - Team-Separation: Jedes Cluster hat ein eigenes Team
 * - Zufällige Platzierung: Cluster-Positionen sind bei jedem Lauf anders
 */

export const templateInfo = {
    name: "Chaos-Cluster",
    index: 3,
    category: "Grundlegend",
    description: "Mehrere zufällige Cluster mit hoher Dichte"
};

/**
 * Generiert mehrere zufällige Cluster mit hoher Dichte
 */
export function generateChaosClusters(width: number, height: number): Uint8Array {
    const initialData = new Uint8Array(width * height * 4);
    const clusterCount = 5;

    for (let cluster = 0; cluster < clusterCount; cluster++) {
        const clusterX = Math.floor(Math.random() * width);
        const clusterY = Math.floor(Math.random() * height);
        const clusterRadius = 15 + Math.random() * 20;
        const clusterDensity = 0.8 + Math.random() * 0.2;
        const teamId = cluster % 7;

        for (let dy = -clusterRadius; dy <= clusterRadius; dy++) {
            for (let dx = -clusterRadius; dx <= clusterRadius; dx++) {
                if (dx * dx + dy * dy > clusterRadius * clusterRadius) continue;

                const x = clusterX + dx;
                const y = clusterY + dy;

                if (x < 0 || x >= width || y < 0 || y >= height) continue;

                if (Math.random() < clusterDensity) {
                    const j = (y * width + x) * 4;
                    const cellType = Math.floor(Math.random() * 28);

                    // Zufällige Richtung innerhalb des Clusters
                    const dirX = Math.random() < 0.5 ? -1 : (Math.random() < 0.5 ? 0 : 1);
                    const dirY = Math.random() < 0.5 ? -1 : (Math.random() < 0.5 ? 0 : 1);
                    const direction = getDirectionFromVelocity(dirX, dirY);

                    initialData[j] = cellType;
                    initialData[j + 1] = (teamId << 4) | direction;
                    initialData[j + 2] = 0x00; // Standard maxAge
                    initialData[j + 3] = 0x00;
                }
            }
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
