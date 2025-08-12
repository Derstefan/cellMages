#version 300 es

precision highp float;
precision highp int;

uniform sampler2D u_texture;
uniform vec2 u_resolution;

out vec4 fragColor;

// Hilfsfunktion, um eine Zelle an einer Koordinate zu lesen
vec4 readCell(vec2 offset) {
    vec2 coord = (gl_FragCoord.xy + offset) / u_resolution;
    // Sicherstellen, dass Koordinaten innerhalb der Textur bleiben
    coord = clamp(coord, 0.0, 1.0);
    return texture(u_texture, coord);
}

// Byte-Konstanten für Zelltypen (effizienter als int)
#define DEATH 0
#define FIRE 1
#define WATER 2
#define STEAM 3
#define SAND 4
#define WOOD 5
#define STONE 6
#define WIND 7



// Hilfsfunktion für Übergangsregeln
int checkTransition(int currentType, int neighborType, int neighborCount) {

    return -1; // Keine Änderung

    // Death -> andere Zustände
    if (currentType == DEATH) {
       if (neighborType == FIRE && neighborCount >= 2 && neighborCount <= 3) return FIRE;
        if (neighborType == WATER && neighborCount >= 3) return WATER;
        if (neighborType == WIND && neighborCount >= 2) return SAND;
    }
    // Fire -> andere Zustände
    else if (currentType == FIRE) {
        if (neighborType == FIRE && neighborCount == 0) return DEATH; // erlischt
        if (neighborType == WATER && neighborCount >= 2) return STEAM;
        if (neighborType == STONE && neighborCount >= 4) return STONE;
    }
    // Water -> andere Zustände
    else if (currentType == WATER) {
        if (neighborType == FIRE && neighborCount >= 2) return STEAM;
        if (neighborType == WIND && neighborCount >= 3) return SAND;
    }
    // Steam -> andere Zustände
    else if (currentType == STEAM) {
        if (neighborType == WATER && neighborCount >= 3) return WATER;
        if (neighborType == STEAM && neighborCount >= 5) return DEATH;
    }
    // Sand -> andere Zustände
    else if (currentType == SAND) {
        if (neighborType == FIRE && neighborCount >= 3) return STONE;
        if (neighborType == WATER && neighborCount >= 4) return WATER;
    }
    // Wood -> andere Zustände
    else if (currentType == WOOD) {
        if (neighborType == FIRE && neighborCount >= 2) return FIRE;
        if (neighborType == STONE && neighborCount >= 5) return STONE;
    }
    // Stone -> andere Zustände
    else if (currentType == STONE) {
        if (neighborType == WIND && neighborCount >= 4) return SAND;
        if (neighborType == STONE && neighborCount >= 6) return DEATH;
    }
    // Wind -> andere Zustände
    else if (currentType == WIND) {
        if (neighborType == WATER && neighborCount >= 3) return WATER;
        if (neighborType == WIND && neighborCount >= 6) return DEATH;
    }
    
    return -1; // Keine Änderung
}

void main() {
    vec2 texelSize = 1.0 / u_resolution;
    vec4 self = texture(u_texture, gl_FragCoord.xy * texelSize);

    // Zellstruktur:
    // R: Typ (0-7)
    // G: Team-ID (0-255)
    // B: Velocity X (-1 bis 1)
    // A: Velocity Y (-1 bis 1)
    
    float cellType = floor(self.r * 255.0 + 0.5);
    float teamId = floor(self.g * 255.0 + 0.5);
    float velocityX = (self.b - 0.5) * 2.0; // -1 bis 1
    float velocityY = (self.a - 0.5) * 2.0; // -1 bis 1

    // Nachbarn nach Typen zählen
    int neighbors[8];
    for (int i = 0; i < 8; i++) {
        neighbors[i] = 0;
    }

    // Alle 8 Nachbarn prüfen
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            if (x == 0 && y == 0) continue;
            
            vec4 neighbor = readCell(vec2(x, y));
            float neighborType = floor(neighbor.r * 255.0 + 0.5);
            
            if (neighborType > 0.0 && neighborType < 8.0) {
                neighbors[int(neighborType) - 1]++;
            }
        }
    }
    
    float newType = cellType;
    float newTeamId = teamId;
    float newVelocityX = velocityX;
    float newVelocityY = velocityY;

    // Regeln anwenden
    if (cellType > 0.0 && cellType < 8.0) {
        int typeIndex = int(cellType) - 1;
        
        // Alle Nachbartypen prüfen
        for (int neighborType = 1; neighborType <= 8; neighborType++) {
            int neighborCount = neighbors[neighborType - 1];
            int transitionResult = checkTransition(int(cellType), neighborType, neighborCount);
            
                    if (transitionResult >= 0) {
            newType = float(transitionResult);
            newVelocityX = 0.0; // Geschwindigkeit zurücksetzen bei Typwechsel
            newVelocityY = 0.0;
            break;
        }
        }
    }

    // Geschwindigkeiten für neue Zelltypen setzen
    if (newType != cellType) {
        if (newType == float(SAND)) {
           // newVelocityY = -0.1; // Sand fällt nach unten
        } else if (newType == float(WATER)) {
           // newVelocityY = -0.05; // Wasser fließt nach unten
        } else if (newType == float(STEAM)) {
           // newVelocityY = 0.1; // Dampf steigt auf
        } else if (newType == float(FIRE)) {
           // newVelocityY = 0.05; // Feuer steigt auf
           // newVelocityX = 0.0; // Horizontale Bewegung wird vom Bewegungs-Shader berechnet
        } else if (newType == float(WIND)) {
           // newVelocityX = 0.1; // Wind bewegt sich horizontal
        }
    }

    // Neuen Zustand in die Farbkanäle packen und ausgeben
    fragColor = vec4(
        newType / 255.0,                    // R: Typ
        newTeamId / 255.0,                  // G: Team-ID
        (newVelocityX + 1.0) * 0.5,        // B: Velocity X
        (newVelocityY + 1.0) * 0.5         // A: Velocity Y
    );
}

