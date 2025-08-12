#version 300 es

precision highp float;
precision highp int;

uniform sampler2D u_texture;
uniform vec2 u_resolution;
// State-Uniforms (erweiterbar – hier 8, aber Logik ist generisch)
uniform float u_masses[8];
uniform int u_flags[8];

out vec4 fragColor;

// Zelltypen (Byte-IDs)
#define DEATH 0
#define FIRE 1
#define WATER 2
#define STEAM 3
#define SAND 4
#define WOOD 5
#define STONE 6
#define WIND 7

#define MAX_TYPES 8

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

float getTeamId(vec4 cell) {
    return floor(cell.g * 255.0 + 0.5);
}

float getMass(float typeId) {
    int ti = int(typeId);
    if (ti < 0 || ti >= MAX_TYPES) return 0.0;
    return u_masses[ti];
}

bool isFluidOrGas(float typeId) {
    int ti = int(typeId);
    if (ti < 0 || ti >= MAX_TYPES) return false;
    return (u_flags[ti] & 1) != 0; // FLAG_FLUID_OR_GAS
}

float decodeDir1(float c) { return c < 0.25 ? -1.0 : (c > 0.75 ? 1.0 : 0.0); }
vec2 extractVelocity(vec4 cell) { return vec2(decodeDir1(cell.b), decodeDir1(cell.a)); }

vec2 encodeDir(vec2 dir) {
    float bx = dir.x < 0.0 ? 0.0 : (dir.x > 0.0 ? 1.0 : 0.5);
    float ay = dir.y < 0.0 ? 0.0 : (dir.y > 0.0 ? 1.0 : 0.5);
    return vec2(bx, ay);
}

//random vector of left, right or go straight, depending on the direction of the cell
vec2 randomDir(vec2 dir) {
    // Liste der möglichen Richtungen
    vec2 dirs[3];
    
    // orthogonale Varianten finden, indem jeweils eine Koordinate genullt wird
    dirs[0] = vec2(dir.x, 0.0); // gleiche x-Richtung, y = 0
    dirs[1] = vec2(0.0, dir.y); // gleiche y-Richtung, x = 0
    dirs[2] = dir;              // Originalrichtung

    // Zufallsindex auswählen
    float r = random(dir); // deine eigene random()-Funktion
    int idx = int(floor(r * 3.0));

    return dirs[idx];
}


vec2 normalizeDiscrete(vec2 v) {
    float x = (v.x > 0.5) ? 1.0 : ((v.x < -0.5) ? -1.0 : 0.0);
    float y = (v.y > 0.5) ? 1.0 : ((v.y < -0.5) ? -1.0 : 0.0);
    return vec2(x, y);
}

vec2 desiredStep(vec4 cell) {
    vec2 v = extractVelocity(cell);
    if (abs(v.x) < 0.5 && abs(v.y) < 0.5) return vec2(0.0);
    return vec2(sign(v.x), sign(v.y));
}

// --------------------------------------------
// Strömung: Ziel mit geringstem Widerstand
// --------------------------------------------

float resistanceAt(vec2 pos) {
    if (outOfBounds(pos)) return 1e6;
    vec4 c = readCellAt(pos);
    float t = getTypeId(c);
    if (t == float(DEATH)) return 0.0; // frei bevorzugt
    return getMass(t);
}

void perpendiculars(vec2 step, out vec2 leftP, out vec2 rightP) {
    leftP = vec2(-step.y, step.x);
    rightP = vec2(step.y, -step.x);
}

vec2 chooseBestDestination(vec2 pos, vec4 cell) {
    float t = getTypeId(cell);
    vec2 step = desiredStep(cell);
    if (length(step) < 0.5) return pos;
    vec2 primary = pos + step;
    if (!isFluidOrGas(t)) return primary;

    vec2 lp, rp; perpendiculars(step, lp, rp);
    vec2 leftAdj = primary + lp;
    vec2 rightAdj = primary + rp;
    float rPrim = resistanceAt(primary);
    float rLeft = resistanceAt(leftAdj);
    float rRight = resistanceAt(rightAdj);
    float bestR = rPrim; vec2 best = primary;
    if (rLeft < bestR) { bestR = rLeft; best = leftAdj; }
    if (rRight < bestR) { bestR = rRight; best = rightAdj; }
    return best;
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
            vec2 dest = chooseBestDestination(npos, ncell);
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
// Verlassen die Zelle? (einfach: Ziel != eigene Position)
// --------------------------------------------

bool isLeaving(vec2 pos) {
    vec4 c = readCellAt(pos);
    float t = getTypeId(c);
    if (t <= float(DEATH) || t >= float(MAX_TYPES)) return false;
    vec2 step = desiredStep(c);
    if (length(step) < 0.5) return false;
    vec2 dest = chooseBestDestination(pos, c);
    if (outOfBounds(dest)) return false;
    return (abs(dest.x - pos.x) > 0.5 || abs(dest.y - pos.y) > 0.5);
}

// --------------------------------------------
// Impuls/Momentum und Mischen (erweiterbar)
// --------------------------------------------

vec2 momentumDir(float m1, vec2 v1, float m2, vec2 v2) {
    vec2 sum = v1 * m1 + v2 * m2;
    return normalizeDiscrete(sum);
}

int mixRule(int a, int b) {
    if (a == b) return a;

    bool aFluid = (u_flags[a] & 1) != 0;
    bool bFluid = (u_flags[b] & 1) != 0;
    if (aFluid && bFluid) {
        // Fluide/Gase mischen: schwerer Typ dominiert (einfaches Modell)
        return getMass(float(a)) >= getMass(float(b)) ? a : b;
    }

    // Beispielhafte Reaktionen (leicht erweiterbar)
    if ((a == FIRE && b == WATER) || (a == WATER && b == FIRE)) return int(STEAM);
    if ((a == FIRE && b == SAND) || (a == SAND && b == FIRE)) return int(STONE);
    if ((a == WIND && b == SAND) || (a == SAND && b == WIND)) return int(SAND);
    if ((a == WIND && b == WOOD) || (a == WOOD && b == WIND)) return int(WOOD);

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
    float hereType = getTypeId(here);

    vec2 candPos[8];
    vec4 candCell[8];
    int n = collectCandidates(pos, candPos, candCell);

    // 1) Frei oder wird frei (DEATH oder Ziel verlässt sich): Kandidaten landen hier
    if (hereType == float(DEATH) || isLeaving(pos)) {
        if (n == 0) {
            fragColor = vec4(0.0, 0.0, 0.5, 0.5);
            return;
        }

        // Gewinner: höchster Impuls (Masse; Schrittbetrag ist immer 1)
        int best = 0; float bestScore = -1.0;
        for (int i = 0; i < 8; i++) {
            if (i >= n) break;
            float t = getTypeId(candCell[i]);
            float score = getMass(t);
            if (score > bestScore) { bestScore = score; best = i; }
        }
        // Richtung auf Ziel setzen (fließen in Richtung geringsten Widerstands)
        float tBest = getTypeId(candCell[best]);
        float teamBest = getTeamId(candCell[best]);
        vec2 flowDir = normalizeDiscrete(pos - candPos[best]);
        vec2 enc = encodeDir(flowDir);
              //  if (isFluidOrGas(float(hereType))) {
            //random direction
            vec2 dir = randomDir(flowDir);
            enc = encodeDir(dir);
        //}
        fragColor = vec4(tBest / 255.0, teamBest / 255.0, enc.x, enc.y);
        return;
    }

    // 2) Belegt und bleibt belegt: Kollision => Impuls + ggf. Mischen
    if (n == 0) {
        fragColor = here; // nichts kommt an
        return;
    }

    // Dominanter ankommender Kandidat (höchste Masse)
    int k = 0; float maxM = -1.0;
    for (int i = 0; i < 8; i++) {
        if (i >= n) break;
        float m = getMass(getTypeId(candCell[i]));
        if (m > maxM) { maxM = m; k = i; }
    }

    float incType = getTypeId(candCell[k]);

    // a) Falls nicht mischbar: keine Bewegung, stoppen
    if (!canMix(incType, hereType)) {
        if (isFluidOrGas(float(hereType))) {
            //random direction
            vec2 dir = vec2(random(pos) - 0.5, random(pos) - 0.5);
            dir = normalize(dir);
            vec2 enc = encodeDir(dir);
            fragColor = vec4(incType / 255.0, here.g, enc.x, enc.y);
            return;
        }
        fragColor = here;
        return;
    }

    // b) Mischbar: Mischtyp bestimmen und Impuls aus here + Kandidat berechnen
    int mixed = applyMix(incType, hereType);
    vec2 vHere = desiredStep(here);
    vec2 vInc = desiredStep(candCell[k]);
    vec2 dir = momentumDir(getMass(hereType), vHere, getMass(incType), vInc);
    // Fluide/Gase: setze Richtung bevorzugt entlang der ankommenden Flussrichtung
    if (isFluidOrGas(float(mixed))) {
        vec2 incDir = vInc;
        if (length(incDir) < 0.5) incDir = dir;
        dir = incDir;
    }
    vec2 enc = encodeDir(dir);

    // Team: behalte das Ziel-Team (einfaches Modell)
    fragColor = vec4(float(mixed) / 255.0, here.g, enc.x, enc.y);
}
