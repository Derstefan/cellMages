// Lader für Zelltypen - Daten direkt eingebettet für bessere Kompatibilität

// Interface für Zelltyp-Daten
export interface CellTypeData {
    id: number;
    mass: number;
    type: number;
    maxAge: number; // Maximale Lebensdauer in Ticks
    description: string;
    color: [number, number, number]; // RGB-Farbe für den Display-Shader
    dangerous: boolean; // Ob dieser Zelltyp gefährlich ist
}

// Interface für die gesamte Konfiguration
export interface CellTypesConfig {
    cellTypes: Record<string, CellTypeData>;
    typeDescriptions: Record<string, string>;
}

// Zelltypen-Daten direkt eingebettet
export const cellTypesConfig: CellTypesConfig = {
    "cellTypes": {
        "DEATH": {
            "id": 0,
            "mass": 0.0,
            "type": 0,
            "maxAge": 0,
            "description": "tot",
            "color": [0.0, 0.0, 0.0], // Schwarz
            "dangerous": false
        },
        "FIRE": {
            "id": 1,
            "mass": 0.2,
            "type": 3,
            "maxAge": 1500,
            "description": "gas",
            "color": [1.0, 0.5, 0.0], // Orange
            "dangerous": true
        },
        "WATER": {
            "id": 2,
            "mass": 0.8,
            "type": 2,
            "maxAge": 3000,
            "description": "flüssig",
            "color": [0.0, 0.5, 1.0], // Blau
            "dangerous": false
        },
        "STEAM": {
            "id": 3,
            "mass": 0.1,
            "type": 3,
            "maxAge": 1000,
            "description": "gas",
            "color": [0.7, 0.7, 0.7], // Grau
            "dangerous": false
        },
        "SAND": {
            "id": 4,
            "mass": 1.2,
            "type": 1,
            "maxAge": 5000,
            "description": "fest",
            "color": [0.9, 0.8, 0.6], // Gelb/beige
            "dangerous": false
        },
        "WOOD": {
            "id": 5,
            "mass": 1.5,
            "type": 1,
            "maxAge": 8000,
            "description": "fest",
            "color": [0.6, 0.4, 0.2], // Braun
            "dangerous": false
        },
        "STONE": {
            "id": 6,
            "mass": 2.0,
            "type": 1,
            "maxAge": 10000,
            "description": "fest",
            "color": [0.4, 0.4, 0.4], // Dunkelgrau
            "dangerous": false
        },
        "WIND": {
            "id": 7,
            "mass": 0.05,
            "type": 3,
            "maxAge": 800,
            "description": "gas",
            "color": [0.8, 0.9, 1.0], // Hellblau/weiß
            "dangerous": false
        },
        "LAVA": {
            "id": 8,
            "mass": 0.3,
            "type": 2,
            "maxAge": 2000,
            "description": "flüssig",
            "color": [1.0, 0.2, 0.0], // Rot-orange
            "dangerous": true
        },
        "OIL": {
            "id": 9,
            "mass": 0.6,
            "type": 2,
            "maxAge": 4000,
            "description": "flüssig",
            "color": [0.3, 0.2, 0.1], // Dunkelbraun
            "dangerous": false
        },
        "SMOKE": {
            "id": 10,
            "mass": 0.4,
            "type": 3,
            "maxAge": 1200,
            "description": "gas",
            "color": [0.2, 0.2, 0.2], // Dunkelgrau
            "dangerous": false
        },
        "ICE": {
            "id": 11,
            "mass": 1.8,
            "type": 1,
            "maxAge": 6000,
            "description": "fest",
            "color": [0.7, 0.9, 1.0], // Hellblau
            "dangerous": false
        },
        "DIRT": {
            "id": 12,
            "mass": 1.0,
            "type": 1,
            "maxAge": 4000,
            "description": "fest",
            "color": [0.5, 0.3, 0.1], // Braun
            "dangerous": false
        },
        "METAL": {
            "id": 13,
            "mass": 2.5,
            "type": 1,
            "maxAge": 12000,
            "description": "fest",
            "color": [0.8, 0.8, 0.8], // Silber
            "dangerous": false
        },
        "ACID": {
            "id": 14,
            "mass": 0.7,
            "type": 2,
            "maxAge": 2500,
            "description": "flüssig",
            "color": [0.0, 1.0, 0.0], // Grün
            "dangerous": true
        },
        "MUD": {
            "id": 15,
            "mass": 1.3,
            "type": 2,
            "maxAge": 3500,
            "description": "flüssig",
            "color": [0.4, 0.2, 0.1], // Dunkelbraun
            "dangerous": false
        },
        "PLANT": {
            "id": 16,
            "mass": 0.9,
            "type": 1,
            "maxAge": 7000,
            "description": "fest",
            "color": [0.2, 0.8, 0.2], // Grün
            "dangerous": false
        },
        "CRYSTAL": {
            "id": 17,
            "mass": 1.6,
            "type": 1,
            "maxAge": 9000,
            "description": "fest",
            "color": [0.8, 0.2, 1.0], // Lila
            "dangerous": false
        },
        "ELECTRICITY": {
            "id": 18,
            "mass": 0.5,
            "type": 3,
            "maxAge": 600,
            "description": "gas",
            "color": [1.0, 1.0, 0.0], // Gelb
            "dangerous": true
        },
        "MAGMA": {
            "id": 19,
            "mass": 1.1,
            "type": 2,
            "maxAge": 3000,
            "description": "flüssig",
            "color": [0.8, 0.1, 0.0], // Dunkelrot
            "dangerous": true
        },
        "VAPOR": {
            "id": 20,
            "mass": 0.8,
            "type": 3,
            "maxAge": 900,
            "description": "gas",
            "color": [0.9, 0.9, 0.9], // Hellgrau
            "dangerous": false
        },
        "CLAY": {
            "id": 21,
            "mass": 1.4,
            "type": 1,
            "maxAge": 6000,
            "description": "fest",
            "color": [0.7, 0.4, 0.3], // Rotbraun
            "dangerous": false
        },
        "GRANITE": {
            "id": 22,
            "mass": 2.2,
            "type": 1,
            "maxAge": 15000,
            "description": "fest",
            "color": [0.5, 0.5, 0.5], // Grau
            "dangerous": false
        },
        "POISON": {
            "id": 23,
            "mass": 0.6,
            "type": 2,
            "maxAge": 2000,
            "description": "flüssig",
            "color": [0.1, 0.5, 0.1], // Dunkelgrün
            "dangerous": true
        },
        "GOLD": {
            "id": 24,
            "mass": 1.7,
            "type": 1,
            "maxAge": 20000,
            "description": "fest",
            "color": [1.0, 0.8, 0.0], // Gelb
            "dangerous": false
        },
        "LIGHTNING": {
            "id": 25,
            "mass": 0.4,
            "type": 3,
            "maxAge": 400,
            "description": "gas",
            "color": [1.0, 1.0, 0.5], // Hellgelb
            "dangerous": true
        },
        "DIAMOND": {
            "id": 26,
            "mass": 1.9,
            "type": 1,
            "maxAge": 30000,
            "description": "fest",
            "color": [0.5, 0.8, 1.0], // Hellblau
            "dangerous": false
        },
        "PLASMA": {
            "id": 27,
            "mass": 0.3,
            "type": 3,
            "maxAge": 1000,
            "description": "gas",
            "color": [1.0, 0.5, 1.0], // Pink
            "dangerous": true
        }
    },
    "typeDescriptions": {
        "0": "tot",
        "1": "fest",
        "2": "flüssig",
        "3": "gas"
    }
};

// Generiere CELL_TYPES Objekt aus Konfiguration
export const CELL_TYPES: Record<string, number> = {};
Object.entries(cellTypesConfig.cellTypes).forEach(([name, data]) => {
    CELL_TYPES[name] = data.id;
});

// Generiere Massen-Array aus Konfiguration
export const masses = new Float32Array(
    Object.values(cellTypesConfig.cellTypes)
        .sort((a, b) => a.id - b.id)
        .map(cellType => cellType.mass)
);

// Generiere Typen-Array aus Konfiguration
export const type = new Uint32Array(
    Object.values(cellTypesConfig.cellTypes)
        .sort((a, b) => a.id - b.id)
        .map(cellType => cellType.type)
);

// Generiere Farben-Array aus Konfiguration
export const colors = new Float32Array(
    Object.values(cellTypesConfig.cellTypes)
        .sort((a, b) => a.id - b.id)
        .flatMap(cellType => cellType.color)
);

// Anzahl der Typen
export const NUM_TYPES = Object.keys(cellTypesConfig.cellTypes).length;

// Hilfsfunktion zum Abrufen von Zelltyp-Daten
export function getCellTypeData(cellTypeId: number): CellTypeData | undefined {
    return Object.values(cellTypesConfig.cellTypes).find(cellType => cellType.id === cellTypeId);
}

// Hilfsfunktion zum Abrufen des Zelltyp-Namens
export function getCellTypeName(cellTypeId: number): string | undefined {
    const entry = Object.entries(cellTypesConfig.cellTypes).find(([_, data]) => data.id === cellTypeId);
    return entry ? entry[0] : undefined;
}

// Hilfsfunktion zum Abrufen der Typ-Beschreibung
export function getTypeDescription(typeId: number): string {
    return cellTypesConfig.typeDescriptions[typeId.toString()] || 'unbekannt';
}

// Hilfsfunktion zum Abrufen der maxAge für einen Zelltyp
export function getMaxAge(cellTypeId: number): number {
    const cellType = getCellTypeData(cellTypeId);
    return cellType ? cellType.maxAge : 100; // Standard: 100 Ticks
}

// Hilfsfunktion zum Abrufen aller gefährlichen Zelltypen
export function getDangerousCellTypes(): number[] {
    return Object.values(cellTypesConfig.cellTypes)
        .filter(cellType => cellType.dangerous)
        .map(cellType => cellType.id);
}

// Hilfsfunktion zum Prüfen, ob ein Zelltyp gefährlich ist
export function isCellTypeDangerous(cellTypeId: number): boolean {
    const cellType = getCellTypeData(cellTypeId);
    return cellType ? cellType.dangerous : false;
}
