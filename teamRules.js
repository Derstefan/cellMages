/**
 * Team Rules Generator
 * Generiert Regelsets für verschiedene Teams mit Conway-ähnlichen Automaten
 * Erweitert um 4-Zustand-System mit 6 Übergangsregeln pro Team
 */

// Verschiedene interessante Regelsets (für 1-8 Nachbarn)
const ruleTemplates = [
    // Conway's Game of Life (klassisch) - 3 Nachbarn = evolve, 2-3 = survive
    {
        name: "Conway's Game of Life",
        evolve: [0, 0, 1, 0, 0, 0, 0, 0],      // 0->1: 3 Nachbarn
        dissolve: [1, 0, 0, 1, 1, 1, 1, 1],    // 1->0: nicht 2-3 Nachbarn
        advance: [0, 0, 0, 0, 0, 1, 0, 0],     // 1->2: 6 Nachbarn (seltener)
        regress: [1, 0, 0, 0, 1, 1, 1, 1],     // 2->1: nicht 4-8 Nachbarn
        mature: [0, 0, 0, 0, 0, 0, 1, 0],      // 2->3: 7 Nachbarn (seltener)
        decline: [1, 1, 1, 1, 0, 1, 1, 1]      // 3->2: nicht 5 Nachbarn
    },
    // Highlife (ähnlich Conway aber mit zusätzlicher Regel) - 3,6 = evolve
    {
        name: "Highlife",
        evolve: [0, 0, 1, 0, 0, 1, 0, 0],      // 0->1: 3 oder 6 Nachbarn
        dissolve: [1, 0, 0, 1, 1, 1, 1, 1],    // 1->0: nicht 2-3 Nachbarn
        advance: [0, 0, 0, 0, 0, 1, 0, 0],     // 1->2: 6 Nachbarn (seltener)
        regress: [1, 0, 0, 0, 1, 1, 0, 1],     // 2->1: nicht 4 oder 7 Nachbarn
        mature: [0, 0, 0, 0, 0, 0, 0, 1],      // 2->3: 8 Nachbarn (seltener)
        decline: [1, 1, 1, 1, 0, 1, 1, 0]      // 3->2: nicht 5 oder 8 Nachbarn
    },
    // Seeds (explosiv) - 2 = evolve, alles stirbt
    {
        name: "Seeds",
        evolve: [0, 1, 0, 0, 0, 0, 0, 0],      // 0->1: 2 Nachbarn
        dissolve: [1, 1, 1, 1, 1, 1, 1, 1],    // 1->0: alle sterben
        advance: [0, 0, 0, 0, 0, 1, 0, 0],     // 1->2: 6 Nachbarn (seltener)
        regress: [1, 1, 0, 1, 1, 1, 1, 1],     // 2->1: nicht 3 Nachbarn
        mature: [0, 0, 0, 0, 0, 0, 1, 0],      // 2->3: 7 Nachbarn (seltener)
        decline: [1, 1, 1, 0, 1, 1, 1, 1]      // 3->2: nicht 4 Nachbarn
    },
    // Mazectric (labyrinth-ähnlich) - 3 = evolve, 1-4 = survive
    {
        name: "Mazectric",
        evolve: [0, 0, 1, 0, 0, 0, 0, 0],      // 0->1: 3 Nachbarn
        dissolve: [0, 1, 1, 1, 1, 1, 1, 1],    // 1->0: nicht 1-4 Nachbarn
        advance: [0, 0, 0, 0, 0, 1, 0, 0],     // 1->2: 6 Nachbarn (seltener)
        regress: [1, 1, 1, 0, 0, 1, 1, 1],     // 2->1: nicht 4-5 Nachbarn
        mature: [0, 0, 0, 0, 0, 0, 1, 0],      // 2->3: 7 Nachbarn (seltener)
        decline: [1, 1, 1, 1, 1, 0, 1, 1]      // 3->2: nicht 6 Nachbarn
    },
    // Coral (wächst langsam) - 3+ = evolve, 4-8 = survive
    {
        name: "Coral",
        evolve: [0, 0, 1, 1, 1, 1, 1, 1],      // 0->1: 3+ Nachbarn
        dissolve: [1, 1, 1, 0, 0, 0, 0, 0],    // 1->0: nicht 4-8 Nachbarn
        advance: [0, 0, 0, 0, 0, 1, 1, 1],     // 1->2: 6+ Nachbarn (seltener)
        regress: [1, 1, 1, 0, 0, 0, 0, 0],     // 2->1: nicht 4+ Nachbarn
        mature: [0, 0, 0, 0, 0, 0, 1, 1],      // 2->3: 7+ Nachbarn (seltener)
        decline: [1, 1, 1, 1, 0, 0, 0, 0]      // 3->2: nicht 5+ Nachbarn
    },
    // Life without death - 3 = evolve, nichts stirbt
    {
        name: "Life without Death",
        evolve: [0, 0, 1, 0, 0, 0, 0, 0],      // 0->1: 3 Nachbarn
        dissolve: [0, 0, 0, 0, 0, 0, 0, 0],    // 1->0: nichts stirbt
        advance: [0, 0, 0, 0, 0, 1, 0, 0],     // 1->2: 6 Nachbarn (seltener)
        regress: [0, 0, 0, 0, 0, 0, 0, 0],     // 2->1: nichts regrediert
        mature: [0, 0, 0, 0, 0, 0, 1, 0],      // 2->3: 7 Nachbarn (seltener)
        decline: [0, 0, 0, 0, 0, 0, 0, 0]      // 3->2: nichts dekliniert
    },
    // Replicator - 1,3,5,7 = evolve, 2,4,6,8 = survive
    {
        name: "Replicator",
        evolve: [1, 0, 1, 0, 1, 0, 1, 0],      // 0->1: 1,3,5,7 Nachbarn
        dissolve: [0, 1, 0, 1, 0, 1, 0, 1],    // 1->0: 2,4,6,8 Nachbarn
        advance: [0, 0, 0, 0, 0, 1, 0, 1],     // 1->2: 6,8 Nachbarn (seltener)
        regress: [1, 0, 1, 0, 1, 0, 1, 0],     // 2->1: 1,3,5,7 Nachbarn
        mature: [1, 0, 0, 0, 0, 0, 0, 0],      // 2->3: 1 Nachbarn (seltener)
        decline: [0, 1, 0, 1, 0, 1, 0, 1]      // 3->2: 2,4,6,8 Nachbarn
    },
    // Move (bewegt sich) - 2,4,5 = evolve, nur 5 überlebt
    {
        name: "Move",
        evolve: [0, 1, 0, 1, 1, 0, 0, 0],      // 0->1: 2,4,5 Nachbarn
        dissolve: [1, 1, 1, 1, 0, 1, 1, 1],    // 1->0: nicht 5 Nachbarn
        advance: [0, 0, 0, 0, 0, 1, 0, 0],     // 1->2: 6 Nachbarn (seltener)
        regress: [1, 1, 0, 1, 1, 0, 1, 1],     // 2->1: nicht 3,6 Nachbarn
        mature: [0, 0, 0, 0, 0, 0, 1, 0],      // 2->3: 7 Nachbarn (seltener)
        decline: [1, 1, 1, 0, 1, 1, 0, 1]      // 3->2: nicht 4,7 Nachbarn
    }
];

/**
 * Konvertiert ein Regel-Array in ein Byte
 * @param {Array} ruleArray - Array mit 8 Boolean-Werten
 * @returns {number} Byte-Wert
 */
function ruleArrayToByte(ruleArray) {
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
 * @param {Array} ruleArray - Ursprüngliches Regel-Array
 * @param {number} variation - Variations-Level
 * @returns {Array} Modifiziertes Regel-Array
 */
function addVariations(ruleArray, variation) {
    if (variation === 0) return [...ruleArray];

    const newRuleArray = [...ruleArray];
    const randomIndex = Math.floor(Math.random() * 8);

    if (Math.random() < 0.3) {
        newRuleArray[randomIndex] = 1 - newRuleArray[randomIndex];
    }

    return newRuleArray;
}

/**
 * Generiert Regelsets für alle Teams
 * @param {number} maxTeams - Anzahl der Teams (Standard: 64)
 * @returns {Array} Array von Team-Regel-Objekten
 */
function generateTeamRules(maxTeams = 64) {
    const teamRules = [];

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
 * @param {Array} teamRules - Array von Team-Regel-Objekten
 * @returns {Object} Objekt mit allen Regel-Byte-Arrays
 */
function convertRulesToBytes(teamRules) {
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
 * @param {Object} ruleBytes - Objekt mit allen Regel-Byte-Arrays
 * @returns {Object} Objekt mit allen WebGL-Arrays
 */
function createUniformArrays(ruleBytes) {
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
        dissolveRulesArray[team] = ruleBytes.dissolveRulesBytes[team];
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
 * @param {number} maxTeams - Anzahl der Teams
 * @returns {Object} Komplette Regel-Daten
 */
function generateCompleteRuleData(maxTeams = 64) {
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
 * @param {number} teamId - Team-ID
 * @param {Array} teamRules - Team-Regel-Array
 */
function debugTeamRules(teamId, teamRules) {
    const team = teamRules[teamId];
    console.log(`Team ${teamId} (${team.baseName} v${team.variation}):`);
    console.log('  Evolve (0->1, 1-8 neighbors):', team.evolve.map((rule, i) => rule ? i + 1 : null).filter(x => x));
    console.log('  Dissolve (1->0, 1-8 neighbors):', team.dissolve.map((rule, i) => rule ? i + 1 : null).filter(x => x));
    console.log('  Advance (1->2, 1-8 neighbors):', team.advance.map((rule, i) => rule ? i + 1 : null).filter(x => x));
    console.log('  Regress (2->1, 2-8 neighbors):', team.regress.map((rule, i) => rule ? i + 1 : null).filter(x => x));
    console.log('  Mature (2->3, 2-8 neighbors):', team.mature.map((rule, i) => rule ? i + 1 : null).filter(x => x));
    console.log('  Decline (3->2, 3-8 neighbors):', team.decline.map((rule, i) => rule ? i + 1 : null).filter(x => x));
}

// Export für Browser (falls als Modul verwendet)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ruleTemplates,
        generateTeamRules,
        convertRulesToBytes,
        createUniformArrays,
        generateCompleteRuleData,
        debugTeamRules
    };
}

// Export für Browser (globale Variablen)
if (typeof window !== 'undefined') {
    window.TeamRules = {
        ruleTemplates,
        generateTeamRules,
        convertRulesToBytes,
        createUniformArrays,
        generateCompleteRuleData,
        debugTeamRules
    };
}
