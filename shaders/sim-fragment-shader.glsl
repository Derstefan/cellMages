#version 300 es

precision highp float;
precision highp int;

uniform sampler2D u_texture;
uniform vec2 u_resolution;
uniform float u_masses[28];
uniform int u_type[28];

out vec4 fragColor;

// Optimierte Hilfsfunktion
vec4 readCell(vec2 offset) {
    vec2 coord = (gl_FragCoord.xy + offset) / u_resolution;
    return texture(u_texture, clamp(coord, 0.0, 1.0));
}

// Zelltypen-Konstanten (28 Elemente)
#define DEATH 0
#define FIRE 1
#define WATER 2
#define STEAM 3
#define SAND 4
#define WOOD 5
#define STONE 6
#define WIND 7
#define LAVA 8
#define OIL 9
#define SMOKE 10
#define ICE 11
#define DIRT 12
#define METAL 13
#define ACID 14
#define MUD 15
#define PLANT 16
#define CRYSTAL 17
#define ELECTRICITY 18
#define MAGMA 19
#define VAPOR 20
#define CLAY 21
#define GRANITE 22
#define POISON 23
#define GOLD 24
#define LIGHTNING 25
#define DIAMOND 26
#define PLASMA 27

// Hilfsfunktionen für elegante Regeldefinition
bool minC(int type, int count, int neighbors[28]) {
    return neighbors[type - 1] >= count;
}

bool maxC(int type, int count, int neighbors[28]) {
    return neighbors[type - 1] <= count;
}

bool around(int type, int count, int neighbors[28]) {
    int neighborCount = neighbors[type - 1];
    return neighborCount >= count - 1 && neighborCount <= count + 1;
}

// Einfache Übergangsregel-Funktion mit großem Switch-Case
int checkTransition(int currentType, int neighbors[28]) {
    switch (currentType) {
        case DEATH:
            // Death kann zu verschiedenen Zuständen werden
            if (around(FIRE, 2, neighbors)) return FIRE;
            if (minC(WATER, 3, neighbors)) return WATER;
            if (around(WIND, 2, neighbors)) return SAND;
            if (minC(LAVA, 1, neighbors)) return LAVA;
            if (minC(PLANT, 2, neighbors)) return PLANT;
            break;
            
        case FIRE:
            // Feuer kann erlöschen oder sich verwandeln
            if (maxC(FIRE, 0, neighbors)) return DEATH;
            if (minC(WATER, 2, neighbors)) return STEAM;
            if (minC(ICE, 1, neighbors)) return WATER;
            if (minC(WOOD, 1, neighbors)) return FIRE;
            if (minC(OIL, 1, neighbors)) return FIRE;
            break;
            
        case WATER:
            // Wasser kann verdampfen oder sich mit anderen Elementen verbinden
            if (minC(FIRE, 2, neighbors)) return STEAM;
            if (minC(LAVA, 1, neighbors)) return STEAM;
            if (minC(ACID, 1, neighbors)) return ACID;
            if (minC(ICE, 3, neighbors)) return ICE;
            break;
            
        case STEAM:
            // Dampf kann kondensieren oder verschwinden
            if (minC(WATER, 3, neighbors)) return WATER;
            if (minC(STEAM, 5, neighbors)) return DEATH;
            if (minC(WIND, 2, neighbors)) return WIND;
            if (minC(ICE, 2, neighbors)) return WATER;
            break;
            
        case SAND:
            // Sand kann sich verfestigen oder aufgelöst werden
            if (minC(FIRE, 3, neighbors)) return STONE;
            if (minC(LAVA, 2, neighbors)) return STONE;
            if (minC(WATER, 4, neighbors)) return MUD;
            if (minC(CLAY, 2, neighbors)) return CLAY;
            break;
            
        case WOOD:
            // Holz kann brennen oder sich versteinern
            if (minC(FIRE, 2, neighbors)) return FIRE;
            if (minC(LAVA, 1, neighbors)) return FIRE;
            if (minC(ACID, 1, neighbors)) return DIRT;
            if (minC(WATER, 4, neighbors)) return PLANT;
            break;
            
        case STONE:
            // Stein kann erodieren oder zerfallen
            if (minC(ACID, 2, neighbors)) return DIRT;
            if (minC(LAVA, 3, neighbors)) return MAGMA;
            if (minC(ELECTRICITY, 1, neighbors)) return CRYSTAL;
            break;
            
        case WIND:
            // Wind kann sich auflösen oder andere Elemente beeinflussen
            if (minC(WATER, 3, neighbors)) return WATER;
            if (minC(SMOKE, 2, neighbors)) return SMOKE;
            if (minC(PLANT, 2, neighbors)) return PLANT;
            break;
            
        case LAVA:
            // Lava kann abkühlen oder andere Elemente schmelzen
            if (minC(WATER, 2, neighbors)) return STONE;
            if (minC(ICE, 1, neighbors)) return STEAM;
            if (minC(METAL, 2, neighbors)) return MAGMA;
            break;
            
        case OIL:
            // Öl kann brennen oder sich mit anderen Elementen verbinden
            if (minC(FIRE, 1, neighbors)) return FIRE;
            if (minC(WATER, 2, neighbors)) return MUD;
            if (minC(ACID, 1, neighbors)) return POISON;
            break;
            
        case SMOKE:
            // Rauch kann sich auflösen oder kondensieren
            if (minC(WATER, 3, neighbors)) return DIRT;
            if (minC(WIND, 4, neighbors)) return DEATH;
            if (minC(ICE, 2, neighbors)) return DIRT;
            break;
            
        case ICE:
            // Eis kann schmelzen oder sich verwandeln
            if (minC(FIRE, 1, neighbors)) return WATER;
            if (minC(LAVA, 1, neighbors)) return STEAM;
            if (minC(ELECTRICITY, 1, neighbors)) return WATER;
            break;
            
        case DIRT:
            // Dirt kann sich verwandeln oder wachsen
            if (minC(WATER, 3, neighbors)) return MUD;
            if (minC(PLANT, 2, neighbors)) return PLANT;
            if (minC(ACID, 2, neighbors)) return CLAY;
            break;
            
        case METAL:
            // Metall kann schmelzen oder sich verwandeln
            if (minC(LAVA, 2, neighbors)) return MAGMA;
            if (minC(ELECTRICITY, 1, neighbors)) return CRYSTAL;
            if (minC(ACID, 3, neighbors)) return DIRT;
            break;
            
        case ACID:
            // Säure kann andere Elemente auflösen
            if (minC(METAL, 1, neighbors)) return DIRT;
            if (minC(STONE, 2, neighbors)) return CLAY;
            if (minC(WATER, 4, neighbors)) return POISON;
            break;
            
        case MUD:
            // Schlamm kann trocknen oder sich verwandeln
            if (minC(FIRE, 2, neighbors)) return CLAY;
            if (minC(LAVA, 3, neighbors)) return CLAY;
            if (minC(PLANT, 1, neighbors)) return DIRT;
            break;
            
        case PLANT:
            // Pflanzen können wachsen oder verbrennen
            if (minC(FIRE, 1, neighbors)) return FIRE;
            if (minC(WATER, 2, neighbors)) return PLANT;
            if (minC(ACID, 1, neighbors)) return DIRT;
            break;
            
        case CRYSTAL:
            // Kristalle können wachsen oder zerbrechen
            if (minC(ELECTRICITY, 2, neighbors)) return LIGHTNING;
            if (minC(LAVA, 3, neighbors)) return DIAMOND;
            if (minC(ACID, 4, neighbors)) return DIRT;
            break;
            
        case ELECTRICITY:
            // Elektrizität kann sich entladen oder übertragen
            if (minC(METAL, 1, neighbors)) return LIGHTNING;
            if (minC(WATER, 2, neighbors)) return LIGHTNING;
            if (minC(CRYSTAL, 1, neighbors)) return PLASMA;
            break;
            
        case MAGMA:
            // Magma kann abkühlen oder andere Elemente schmelzen
            if (minC(WATER, 2, neighbors)) return STONE;
            if (minC(ICE, 3, neighbors)) return STONE;
            if (minC(METAL, 2, neighbors)) return LAVA;
            break;
            
        case VAPOR:
            // Dampf kann kondensieren oder sich verwandeln
            if (minC(ICE, 2, neighbors)) return WATER;
            if (minC(ELECTRICITY, 1, neighbors)) return STEAM;
            if (minC(CRYSTAL, 1, neighbors)) return WATER;
            break;
            
        case CLAY:
            // Ton kann sich verfestigen oder verwandeln
            if (minC(FIRE, 3, neighbors)) return STONE;
            if (minC(LAVA, 4, neighbors)) return STONE;
            if (minC(WATER, 2, neighbors)) return MUD;
            break;
            
        case GRANITE:
            // Granit kann erodieren oder sich verwandeln
            if (minC(ACID, 4, neighbors)) return SAND;
            if (minC(ELECTRICITY, 2, neighbors)) return CRYSTAL;
            if (minC(LAVA, 5, neighbors)) return MAGMA;
            break;
            
        case POISON:
            // Gift kann sich ausbreiten oder neutralisieren
            if (minC(WATER, 3, neighbors)) return ACID;
            if (minC(FIRE, 2, neighbors)) return SMOKE;
            if (minC(PLANT, 2, neighbors)) return DIRT;
            break;
            
        case GOLD:
            // Gold kann schmelzen oder sich verwandeln
            if (minC(LAVA, 2, neighbors)) return MAGMA;
            if (minC(ACID, 4, neighbors)) return DIRT;
            if (minC(ELECTRICITY, 1, neighbors)) return CRYSTAL;
            break;
            
        case LIGHTNING:
            // Blitze können sich entladen oder übertragen
            if (minC(METAL, 1, neighbors)) return ELECTRICITY;
            if (minC(WATER, 2, neighbors)) return STEAM;
            if (minC(CRYSTAL, 1, neighbors)) return PLASMA;
            break;
            
        case DIAMOND:
            // Diamanten können wachsen oder zerbrechen
            if (minC(LAVA, 4, neighbors)) return CRYSTAL;
            if (minC(ELECTRICITY, 3, neighbors)) return LIGHTNING;
            if (minC(ACID, 6, neighbors)) return DIRT;
            break;
            
        case PLASMA:
            // Plasma kann sich entladen oder übertragen
            if (minC(ICE, 2, neighbors)) return ELECTRICITY;
            if (minC(WATER, 3, neighbors)) return STEAM;
            if (minC(METAL, 1, neighbors)) return LIGHTNING;
            break;
    }
    
    return -1; // Keine Änderung
}

void main() {
    vec2 texelSize = 1.0 / u_resolution;
    vec4 self = texture(u_texture, gl_FragCoord.xy * texelSize);
    
    // Optimierte Zellstruktur-Auswertung
    float cellType = floor(self.r * 255.0 + 0.5);
    float teamId = floor(self.g * 255.0 + 0.5);
    float velocityX = (self.b - 0.5) * 2.0;
    float velocityY = (self.a - 0.5) * 2.0;

    // Optimierte Nachbarzählung - jetzt 28 Typen
    int neighbors[28];
    for (int i = 0; i < 28; i++) neighbors[i] = 0;

    // Effizientere Nachbarprüfung
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            if (x == 0 && y == 0) continue;
            
            vec4 neighbor = readCell(vec2(x, y));
            float neighborType = floor(neighbor.r * 255.0 + 0.5);
            
            if (neighborType > 0.0 && neighborType < 28.0) {
                neighbors[int(neighborType) - 1]++;
            }
        }
    }
    
    float newType = cellType;
    float newVelocityX = velocityX;
    float newVelocityY = velocityY;

    // Optimierte Regelanwendung
    if (cellType > 0.0 && cellType < 28.0) {
        // Nur relevante Nachbartypen prüfen
        for (int neighborType = 1; neighborType <= 28; neighborType++) {
            int neighborCount = neighbors[neighborType - 1];
            if (neighborCount > 0) { // Nur prüfen wenn Nachbarn vorhanden
                int transitionResult = checkTransition(int(cellType), neighbors);
                if (transitionResult >= 0) {
                    newType = float(transitionResult);
                    newVelocityX = 0.0;
                    newVelocityY = 0.0;
                    break;
                }
            }
        }
    }

    // Optimierte Ausgabe
    fragColor = vec4(
        newType / 255.0,
        teamId / 255.0,
        (newVelocityX + 1.0) * 0.5,
        (newVelocityY + 1.0) * 0.5
    );
}

