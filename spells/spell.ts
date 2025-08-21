// Hauptklasse für Spells
import { CELL_TYPES } from '../cell-types-loader.js';
import { Cell, SpellParameters, CellType } from './types.js';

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
