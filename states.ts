// Zentrale State-Definitionen: Masse und Typen
// Typen (Byte): 0=DEATH (tot), 1=SOLID (fest), 2=FLUID (flüssig), 3=GAS (gas)

export const NUM_TYPES = 28; // 8 ursprüngliche + 20 neue

// Massen (anpassbar)
export const masses = new Float32Array([
    0.0,  // DEATH
    0.2,  // FIRE
    0.8,  // WATER
    0.1,  // STEAM
    1.2,  // SAND
    1.5,  // WOOD
    2.0,  // STONE
    0.05, // WIND
    0.3,  // LAVA
    0.6,  // OIL
    0.4,  // SMOKE
    1.8,  // ICE
    1.0,  // DIRT
    2.5,  // METAL
    0.7,  // ACID
    1.3,  // MUD
    0.9,  // PLANT
    1.6,  // CRYSTAL
    0.5,  // ELECTRICITY
    1.1,  // MAGMA
    0.8,  // VAPOR
    1.4,  // CLAY
    2.2,  // GRANITE
    0.6,  // POISON
    1.7,  // GOLD
    0.4,  // LIGHTNING
    1.9,  // DIAMOND
    0.3   // PLASMA
]);

// Typen (anpassbar): 0=tot, 1=fest, 2=flüssig, 3=gas
export const type = new Uint32Array([
    0,  // DEATH (tot)
    3,  // FIRE (gas)
    2,  // WATER (flüssig)
    3,  // STEAM (gas)
    1,  // SAND (fest)
    1,  // WOOD (fest)
    1,  // STONE (fest)
    3,  // WIND (gas)
    2,  // LAVA (flüssig)
    2,  // OIL (flüssig)
    3,  // SMOKE (gas)
    1,  // ICE (fest)
    1,  // DIRT (fest)
    1,  // METAL (fest)
    2,  // ACID (flüssig)
    2,  // MUD (flüssig)
    1,  // PLANT (fest)
    1,  // CRYSTAL (fest)
    3,  // ELECTRICITY (gas)
    2,  // MAGMA (flüssig)
    3,  // VAPOR (gas)
    1,  // CLAY (fest)
    1,  // GRANITE (fest)
    2,  // POISON (flüssig)
    1,  // GOLD (fest)
    3,  // LIGHTNING (gas)
    1,  // DIAMOND (fest)
    3   // PLASMA (gas)
]);
