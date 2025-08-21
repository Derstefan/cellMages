// Spell-Manager für das Laden und Verwalten von Spells
import { CELL_TYPES } from '../cell-types-loader.js';
import { Spell } from './spell.js';
import { SpellParameters, SpellData, SpellConfig } from './types.js';

export class SpellManager {
    private spells: Map<string, Spell> = new Map();
    private spellBook: Spell[] = [];
    private categories: Map<string, Spell[]> = new Map();
    private spellConfigs: Map<string, SpellConfig> = new Map();

    constructor() {
        this.initializeDefaultSpells();
        this.organizeSpellsByCategory();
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

        this.addSpell(new Spell('Feuerring', {
            cellType: CELL_TYPES.FIRE,
            pattern: 'circle',
            radius: 3,
            cooldown: 200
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

        this.addSpell(new Spell('Wasserschwall', {
            cellType: CELL_TYPES.WATER,
            pattern: 'spray',
            intensity: 3,
            cooldown: 120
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

        this.addSpell(new Spell('Erdbeben', {
            cellType: CELL_TYPES.STONE,
            pattern: 'burst',
            intensity: 6,
            cooldown: 400
        }));

        // Luft-Spells
        this.addSpell(new Spell('Luftstoß', {
            cellType: CELL_TYPES.AIR,
            pattern: 'single',
            cooldown: 60
        }));

        this.addSpell(new Spell('Windtunnel', {
            cellType: CELL_TYPES.AIR,
            pattern: 'line',
            intensity: 4,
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

        this.addSpell(new Spell('Eissturm', {
            cellType: CELL_TYPES.ICE,
            pattern: 'spray',
            intensity: 4,
            cooldown: 250
        }));

        this.addSpell(new Spell('Lava-Fontäne', {
            cellType: CELL_TYPES.LAVA,
            pattern: 'burst',
            intensity: 5,
            cooldown: 350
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

    // Spells nach Kategorien organisieren
    private organizeSpellsByCategory(): void {
        this.categories.clear();

        this.spellBook.forEach(spell => {
            const cellType = spell.getParameters().cellType;
            const category = this.getCategoryForCellType(cellType);

            if (!this.categories.has(category)) {
                this.categories.set(category, []);
            }
            this.categories.get(category)!.push(spell);
        });
    }

    // Kategorie basierend auf Zelltyp bestimmen
    private getCategoryForCellType(cellType: any): string {
        const categoryMap: { [key: string]: string } = {
            [CELL_TYPES.FIRE]: 'Feuer',
            [CELL_TYPES.WATER]: 'Wasser',
            [CELL_TYPES.STONE]: 'Erde',
            [CELL_TYPES.SAND]: 'Erde',
            [CELL_TYPES.AIR]: 'Luft',
            [CELL_TYPES.LIGHTNING]: 'Elementar',
            [CELL_TYPES.PLASMA]: 'Elementar',
            [CELL_TYPES.ICE]: 'Elementar',
            [CELL_TYPES.LAVA]: 'Elementar',
            [CELL_TYPES.DEATH]: 'Schatten',
            [CELL_TYPES.LIFE]: 'Licht'
        };

        return categoryMap[cellType] || 'Sonstige';
    }

    // Spell hinzufügen
    addSpell(spell: Spell): void {
        this.spells.set(spell.getName(), spell);
        this.spellBook = Array.from(this.spells.values());
        this.organizeSpellsByCategory();
    }

    // Mehrere Spells auf einmal hinzufügen
    addSpells(spells: Spell[]): void {
        spells.forEach(spell => this.addSpell(spell));
    }

    // Spell nach Namen abrufen
    getSpell(name: string): Spell | undefined {
        return this.spells.get(name);
    }

    // Alle verfügbaren Spells abrufen
    getAllSpells(): Spell[] {
        return [...this.spellBook];
    }

    // Spells nach Kategorie abrufen
    getSpellsByCategory(category: string): Spell[] {
        return this.categories.get(category) || [];
    }

    // Alle verfügbaren Kategorien abrufen
    getCategories(): string[] {
        return Array.from(this.categories.keys());
    }

    // Spell nach Index abrufen (für Tastatur-Steuerung)
    getSpellByIndex(index: number): Spell | undefined {
        if (index >= 0 && index < this.spellBook.length) {
            return this.spellBook[index];
        }
        return undefined;
    }

    // Spell nach Zelltyp abrufen
    getSpellsByCellType(cellType: any): Spell[] {
        return this.spellBook.filter(spell => {
            const params = spell.getParameters();
            return params.cellType === cellType;
        });
    }

    // Spells nach Cooldown filtern
    getSpellsByCooldown(maxCooldown: number): Spell[] {
        return this.spellBook.filter(spell => {
            const cooldown = spell.getCooldown();
            return cooldown <= maxCooldown;
        });
    }

    // Spells nach Intensität filtern
    getSpellsByIntensity(minIntensity: number): Spell[] {
        return this.spellBook.filter(spell => {
            const intensity = spell.getParameters().intensity || 1;
            return intensity >= minIntensity;
        });
    }

    // Alle Spells zurücksetzen (Cooldowns)
    resetAllCooldowns(): void {
        this.spellBook.forEach(spell => {
            (spell as any).lastCastTime = 0;
        });
    }

    // Cooldowns für bestimmte Kategorie zurücksetzen
    resetCooldownsByCategory(category: string): void {
        const categorySpells = this.getSpellsByCategory(category);
        categorySpells.forEach(spell => {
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
            const spellData: SpellData[] = JSON.parse(jsonData);
            this.spells.clear();
            this.spellBook = [];

            spellData.forEach((data: SpellData) => {
                const spell = new Spell(data.name, data.parameters);
                this.addSpell(spell);
            });

            this.spellBook = Array.from(this.spells.values());
            this.organizeSpellsByCategory();
        } catch (error) {
            console.error('Fehler beim Importieren der Spells:', error);
        }
    }

    // Spells aus Konfigurationsdatei laden
    loadSpellsFromConfig(configs: SpellConfig[]): void {
        configs.forEach(config => {
            const spell = new Spell(config.name, config.parameters);
            this.addSpell(spell);
        });
    }

    // Spell entfernen
    removeSpell(name: string): boolean {
        const removed = this.spells.delete(name);
        if (removed) {
            this.spellBook = Array.from(this.spells.values());
            this.organizeSpellsByCategory();
        }
        return removed;
    }

    // Alle Spells entfernen
    clearAllSpells(): void {
        this.spells.clear();
        this.spellBook = [];
        this.categories.clear();
    }

    // Statistiken über Spells abrufen
    getSpellStats(): {
        totalSpells: number;
        categories: number;
        averageCooldown: number;
        spellTypes: { [key: string]: number };
    } {
        const totalSpells = this.spellBook.length;
        const categories = this.categories.size;

        const totalCooldown = this.spellBook.reduce((sum, spell) => sum + spell.getCooldown(), 0);
        const averageCooldown = totalSpells > 0 ? totalCooldown / totalSpells : 0;

        const spellTypes: { [key: string]: number } = {};
        this.spellBook.forEach(spell => {
            const pattern = spell.getParameters().pattern || 'single';
            spellTypes[pattern] = (spellTypes[pattern] || 0) + 1;
        });

        return {
            totalSpells,
            categories,
            averageCooldown,
            spellTypes
        };
    }
}
