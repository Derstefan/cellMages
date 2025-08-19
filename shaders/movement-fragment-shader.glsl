#version 300 es

precision highp float;
precision highp int;

uniform sampler2D u_texture;
uniform vec2 u_resolution;
// State-Uniforms (erweiterbar – hier 28, aber Logik ist generisch)
uniform float u_masses[28];
uniform int u_type[28];

out vec4 fragColor;

// Zelltypen (Byte-IDs) - 28 Elemente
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

#define MAX_TYPES 28

// ------------------------------------------------------------
// Basis-Utilities: Lesen/Schreiben, Typ/Masse/Flags, Velocity
// ------------------------------------------------------------

float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

bool outOfBounds(vec2 p) {
    return p.x < 0.0 || p.y < 0.0 || p.x >= u_resolution.x || p.y >= u_resolution.y;
}

vec4 readCellAt(vec2 pos) {
    vec2 uv = clamp(pos / u_resolution, 0.0, 1.0);
    return texture(u_texture, uv);
}

float getTypeId(vec4 cell) {
    return floor(cell.r * 255.0 + 0.5);
}

// Hilfsfunktionen für Team-ID und Direction aus dem g-Kanal
float extractTeamId(float gChannel) {
    // Bits 0-3: Team-ID (0-15)
    return floor(gChannel * 255.0) * 0.0625; // 16.0 / 255.0 = 0.0625
}

float extractDirection(float gChannel) {
    // Bits 4-7: Direction (0-8, 9 Zustände)
    float rawDirection = floor(gChannel * 255.0 * 0.0625); // Bits 4-7
    return rawDirection;
}

float encodeTeamIdAndDirection(float teamId, float direction) {
    // Team-ID in Bits 0-3 (0-15)
    float encodedTeamId = floor(teamId * 0.0625); // 16.0 / 255.0 = 0.0625
    
    // Direction in Bits 4-7 (0-8, 9 Zustände)
    float encodedDirection = floor(direction * 0.0625); // 16.0 / 255.0 = 0.0625
    
    // Kombiniere: teamId in Bits 0-3, direction in Bits 4-7
    float combined = encodedTeamId + encodedDirection * 16.0;
    
    return combined / 255.0;
}

float getTeamId(vec4 cell) {
    return extractTeamId(cell.g); // Aus g-Kanal extrahieren
}



vec2 getVelocity(float direction){
    if(direction < 0.5) return vec2(0.0, 0.0);
    if(direction < 1.5) return vec2(1.0, 0.0);
    if(direction < 2.5) return vec2(1.0, 1.0);
    if(direction < 3.5) return vec2(0.0, 1.0);
    if(direction < 4.5) return vec2(-1.0, 1.0);
    if(direction < 5.5) return vec2(-1.0, 0.0);
    if(direction < 6.5) return vec2(-1.0, -1.0);
    if(direction < 7.5) return vec2(0.0, -1.0);
    if(direction < 8.5) return vec2(1.0, -1.0);
    return vec2(0.0, 0.0);
}

float getDirection(vec2 velocity){
    if(length(velocity) < 0.1) return 0.0;
    if(abs(velocity.x - 1.0) < 0.1 && abs(velocity.y) < 0.1) return 1.0;
    if(abs(velocity.x - 1.0) < 0.1 && abs(velocity.y - 1.0) < 0.1) return 2.0;
    if(abs(velocity.x) < 0.1 && abs(velocity.y - 1.0) < 0.1) return 3.0;
    if(abs(velocity.x + 1.0) < 0.1 && abs(velocity.y - 1.0) < 0.1) return 4.0;
    if(abs(velocity.x + 1.0) < 0.1 && abs(velocity.y) < 0.1) return 5.0;
    if(abs(velocity.x + 1.0) < 0.1 && abs(velocity.y + 1.0) < 0.1) return 6.0;
    if(abs(velocity.x) < 0.1 && abs(velocity.y + 1.0) < 0.1) return 7.0;
    if(abs(velocity.x - 1.0) < 0.1 && abs(velocity.y + 1.0) < 0.1) return 8.0;
    return 0.0;
}

// Hilfsfunktionen für diskrete Normalisierung und Encoding
vec2 normalizeDiscrete(vec2 v) {
    float x = (v.x > 0.5) ? 1.0 : ((v.x < -0.5) ? -1.0 : 0.0);
    float y = (v.y > 0.5) ? 1.0 : ((v.y < -0.5) ? -1.0 : 0.0);
    return vec2(x, y);
}

vec2 encodeDir(vec2 dir) {
    // Normalisiere auf diskrete Richtungen
    vec2 normalized = normalizeDiscrete(dir);
    
    // Konvertiere zu Direction-Wert (0-8)
    float direction = getDirection(normalized);
    
    // Velocity beibehalten, nicht auf 0.5 setzen
    return normalized;
}

float getMass(float typeId) {
    int ti = int(typeId);
    if (ti < 0 || ti >= MAX_TYPES) return 0.0;
    return u_masses[ti];
}

bool isFluid(float typeId) {
    int ti = int(typeId);
    if (ti < 0 || ti >= MAX_TYPES) return false;
    return u_type[ti] == 2;
}

bool isGas(float typeId) {
    int ti = int(typeId);
    if (ti < 0 || ti >= MAX_TYPES) return false;
    return u_type[ti] == 3;
}

bool isSolid(float typeId) {
    int ti = int(typeId);
    if (ti < 0 || ti >= MAX_TYPES) return false;
    return u_type[ti] == 1;
}

int getPhase(float typeId) {
    int ti = int(typeId);
    if (ti < 0 || ti >= MAX_TYPES) return 0;
    return u_type[ti];
}

bool isTighter(float typeId1, float typeId2) {
    int ti1 = int(typeId1);
    int ti2 = int(typeId2);
    
    // Sicherheitsprüfung
    if (ti1 < 0 || ti1 >= MAX_TYPES || ti2 < 0 || ti2 >= MAX_TYPES) return false;
    
    // Feste Materie ist "fester" als flüssige
    if (u_type[ti1] == 1 && u_type[ti2] == 2) return true;
    // Flüssige Materie ist "fester" als gasförmige
    if (u_type[ti1] == 2 && u_type[ti2] == 3) return true;
    // Feste Materie ist "fester" als gasförmige
    if (u_type[ti1] == 1 && u_type[ti2] == 3) return true;

    if (u_type[ti1] == u_type[ti2]) return getMass(typeId1) > getMass(typeId2);
    
    return false;
}









vec2 desiredStep(vec4 cell) {
    float direction = extractDirection(cell.g);
    return getVelocity(direction);
}

// Hinweis: Fluid-spezifische Zielauswahl entfernt




bool cellsHaveSameType(vec4 a, vec4 b) {
    return getTypeId(a) == getTypeId(b);
}

bool cellsHaveSameDirection(vec4 a, vec4 b) {
    float dirA = extractDirection(a.g);
    float dirB = extractDirection(b.g);
    return abs(dirA - dirB) < 0.1;
}

bool cellsHaveSameTypeAndDirection(vec4 a, vec4 b) {
    return cellsHaveSameType(a, b) && cellsHaveSameDirection(a, b);
}

// --------------------------------------------
// Kandidaten sammeln, die dieses Ziel ansteuern
// --------------------------------------------

int collectCandidates(vec2 targetPos, out vec2 candPos[8], out vec4 candCell[8]) {
    int count = 0;
    for (int dy = -1; dy <= 1; dy++) {
        for (int dx = -1; dx <= 1; dx++) {
            if (dx == 0 && dy == 0) continue;
            vec2 npos = targetPos + vec2(float(dx), float(dy));
            if (outOfBounds(npos)) continue;
            vec4 ncell = readCellAt(npos);
            float nt = getTypeId(ncell);
            if (nt <= float(DEATH) || nt >= float(MAX_TYPES)) continue;
            vec2 step = desiredStep(ncell);
            if (length(step) < 0.5) continue;
            vec2 dest = npos + desiredStep(ncell);
            if (abs(dest.x - targetPos.x) < 0.5 && abs(dest.y - targetPos.y) < 0.5) {
                candPos[count] = npos;
                candCell[count] = ncell;
                count++;
                if (count >= 8) return count;
            }
        }
    }
    return count;
}

// --------------------------------------------
// Kandidaten-Priorität bestimmen (einfach: kleinste Byte-ID gewinnt)
// --------------------------------------------

// Funktionsprototyp, da unten definiert
bool canMix(float ta, float tb);

int selectHighestPriorityCandidate(
    vec2 targetPos,
    vec4 targetCell,
    vec2 candPos[8],
    vec4 candCell[8],
    int n
) {
    int best = 0;
    int bestType = 9999;
    for (int i = 0; i < 8; i++) {
        if (i >= n) break;
        int tCand = int(getTypeId(candCell[i]));
        if (tCand < bestType) { bestType = tCand; best = i; }
    }
    return best;
}



// --------------------------------------------
// Impuls/Momentum und Mischen (erweiterbar)
// --------------------------------------------

vec2 momentumDir(float m1, vec2 v1, float m2, vec2 v2) {
    vec2 sum = v1 * m1 + v2 * m2;
    return normalizeDiscrete(sum);
}

// Liefert die resultierende Impulsrichtung zweier Zellen (ziel, kandidat)
// - Verwendet die Massen (aus Typ) als Gewichte
// - Fällt auf die ankommende Richtung zurück, wenn der Kandidat keine Bewegung hat
vec2 impulseDirection(vec4 targetCell, vec4 incomingCell) {
	float targetType = getTypeId(targetCell);
	float incomingType = getTypeId(incomingCell);
	vec2 vTarget = desiredStep(targetCell);
	vec2 vIncoming = desiredStep(incomingCell);
	vec2 dir = momentumDir(getMass(targetType), vTarget, getMass(incomingType), vIncoming);
	if (length(vIncoming) < 0.5) dir = vIncoming;
	return dir;
}

// Wie oben, aber bereits kodiert für die Ausgabe in die Kanäle B/A
vec2 impulseDirectionEncoded(vec4 targetCell, vec4 incomingCell) {
	vec2 dir = impulseDirection(targetCell, incomingCell);
	return encodeDir(dir);
}

// --------------------------------------------
// Kommutative Mix-Regeln: zentral, konstantes Array
// --------------------------------------------
struct MixRuleDef {
    int a;
    int b;
    int resultType;
};

const int NUM_MIX_RULES = 12;
const MixRuleDef MIX_RULES[NUM_MIX_RULES] = MixRuleDef[NUM_MIX_RULES](
    MixRuleDef(FIRE, WATER, STEAM),
    MixRuleDef(FIRE, SAND, STONE),
    MixRuleDef(WIND, SAND, SAND),
    MixRuleDef(WIND, WOOD, WOOD),
    MixRuleDef(LAVA, WATER, STONE),
    MixRuleDef(LAVA, ICE, STEAM),
    MixRuleDef(OIL, FIRE, FIRE),
    MixRuleDef(ACID, METAL, DIRT),
    MixRuleDef(ELECTRICITY, WATER, LIGHTNING),
    MixRuleDef(ELECTRICITY, METAL, CRYSTAL),
    MixRuleDef(PLASMA, WATER, STEAM),
    MixRuleDef(PLASMA, METAL, LIGHTNING)
);

int mixRule(int a, int b) {
    if (a == b) return -1;

    // Kommutativ: sortiere das Paar (kleinerer Typ zuerst)
    int x = a;
    int y = b;
    if (y < x) { int t = x; x = y; y = t; }

    // Nachschlagen in der konstanten Regel-Tabelle
    for (int i = 0; i < NUM_MIX_RULES; i++) {
        if (MIX_RULES[i].a == x && MIX_RULES[i].b == y) {
            return MIX_RULES[i].resultType;
        }
    }
    return -1; // kein Mix
}

bool canMix(float ta, float tb) { return mixRule(int(ta), int(tb)) >= 0; }
int applyMix(float ta, float tb) { return mixRule(int(ta), int(tb)); }

// --------------------------------------------
// Hauptlogik pro Pixel (Ziel-Zelle)
// --------------------------------------------

void main() {
    vec2 pos = gl_FragCoord.xy;
    vec4 here = readCellAt(pos);
    vec4 target = readCellAt(pos + desiredStep(here));
    float hereType = getTypeId(here);

    vec2 candPos[8];
    vec4 candCell[8];
    int n = collectCandidates(pos, candPos, candCell);
    bool isDeath = hereType == float(DEATH);
    bool sameTypeAndDirectionForward = cellsHaveSameTypeAndDirection(here, target);
    float targetType = getTypeId(target);
    bool isDeathTarget = targetType == float(DEATH);



    // no candidates
    if(n == 0){
        if(isDeath){
            fragColor = here;
            return;
        }
        if(isDeathTarget){
            fragColor = vec4(float(DEATH) / 255.0, here.g, 0.5, 0.5);
            return;
        }
        if(canMix(hereType, targetType)){
            fragColor = vec4(float(DEATH) / 255.0, here.g, 0.5, 0.5);
            return;
      }
        if((isTighter( hereType,targetType)  && targetType != hereType && !isSolid(hereType))){ 
            fragColor = vec4(targetType / 255.0, target.g,  target.b,  target.a);
            return;
        }
        fragColor = vec4(hereType / 255.0, here.g,  here.b,  here.a);
        return;
    }

    // some candidates (n>0)
    int best = selectHighestPriorityCandidate(pos, here, candPos, candCell, n);
    float tBest = getTypeId(candCell[best]);
    float teamBest = getTeamId(candCell[best]);
    
    
    bool sameTypeAndDirectionBackward = cellsHaveSameTypeAndDirection(candCell[best], here);

    if (isDeath) {
        fragColor = vec4(tBest / 255.0, candCell[best].g, candCell[best].b, candCell[best].a);
        return;
    }

    //mixing from somewhere
    if (canMix(tBest, hereType)) {
        int mixed = applyMix(tBest, hereType);
        // Direction aus here beibehalten, Velocity aus candCell übernehmen
        fragColor = vec4(float(mixed) / 255.0, here.g, candCell[best].b, candCell[best].a);
        return;
    }



    //can mix forward
    if(canMix(hereType, targetType)){
            fragColor = vec4(float(DEATH) / 255.0, encodeTeamIdAndDirection(0.0, 0.0), 0.5, 0.5);
            return;
    }
    //check change forward
    if((isTighter(hereType, targetType) && targetType != hereType && !isDeathTarget && !isSolid(hereType)) ){ 
            // Direction auf 0 setzen, aber Velocity beibehalten
            fragColor = vec4(targetType / 255.0, encodeTeamIdAndDirection(getTeamId(target), 0.0), here.b, here.a);
            return;
    }
    //check change backward
    if(isTighter(tBest, hereType) && tBest != hereType && !isSolid(tBest)){
            // Direction und Velocity aus candCell übernehmen
            fragColor = vec4(tBest / 255.0, candCell[best].g, candCell[best].b, candCell[best].a);
            return;
    }
    if(isDeathTarget){
        fragColor = vec4(float(DEATH) / 255.0, encodeTeamIdAndDirection(0.0, 0.0), 0.5, 0.5);
        return;
    }
    fragColor = vec4(hereType / 255.0, here.g, here.b, here.a);
    return;

   // if(!cellsHaveSameDirection(here, target) && !isDeathTarget){
   //     fragColor = vec4(hereType / 255.0, here.g, 0.5, 0.5);
   //     return;
   // }
    //if(sameTypeAndDirectionBackward){
    //    fragColor = vec4(tBest / 255.0, teamBest / 255.0, candCell[best].b, candCell[best].a);
    //    return;
    //}
    

}
