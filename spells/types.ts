// Spell-Typen und Interfaces
import { CELL_TYPES } from '../cell-types-loader.js';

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

// Interface für Spell-Daten (für Import/Export)
export interface SpellData {
    name: string;
    parameters: SpellParameters;
}

// Interface für Spell-Konfiguration
export interface SpellConfig {
    name: string;
    description?: string;
    category?: string;
    parameters: SpellParameters;
}
