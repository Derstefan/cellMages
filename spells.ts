// Spell-Klasse für den Wizard - definiert wie verschiedene Zelltypen erstellt werden
import { masses, type, NUM_TYPES } from './states.js';

// Zelltypen-Konstanten
export const CELL_TYPES = {
    DEATH: 0,
    FIRE: 1,
    WATER: 2,
    STEAM: 3,
    SAND: 4,
    WOOD: 5,
    STONE: 6,
    WIND: 7,
    LAVA: 8,
    OIL: 9,
    SMOKE: 10,
    ICE: 11,
    DIRT: 12,
    METAL: 13,
    ACID: 14,
    MUD: 15,
    PLANT: 16,
    CRYSTAL: 17,
    ELECTRICITY: 18,
    MAGMA: 19,
    VAPOR: 20,
    CLAY: 21,
    GRANITE: 22,
    POISON: 23,
    GOLD: 24,
    LIGHTNING: 25,
    DIAMOND: 26,
    PLASMA: 27
} as const;

export type CellType = typeof CELL_TYPES[keyof typeof CELL_TYPES];

// Interface für eine einzelne Zelle
export interface Cell {
    type: CellType;
    teamId: number;
    velocityX: number;
    velocityY: number;
    x: number;
    y: number;
}

// Interface für Spell-Parameter
export interface SpellParameters {
    cellType: CellType;
    teamId?: number;
    velocityX?: number;
    velocityY?: number;
    radius?: number;
    pattern?: 'single' | 'line' | 'circle' | 'spray' | 'burst';
    intensity?: number;
    cooldown?: number;
}

// Hauptklasse für Spells
export class Spell {
    private name: string;
    private parameters: SpellParameters;
    private lastCastTime: number = 0;

    constructor(name: string, parameters: SpellParameters) {
        this.name = name;
        this.parameters = {
            teamId: 0,
            velocityX: 0,
            velocityY: 0,
            radius: 1,
            pattern: 'single',
            intensity: 1,
            cooldown: 80,
            ...parameters
        };
    }

    // Prüft ob der Spell gecastet werden kann (Cooldown)
    canCast(): boolean {
        const now = Date.now();
        return (now - this.lastCastTime) >= (this.parameters.cooldown || 80);
    }

    // Castet den Spell an der angegebenen Position
    cast(wizardX: number, wizardY: number, directionX: number, directionY: number): Cell[] {
        if (!this.canCast()) {
            return [];
        }

        this.lastCastTime = Date.now();
        const cells: Cell[] = [];
        const { pattern, radius = 1, intensity = 1 } = this.parameters;

        // Spezialbehandlung für Chaos-Burst: Zufälliger Zelltyp bei jedem Cast
        let effectiveCellType = this.parameters.cellType;
        if (this.name === 'Chaos-Burst') {
            // Für Chaos-Burst wird der Zelltyp bei jeder einzelnen Zelle zufällig gewählt
            // Hier setzen wir einen Standard-Wert, der in den Muster-Methoden überschrieben wird
            effectiveCellType = CELL_TYPES.FIRE;
        }

        switch (pattern) {
            case 'single':
                cells.push(...this.createSingleCell(wizardX, wizardY, directionX, directionY, effectiveCellType));
                break;
            case 'line':
                cells.push(...this.createLinePattern(wizardX, wizardY, directionX, directionY, effectiveCellType));
                break;
            case 'circle':
                cells.push(...this.createCirclePattern(wizardX, wizardY, directionX, directionY, effectiveCellType));
                break;
            case 'spray':
                cells.push(...this.createSprayPattern(wizardX, wizardY, directionX, directionY, effectiveCellType));
                break;
            case 'burst':
                cells.push(...this.createBurstPattern(wizardX, wizardY, directionX, directionY, effectiveCellType));
                break;
        }

        return cells;
    }

    // Erstellt eine einzelne Zelle
    private createSingleCell(wizardX: number, wizardY: number, directionX: number, directionY: number, cellType: CellType): Cell[] {
        const x = Math.max(0, Math.min(511, wizardX + directionX * 2));
        const y = Math.max(0, Math.min(511, wizardY + directionY * 2));

        return [{
            type: cellType,
            teamId: this.parameters.teamId || 0,
            velocityX: this.parameters.velocityX || directionX,
            velocityY: this.parameters.velocityY || directionY,
            x,
            y
        }];
    }

    // Erstellt ein Linienmuster
    private createLinePattern(wizardX: number, wizardY: number, directionX: number, directionY: number, cellType: CellType): Cell[] {
        const cells: Cell[] = [];
        const length = Math.max(1, Math.floor(this.parameters.intensity || 1) * 3);

        for (let i = 1; i <= length; i++) {
            const x = Math.max(0, Math.min(511, wizardX + directionX * (2 + i)));
            const y = Math.max(0, Math.min(511, wizardY + directionY * (2 + i)));

            cells.push({
                type: cellType,
                teamId: this.parameters.teamId || 0,
                velocityX: this.parameters.velocityX || directionX,
                velocityY: this.parameters.velocityY || directionY,
                x,
                y
            });
        }

        return cells;
    }

    // Erstellt ein Kreismuster
    private createCirclePattern(wizardX: number, wizardY: number, directionX: number, directionY: number, cellType: CellType): Cell[] {
        const cells: Cell[] = [];
        const radius = this.parameters.radius || 1;
        const centerX = Math.max(0, Math.min(511, wizardX + directionX * 2));
        const centerY = Math.max(0, Math.min(511, wizardY + directionY * 2));

        for (let dy = -radius; dy <= radius; dy++) {
            for (let dx = -radius; dx <= radius; dx++) {
                if (dx * dx + dy * dy <= radius * radius) {
                    const x = Math.max(0, Math.min(511, centerX + dx));
                    const y = Math.max(0, Math.min(511, centerY + dy));

                    cells.push({
                        type: cellType,
                        teamId: this.parameters.teamId || 0,
                        velocityX: this.parameters.velocityX || dx,
                        velocityY: this.parameters.velocityY || dy,
                        x,
                        y
                    });
                }
            }
        }

        return cells;
    }

    // Erstellt ein Spray-Muster
    private createSprayPattern(wizardX: number, wizardY: number, directionX: number, directionY: number, cellType: CellType): Cell[] {
        const cells: Cell[] = [];
        const count = Math.max(1, Math.floor(this.parameters.intensity || 1) * 5);

        for (let i = 0; i < count; i++) {
            const spread = 0.3; // Streuung
            const spreadX = directionX + (Math.random() - 0.5) * spread;
            const spreadY = directionY + (Math.random() - 0.5) * spread;

            const x = Math.max(0, Math.min(511, wizardX + spreadX * (2 + Math.random() * 3)));
            const y = Math.max(0, Math.min(511, wizardY + spreadY * (2 + Math.random() * 3)));

            cells.push({
                type: cellType,
                teamId: this.parameters.teamId || 0,
                velocityX: this.parameters.velocityX || spreadX,
                velocityY: this.parameters.velocityY || spreadY,
                x,
                y
            });
        }

        return cells;
    }

    // Erstellt ein Burst-Muster
    private createBurstPattern(wizardX: number, wizardY: number, directionX: number, directionY: number, cellType: CellType): Cell[] {
        const cells: Cell[] = [];
        const radius = Math.max(1, Math.floor(this.parameters.intensity || 1) * 2);
        const centerX = Math.max(0, Math.min(511, wizardX + directionX * 2));
        const centerY = Math.max(0, Math.min(511, wizardY + directionY * 2));

        // Für Chaos-Burst: Alle verfügbaren Zelltypen außer DEATH
        const availableTypes = Object.values(CELL_TYPES).filter(type => type !== CELL_TYPES.DEATH);

        for (let dy = -radius; dy <= radius; dy++) {
            for (let dx = -radius; dx <= radius; dx++) {
                if (dx * dx + dy * dy <= radius * radius) {
                    const x = Math.max(0, Math.min(511, centerX + dx));
                    const y = Math.max(0, Math.min(511, centerY + dy));

                    // Geschwindigkeit vom Zentrum weg
                    const velX = dx === 0 ? 0 : Math.sign(dx);
                    const velY = dy === 0 ? 0 : Math.sign(dy);

                    // Für Chaos-Burst: Jede Zelle bekommt einen zufälligen Typ
                    let finalCellType = cellType;
                    if (this.name === 'Chaos-Burst') {
                        finalCellType = availableTypes[Math.floor(Math.random() * availableTypes.length)];
                    }

                    cells.push({
                        type: finalCellType,
                        teamId: this.parameters.teamId || 0,
                        velocityX: this.parameters.velocityX || velX,
                        velocityY: this.parameters.velocityY || velY,
                        x,
                        y
                    });
                }
            }
        }

        return cells;
    }

    // Getter für Spell-Informationen
    getName(): string {
        return this.name;
    }

    getParameters(): SpellParameters {
        return { ...this.parameters };
    }

    getCooldown(): number {
        return this.parameters.cooldown || 80;
    }

    getRemainingCooldown(): number {
        const now = Date.now();
        const elapsed = now - this.lastCastTime;
        return Math.max(0, (this.parameters.cooldown || 80) - elapsed);
    }
}

// Spell-Manager für das Laden und Verwalten von Spells
export class SpellManager {
    private spells: Map<string, Spell> = new Map();
    private spellBook: Spell[] = [];

    constructor() {
        this.initializeDefaultSpells();
    }

    // Standard-Spells initialisieren
    private initializeDefaultSpells(): void {
        // Feuer-Spells
        this.addSpell(new Spell('Feuerball', {
            cellType: CELL_TYPES.FIRE,
            pattern: 'single',
            cooldown: 50
        }));

        this.addSpell(new Spell('Feuerwand', {
            cellType: CELL_TYPES.FIRE,
            pattern: 'line',
            intensity: 3,
            cooldown: 150
        }));

        this.addSpell(new Spell('Feuersturm', {
            cellType: CELL_TYPES.FIRE,
            pattern: 'spray',
            intensity: 5,
            cooldown: 300
        }));

        // Wasser-Spells
        this.addSpell(new Spell('Wasserstrahl', {
            cellType: CELL_TYPES.WATER,
            pattern: 'line',
            intensity: 2,
            cooldown: 100
        }));

        this.addSpell(new Spell('Wasserexplosion', {
            cellType: CELL_TYPES.WATER,
            pattern: 'burst',
            intensity: 4,
            cooldown: 200
        }));

        // Erde-Spells
        this.addSpell(new Spell('Sandsturm', {
            cellType: CELL_TYPES.SAND,
            pattern: 'spray',
            intensity: 3,
            cooldown: 120
        }));

        this.addSpell(new Spell('Steinmauer', {
            cellType: CELL_TYPES.STONE,
            pattern: 'line',
            intensity: 2,
            cooldown: 180
        }));

        // Spezial-Spells
        this.addSpell(new Spell('Blitz', {
            cellType: CELL_TYPES.LIGHTNING,
            pattern: 'line',
            intensity: 4,
            cooldown: 400
        }));

        this.addSpell(new Spell('Plasma-Explosion', {
            cellType: CELL_TYPES.PLASMA,
            pattern: 'burst',
            intensity: 6,
            cooldown: 600
        }));

        // Chaos-Spell mit zufälligen Zelltypen
        this.addSpell(new Spell('Chaos-Burst', {
            cellType: CELL_TYPES.FIRE, // Wird zur Laufzeit überschrieben
            pattern: 'burst',
            intensity: 5,
            cooldown: 800
        }));

        // Alle Spells in das Spellbuch einfügen
        this.spellBook = Array.from(this.spells.values());
    }

    // Spell hinzufügen
    addSpell(spell: Spell): void {
        this.spells.set(spell.getName(), spell);
    }

    // Spell nach Namen abrufen
    getSpell(name: string): Spell | undefined {
        return this.spells.get(name);
    }

    // Alle verfügbaren Spells abrufen
    getAllSpells(): Spell[] {
        return [...this.spellBook];
    }

    // Spell nach Index abrufen (für Tastatur-Steuerung)
    getSpellByIndex(index: number): Spell | undefined {
        if (index >= 0 && index < this.spellBook.length) {
            return this.spellBook[index];
        }
        return undefined;
    }

    // Spell nach Zelltyp abrufen
    getSpellsByCellType(cellType: CellType): Spell[] {
        return this.spellBook.filter(spell => {
            const params = spell.getParameters();
            return params.cellType === cellType;
        });
    }

    // Alle Spells zurücksetzen (Cooldowns)
    resetAllCooldowns(): void {
        this.spellBook.forEach(spell => {
            (spell as any).lastCastTime = 0;
        });
    }

    // Spell-Informationen als JSON exportieren
    exportSpells(): string {
        const spellData = this.spellBook.map(spell => ({
            name: spell.getName(),
            parameters: spell.getParameters()
        }));
        return JSON.stringify(spellData, null, 2);
    }

    // Spells aus JSON importieren
    importSpells(jsonData: string): void {
        try {
            const spellData = JSON.parse(jsonData);
            this.spells.clear();
            this.spellBook = [];

            spellData.forEach((data: any) => {
                const spell = new Spell(data.name, data.parameters);
                this.addSpell(spell);
            });

            this.spellBook = Array.from(this.spells.values());
        } catch (error) {
            console.error('Fehler beim Importieren der Spells:', error);
        }
    }
}

// Hilfsfunktion zum Erstellen von benutzerdefinierten Spells
export function createCustomSpell(
    name: string,
    cellType: CellType,
    pattern: SpellParameters['pattern'] = 'single',
    intensity: number = 1,
    cooldown: number = 80
): Spell {
    return new Spell(name, {
        cellType,
        pattern,
        intensity,
        cooldown
    });
}

// Hilfsfunktion zum Erstellen von Team-basierten Spells
export function createTeamSpell(
    name: string,
    cellType: CellType,
    teamId: number,
    pattern: SpellParameters['pattern'] = 'single',
    intensity: number = 1,
    cooldown: number = 80
): Spell {
    return new Spell(name, {
        cellType,
        teamId,
        pattern,
        intensity,
        cooldown
    });
}

// Hilfsfunktion zum Erstellen von Chaos-Spells (zufällige Zelltypen)
export function createChaosSpell(
    name: string,
    pattern: SpellParameters['pattern'] = 'burst',
    intensity: number = 5,
    cooldown: number = 800
): Spell {
    return new Spell(name, {
        cellType: CELL_TYPES.FIRE, // Wird zur Laufzeit überschrieben
        pattern,
        intensity,
        cooldown
    });
}
