// Spell-Factory für das Erstellen von benutzerdefinierten Spells
import { CELL_TYPES } from '../cell-types-loader.js';
import { Spell } from './spell.js';
import { SpellParameters } from './types.js';

// Hilfsfunktion zum Erstellen von benutzerdefinierten Spells
export function createCustomSpell(
    name: string,
    cellType: any,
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
    cellType: any,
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

// Factory für Feuer-Spells
export function createFireSpell(
    name: string,
    pattern: SpellParameters['pattern'] = 'single',
    intensity: number = 1,
    cooldown: number = 80
): Spell {
    return createCustomSpell(name, CELL_TYPES.FIRE, pattern, intensity, cooldown);
}

// Factory für Wasser-Spells
export function createWaterSpell(
    name: string,
    pattern: SpellParameters['pattern'] = 'single',
    intensity: number = 1,
    cooldown: number = 80
): Spell {
    return createCustomSpell(name, CELL_TYPES.WATER, pattern, intensity, cooldown);
}

// Factory für Erde-Spells
export function createEarthSpell(
    name: string,
    pattern: SpellParameters['pattern'] = 'single',
    intensity: number = 1,
    cooldown: number = 80
): Spell {
    return createCustomSpell(name, CELL_TYPES.STONE, pattern, intensity, cooldown);
}

// Factory für Luft-Spells
export function createAirSpell(
    name: string,
    pattern: SpellParameters['pattern'] = 'single',
    intensity: number = 1,
    cooldown: number = 80
): Spell {
    return createCustomSpell(name, CELL_TYPES.AIR, pattern, intensity, cooldown);
}

// Factory für Elementar-Spells
export function createElementalSpell(
    name: string,
    cellType: any,
    pattern: SpellParameters['pattern'] = 'single',
    intensity: number = 1,
    cooldown: number = 80
): Spell {
    const elementalTypes = [CELL_TYPES.LIGHTNING, CELL_TYPES.PLASMA, CELL_TYPES.ICE, CELL_TYPES.LAVA];
    if (!elementalTypes.includes(cellType)) {
        throw new Error('Ungültiger Elementar-Zelltyp');
    }
    return createCustomSpell(name, cellType, pattern, intensity, cooldown);
}

// Factory für Schatten-Spells
export function createShadowSpell(
    name: string,
    pattern: SpellParameters['pattern'] = 'single',
    intensity: number = 1,
    cooldown: number = 80
): Spell {
    return createCustomSpell(name, CELL_TYPES.DEATH, pattern, intensity, cooldown);
}

// Factory für Licht-Spells
export function createLightSpell(
    name: string,
    pattern: SpellParameters['pattern'] = 'single',
    intensity: number = 1,
    cooldown: number = 80
): Spell {
    return createCustomSpell(name, CELL_TYPES.LIFE, pattern, intensity, cooldown);
}

// Factory für kombinierte Spells (mehrere Zelltypen)
export function createCombinedSpell(
    name: string,
    cellTypes: any[],
    pattern: SpellParameters['pattern'] = 'burst',
    intensity: number = 1,
    cooldown: number = 80
): Spell {
    // Für kombinierte Spells verwenden wir den ersten Zelltyp als Basis
    // Die tatsächliche Implementierung würde in der Spell-Klasse erfolgen
    return new Spell(name, {
        cellType: cellTypes[0],
        pattern,
        intensity,
        cooldown
    });
}

// Factory für AOE-Spells (Area of Effect)
export function createAOESpell(
    name: string,
    cellType: any,
    radius: number = 3,
    intensity: number = 1,
    cooldown: number = 200
): Spell {
    return new Spell(name, {
        cellType,
        pattern: 'circle',
        radius,
        intensity,
        cooldown
    });
}

// Factory für Projektile-Spells
export function createProjectileSpell(
    name: string,
    cellType: any,
    velocityX: number = 0,
    velocityY: number = 0,
    cooldown: number = 100
): Spell {
    return new Spell(name, {
        cellType,
        velocityX,
        velocityY,
        pattern: 'single',
        cooldown
    });
}
