import { getMaxAge } from './cell-types-loader.js';
// Import template functions from documents
import { generateRandomDistribution } from './templates/01-zufaellige-verteilung.js';
import { generateCenteredExplosion } from './templates/02-zentrierte-explosion.js';
import { generateRingFormation } from './templates/03-ring-formation.js';
import { generateChaosClusters } from './templates/04-chaos-cluster.js';
import { generateVolcanicLand } from './templates/05-vulkan-land.js';
import { generateFortress } from './templates/06-festung-mauern.js';
import { generateVillage } from './templates/07-dorf.js';
import { generateLandscape } from './templates/08-landschaft.js';
import { generateSpiralGalaxy } from './templates/09-spiral-galaxie.js';
import { generateUnderwaterWorld } from './templates/10-unterwasser-welt.js';
import { generateCrystalCave } from './templates/11-kristall-hoehe.js';
import { generateCyberpunkCity } from './templates/12-cyberpunk-stadt.js';
import { generateMagicalForest } from './templates/13-magischer-wald.js';
import { generateDesertOasis } from './templates/14-wuesten-oase.js';
import { generateIcePalace } from './templates/15-eis-palast.js';
import { generateVolcanicArchipelago } from './templates/16-vulkan-archipel.js';
import { generateTimePortal } from './templates/17-zeit-portal.js';
import { generateQuantumDimension } from './templates/18-quanten-dimension.js';

export interface MapTemplate {
    name: string;
    description: string;
    generate: (width: number, height: number) => Uint8Array;
}

export class MapGenerator {
    private templates: MapTemplate[] = [];

    constructor() {
        this.initializeTemplates();
    }

    private initializeTemplates(): void {
        // Template 1: Zufällige Verteilung (Original)
        this.templates.push({
            name: "Zufällige Verteilung",
            description: "Klassische zufällige Verteilung von Zellen mit verschiedenen Elementen",
            generate: generateRandomDistribution
        });

        // Template 2: Zentrierte Explosion
        this.templates.push({
            name: "Zentrierte Explosion",
            description: "Alle Zellen starten vom Zentrum aus in alle Richtungen",
            generate: generateCenteredExplosion
        });

        // Template 3: Ring-Formation
        this.templates.push({
            name: "Ring-Formation",
            description: "Zellen sind in konzentrischen Ringen um das Zentrum angeordnet",
            generate: generateRingFormation
        });

        // Template 4: Chaos-Cluster
        this.templates.push({
            name: "Chaos-Cluster",
            description: "Mehrere zufällige Cluster mit hoher Dichte",
            generate: generateChaosClusters
        });

        // Template 5: Vulkan-Land
        this.templates.push({
            name: "Vulkan-Land",
            description: "Ein vulkanisches Gebiet mit Lava, Stein und Feuer - unsterbliche Zellen",
            generate: generateVolcanicLand
        });

        // Template 6: Festung mit Mauern
        this.templates.push({
            name: "Festung mit Mauern",
            description: "Eine befestigte Anlage mit Steinmauern und Verteidigungsanlagen",
            generate: generateFortress
        });

        // Template 7: Dorf
        this.templates.push({
            name: "Dorf",
            description: "Ein friedliches Dorf mit Häusern und Pflanzen",
            generate: generateVillage
        });

        // Template 8: Landschaft
        this.templates.push({
            name: "Landschaft",
            description: "Eine natürliche Landschaft mit Bergen, Wasser und Wäldern",
            generate: generateLandscape
        });

        // Template 9: Spiral-Galaxie
        this.templates.push({
            name: "Spiral-Galaxie",
            description: "Eine spiralförmige Galaxie mit Sternen und Nebeln",
            generate: generateSpiralGalaxy
        });

        // Template 10: Unterwasser-Welt
        this.templates.push({
            name: "Unterwasser-Welt",
            description: "Eine Unterwasserlandschaft mit Korallen, Algen und Meereslebewesen",
            generate: generateUnderwaterWorld
        });

        // Template 11: Kristall-Höhle
        this.templates.push({
            name: "Kristall-Höhle",
            description: "Eine Höhle voller funkelnder Kristalle und Edelsteine",
            generate: generateCrystalCave
        });

        // Template 12: Cyberpunk-Stadt
        this.templates.push({
            name: "Cyberpunk-Stadt",
            description: "Eine futuristische Stadt mit Hochhäusern, Straßen und Technologie",
            generate: generateCyberpunkCity
        });

        // Template 13: Magischer Wald
        this.templates.push({
            name: "Magischer Wald",
            description: "Ein verzauberter Wald mit mystischen Kreaturen und magischen Elementen",
            generate: generateMagicalForest
        });

        // Template 14: Wüsten-Oase
        this.templates.push({
            name: "Wüsten-Oase",
            description: "Eine Oase in der Wüste mit Wasser, Palmen und Sanddünen",
            generate: generateDesertOasis
        });

        // Template 15: Eis-Palast
        this.templates.push({
            name: "Eis-Palast",
            description: "Ein majestätischer Palast aus Eis und Schnee",
            generate: generateIcePalace
        });

        // Template 16: Vulkan-Archipel
        this.templates.push({
            name: "Vulkan-Archipel",
            description: "Eine Inselgruppe mit aktiven Vulkanen und Lava-Strömen",
            generate: generateVolcanicArchipelago
        });

        // Template 17: Zeit-Portal
        this.templates.push({
            name: "Zeit-Portal",
            description: "Ein mystisches Portal, das verschiedene Zeitalter verbindet",
            generate: generateTimePortal
        });

        // Template 18: Quanten-Dimension
        this.templates.push({
            name: "Quanten-Dimension",
            description: "Eine andere Dimension mit seltsamen Quanten-Phänomenen",
            generate: generateQuantumDimension
        });
    }

    public getTemplate(index: number): MapTemplate | undefined {
        return this.templates[index];
    }

    public getAllTemplates(): MapTemplate[] {
        return this.templates;
    }

    public getTemplateCount(): number {
        return this.templates.length;
    }







}
