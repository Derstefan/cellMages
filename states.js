// Zentrale State-Definitionen: Masse und Flags (fluid/gas)
// Typen (Index): 0=DEATH, 1=FIRE, 2=WATER, 3=STEAM, 4=SAND, 5=WOOD, 6=STONE, 7=WIND

(function (global) {
    const NUM_TYPES = 8;

    // Bit-Flags
    const FLAG_FLUID_OR_GAS = 1 << 0; // fluid oder gas (bevorzugt Strömungsbewegung)

    const masses = new Float32Array(NUM_TYPES);
    const flags = new Int32Array(NUM_TYPES);

    // Massen (anpassbar)
    masses[0] = 0.0;  // DEATH
    masses[1] = 0.2;  // FIRE
    masses[2] = 0.8;  // WATER
    masses[3] = 0.1;  // STEAM
    masses[4] = 1.2;  // SAND
    masses[5] = 1.5;  // WOOD
    masses[6] = 2.0;  // STONE
    masses[7] = 0.05; // WIND

    // Flags (anpassbar)
    flags[0] = 0; // DEATH
    flags[1] = FLAG_FLUID_OR_GAS; // FIRE (Gas/Fluid-Verhalten)
    flags[2] = FLAG_FLUID_OR_GAS; // WATER
    flags[3] = FLAG_FLUID_OR_GAS; // STEAM
    flags[4] = 0;                 // SAND
    flags[5] = 0;                 // WOOD
    flags[6] = 0;                 // STONE
    flags[7] = FLAG_FLUID_OR_GAS; // WIND

    function getUniforms() {
        return { masses, flags };
    }

    global.States = { getUniforms, NUM_TYPES, FLAG_FLUID_OR_GAS };
})(typeof window !== 'undefined' ? window : globalThis);


