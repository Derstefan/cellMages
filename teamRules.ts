/**
 * Team Rules Generator
 * Generiert Regelsets für verschiedene Teams mit Conway-ähnlichen Automaten
 * Erweitert um 4-Zustand-System mit 6 Übergangsregeln pro Team
 */

export interface RuleTemplate {
    name: string;
    evolve: boolean[];
    dissolve: boolean[];
    advance: boolean[];
    regress: boolean[];
    mature: boolean[];
    decline: boolean[];
}

export interface TeamRule {
    teamId: number;
    baseName: string;
    variation: number;
    evolve: boolean[];
    dissolve: boolean[];
    advance: boolean[];
    regress: boolean[];
    mature: boolean[];
    decline: boolean[];
}

export interface RuleBytes {
    evolveRulesBytes: Uint8Array;
    dissolveRulesBytes: Uint8Array;
    advanceRulesBytes: Uint8Array;
    regressRulesBytes: Uint8Array;
    matureRulesBytes: Uint8Array;
    declineRulesBytes: Uint8Array;
}

export interface UniformArrays {
    evolveRulesArray: Int32Array;
    dissolveRulesArray: Int32Array;
    advanceRulesArray: Int32Array;
    regressRulesArray: Int32Array;
    matureRulesArray: Int32Array;
    declineRulesArray: Int32Array;
}

export interface CompleteRuleData extends RuleBytes, UniformArrays {
    teamRules: TeamRule[];
}

// Verschiedene interessante Regelsets (für 1-8 Nachbarn)
export const ruleTemplates: RuleTemplate[] = [
    // Conway's Game of Life (klassisch) - 3 Nachbarn = evolve, 2-3 = survive
    {
        name: "Conway's Game of Life",
        evolve: [false, false, true, false, false, false, false, false],      // 0->1: 3 Nachbarn
        dissolve: [true, false, false, true, true, true, true, true],    // 1->0: nicht 2-3 Nachbarn
        advance: [false, false, false, false, false, true, false, false],     // 1->2: 6 Nachbarn (seltener)
        regress: [true, false, false, false, true, true, true, true],     // 2->1: nicht 4-8 Nachbarn
        mature: [false, false, false, false, false, false, true, false],      // 2->3: 7 Nachbarn (seltener)
        decline: [true, true, true, true, false, true, true, true]      // 3->2: nicht 5 Nachbarn
    },
    // Highlife (ähnlich Conway aber mit zusätzlicher Regel) - 3,6 = evolve
    {
        name: "Highlife",
        evolve: [false, false, true, false, false, true, false, false],      // 0->1: 3 oder 6 Nachbarn
        dissolve: [true, false, false, true, true, true, true, true],    // 1->0: nicht 2-3 Nachbarn
        advance: [false, false, false, false, false, true, false, false],     // 1->2: 6 Nachbarn (seltener)
        regress: [true, false, false, false, true, true, false, true],     // 2->1: nicht 4 oder 7 Nachbarn
        mature: [false, false, false, false, false, false, false, true],      // 2->3: 8 Nachbarn (seltener)
        decline: [true, true, true, true, false, true, true, false]      // 3->2: nicht 5 oder 8 Nachbarn
    },
    // Seeds (explosiv) - 2 = evolve, alles stirbt
    {
        name: "Seeds",
        evolve: [false, true, false, false, false, false, false, false],      // 0->1: 2 Nachbarn
        dissolve: [true, true, true, true, true, true, true, true],    // 1->0: alle sterben
        advance: [false, false, false, false, false, true, false, false],     // 1->2: 6 Nachbarn (seltener)
        regress: [true, true, false, true, true, true, true, true],     // 2->1: nicht 3 Nachbarn
        mature: [false, false, false, false, false, false, true, false],      // 2->3: 7 Nachbarn (seltener)
        decline: [true, true, true, false, true, true, true, true]      // 3->2: nicht 4 Nachbarn
    },
    // Mazectric (labyrinth-ähnlich) - 3 = evolve, 1-4 = survive
    {
        name: "Mazectric",
        evolve: [false, false, true, false, false, false, false, false],      // 0->1: 3 Nachbarn
        dissolve: [false, true, true, true, true, true, true, true],    // 1->0: nicht 1-4 Nachbarn
        advance: [false, false, false, false, false, true, false, false],     // 1->2: 6 Nachbarn (seltener)
        regress: [true, true, true, false, false, true, true, true],     // 2->1: nicht 4-5 Nachbarn
        mature: [false, false, false, false, false, false, true, false],      // 2->3: 7 Nachbarn (seltener)
        decline: [true, true, true, true, true, false, true, true]      // 3->2: nicht 6 Nachbarn
    },
    // Coral (wächst langsam) - 3+ = evolve, 4-8 = survive
    {
        name: "Coral",
        evolve: [false, false, true, true, true, true, true, true],      // 0->1: 3+ Nachbarn
        dissolve: [true, true, true, false, false, false, false, false],    // 1->0: nicht 4-8 Nachbarn
        advance: [false, false, false, false, false, true, true, true],     // 1->2: 6+ Nachbarn (seltener)
        regress: [true, true, true, false, false, false, false, false],     // 2->1: nicht 4+ Nachbarn
        mature: [false, false, false, false, false, false, true, true],      // 2->3: 7+ Nachbarn (seltener)
        decline: [true, true, true, true, false, false, false, false]      // 3->2: nicht 5+ Nachbarn
    },
    // Life without death - 3 = evolve, nichts stirbt
    {
        name: "Life without Death",
        evolve: [false, false, true, false, false, false, false, false],      // 0->1: 3 Nachbarn
        dissolve: [false, false, false, false, false, false, false, false],    // 1->0: nichts stirbt
        advance: [false, false, false, false, false, true, false, false],     // 1->2: 6 Nachbarn (seltener)
        regress: [false, false, false, false, false, false, false, false],     // 2->1: nichts regrediert
        mature: [false, false, false, false, false, false, true, false],      // 2->3: 7 Nachbarn (seltener)
        decline: [false, false, false, false, false, false, false, false]      // 3->2: nichts dekliniert
    },
    // Replicator - 1,3,5,7 = evolve, 2,4,6,8 = survive
    {
        name: "Replicator",
        evolve: [true, false, true, false, true, false, true, false],      // 0->1: 1,3,5,7 Nachbarn
        dissolve: [false, true, false, true, false, true, false, true],    // 1->0: 2,4,6,8 Nachbarn
        advance: [false, false, false, false, false, true, false, true],     // 1->2: 6,8 Nachbarn (seltener)
        regress: [true, false, true, false, true, false, true, false],     // 2->1: 1,3,5,7 Nachbarn
        mature: [true, false, false, false, false, false, false, false],      // 2->3: 1 Nachbarn (seltener)
        decline: [false, true, false, true, false, true, false, true]      // 3->2: 2,4,6,8 Nachbarn
    },
    // Move (bewegt sich) - 2,4,5 = evolve, nur 5 überlebt
    {
        name: "Move",
        evolve: [false, true, false, true, true, false, false, false],      // 0->1: 2,4,5 Nachbarn
        dissolve: [true, true, true, true, false, true, true, true],    // 1->0: nicht 5 Nachbarn
        advance: [false, false, false, false, false, true, false, false],     // 1->2: 6 Nachbarn (seltener)
        regress: [true, true, false, true, true, false, true, true],     // 2->1: nicht 3,6 Nachbarn
        mature: [false, false, false, false, false, false, true, false],      // 2->3: 7 Nachbarn (seltener)
        decline: [true, true, true, false, true, true, false, true]      // 3->2: nicht 4,7 Nachbarn
    }
];

/**
 * Konvertiert ein Regel-Array in ein Byte
 * @param ruleArray - Array mit 8 Boolean-Werten
 * @returns Byte-Wert
 */
export function ruleArrayToByte(ruleArray: boolean[]): number {
    let byte = 0;
    for (let i = 0; i < 8; i++) {
        if (ruleArray[i]) {
            byte |= (1 << i);
        }
    }
    return byte;
}

/**
 * Fügt zufällige Variationen zu einem Regel-Array hinzu
 * @param ruleArray - Ursprüngliches Regel-Array
 * @param variation - Variations-Level
 * @returns Modifiziertes Regel-Array
 */
export function addVariations(ruleArray: boolean[], variation: number): boolean[] {
    if (variation === 0) return [...ruleArray];

    const newRuleArray = [...ruleArray];
    const randomIndex = Math.floor(Math.random() * 8);

    if (Math.random() < 0.3) {
        newRuleArray[randomIndex] = !newRuleArray[randomIndex];
    }

    return newRuleArray;
}

/**
 * Generiert Regelsets für alle Teams
 * @param maxTeams - Anzahl der Teams (Standard: 64)
 * @returns Array von Team-Regel-Objekten
 */
export function generateTeamRules(maxTeams: number = 64): TeamRule[] {
    const teamRules: TeamRule[] = [];

    for (let team = 0; team < maxTeams; team++) {
        const template = ruleTemplates[team % ruleTemplates.length];
        const variation = Math.floor(team / ruleTemplates.length);

        // Erstelle Regel-Arrays mit Variationen
        const evolveRule = addVariations(template.evolve, variation);
        const dissolveRule = addVariations(template.dissolve, variation);
        const advanceRule = addVariations(template.advance, variation);
        const regressRule = addVariations(template.regress, variation);
        const matureRule = addVariations(template.mature, variation);
        const declineRule = addVariations(template.decline, variation);

        teamRules.push({
            teamId: team,
            baseName: template.name,
            variation: variation,
            evolve: evolveRule,
            dissolve: dissolveRule,
            advance: advanceRule,
            regress: regressRule,
            mature: matureRule,
            decline: declineRule
        });
    }

    return teamRules;
}

/**
 * Konvertiert Team-Regeln in Byte-Arrays für GPU-Upload
 * @param teamRules - Array von Team-Regel-Objekten
 * @returns Objekt mit allen Regel-Byte-Arrays
 */
export function convertRulesToBytes(teamRules: TeamRule[]): RuleBytes {
    const maxTeams = teamRules.length;

    // Erstelle Byte-Arrays für alle Regel-Typen
    const evolveRulesBytes = new Uint8Array(maxTeams);
    const dissolveRulesBytes = new Uint8Array(maxTeams);
    const advanceRulesBytes = new Uint8Array(maxTeams);
    const regressRulesBytes = new Uint8Array(maxTeams);
    const matureRulesBytes = new Uint8Array(maxTeams);
    const declineRulesBytes = new Uint8Array(maxTeams);

    // Konvertiere alle Regeln
    for (let team = 0; team < maxTeams; team++) {
        evolveRulesBytes[team] = ruleArrayToByte(teamRules[team].evolve);
        dissolveRulesBytes[team] = ruleArrayToByte(teamRules[team].dissolve);
        advanceRulesBytes[team] = ruleArrayToByte(teamRules[team].advance);
        regressRulesBytes[team] = ruleArrayToByte(teamRules[team].regress);
        matureRulesBytes[team] = ruleArrayToByte(teamRules[team].mature);
        declineRulesBytes[team] = ruleArrayToByte(teamRules[team].decline);
    }

    return {
        evolveRulesBytes,
        dissolveRulesBytes,
        advanceRulesBytes,
        regressRulesBytes,
        matureRulesBytes,
        declineRulesBytes
    };
}

/**
 * Erstellt WebGL-kompatible Arrays für Uniforms
 * @param ruleBytes - Objekt mit allen Regel-Byte-Arrays
 * @returns Objekt mit allen WebGL-Arrays
 */
export function createUniformArrays(ruleBytes: RuleBytes): UniformArrays {
    const maxTeams = ruleBytes.evolveRulesBytes.length;

    // Erstelle Int32Arrays für WebGL
    const evolveRulesArray = new Int32Array(maxTeams);
    const dissolveRulesArray = new Int32Array(maxTeams);
    const advanceRulesArray = new Int32Array(maxTeams);
    const regressRulesArray = new Int32Array(maxTeams);
    const matureRulesArray = new Int32Array(maxTeams);
    const declineRulesArray = new Int32Array(maxTeams);

    // Kopiere Bytes in Int32Arrays
    for (let team = 0; team < maxTeams; team++) {
        evolveRulesArray[team] = ruleBytes.evolveRulesBytes[team];
        dissolveRulesArray[team] = ruleBytes.evolveRulesBytes[team];
        advanceRulesArray[team] = ruleBytes.advanceRulesBytes[team];
        regressRulesArray[team] = ruleBytes.regressRulesBytes[team];
        matureRulesArray[team] = ruleBytes.matureRulesBytes[team];
        declineRulesArray[team] = ruleBytes.declineRulesBytes[team];
    }

    return {
        evolveRulesArray,
        dissolveRulesArray,
        advanceRulesArray,
        regressRulesArray,
        matureRulesArray,
        declineRulesArray
    };
}

/**
 * Hauptfunktion - Generiert komplette Regel-Daten für WebGL
 * @param maxTeams - Anzahl der Teams
 * @returns Komplette Regel-Daten
 */
export function generateCompleteRuleData(maxTeams: number = 64): CompleteRuleData {
    // 1. Team-Regeln generieren
    const teamRules = generateTeamRules(maxTeams);

    // 2. In Bytes konvertieren
    const ruleBytes = convertRulesToBytes(teamRules);

    // 3. WebGL-Arrays erstellen
    const uniformArrays = createUniformArrays(ruleBytes);

    return {
        teamRules,
        ...ruleBytes,
        ...uniformArrays
    };
}

/**
 * Debug-Funktion: Zeigt Regel-Informationen für ein Team
 * @param teamId - Team-ID
 * @param teamRules - Team-Regel-Array
 */
export function debugTeamRules(teamId: number, teamRules: TeamRule[]): void {
    const team = teamRules[teamId];
    console.log(`Team ${teamId} (${team.baseName} v${team.variation}):`);
    console.log('  Evolve (0->1, 1-8 neighbors):', team.evolve.map((rule, i) => rule ? i + 1 : null).filter(x => x !== null));
    console.log('  Dissolve (1->0, 1-8 neighbors):', team.dissolve.map((rule, i) => rule ? i + 1 : null).filter(x => x !== null));
    console.log('  Advance (1->2, 1-8 neighbors):', team.advance.map((rule, i) => rule ? i + 1 : null).filter(x => x !== null));
    console.log('  Regress (2->1, 2-8 neighbors):', team.regress.map((rule, i) => rule ? i + 1 : null).filter(x => x !== null));
    console.log('  Mature (2->3, 2-8 neighbors):', team.mature.map((rule, i) => rule ? i + 1 : null).filter(x => x !== null));
    console.log('  Decline (3->2, 3-8 neighbors):', team.decline.map((rule, i) => rule ? i + 1 : null).filter(x => x !== null));
}

// Export für Browser (globale Variablen)
if (typeof window !== 'undefined') {
    (window as any).TeamRules = {
        ruleTemplates,
        generateTeamRules,
        convertRulesToBytes,
        createUniformArrays,
        generateCompleteRuleData,
        debugTeamRules
    };
}
