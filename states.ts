// Zentrale State-Definitionen: Masse und Typen
// Typen (Byte): 0=DEATH (tot), 1=SOLID (fest), 2=FLUID (flüssig), 3=GAS (gas)

export const NUM_TYPES = 8;

// Massen (anpassbar)
export const masses = new Float32Array([
    0.0,  // DEATH
    0.2,  // FIRE
    0.8,  // WATER
    0.1,  // STEAM
    1.2,  // SAND
    1.5,  // WOOD
    2.0,  // STONE
    0.05  // WIND
]);

// Typen (anpassbar): 0=tot, 1=fest, 2=flüssig, 3=gas
export const type = new Uint32Array([
    0,  // DEATH (tot)
    3,  // FIRE (gas)
    2,  // WATER (flüssig)
    1,  // STEAM (gas)
    1,  // SAND (fest)
    1,  // WOOD (fest)
    1,  // STONE (fest)
    3   // WIND (gas)
]);
