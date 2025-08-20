// Import der State-Konstanten
import { masses, type, colors, getMaxAge } from './cell-types-loader.js';
import { SpellManager, type Cell } from './spells.js';

// masses und type Arrays werden nur einmal beim Shader-Erstellen gesetzt

// Laden der Shader-Dateien
async function loadShader(url: string): Promise<string> {
    const response = await fetch(url);
    return await response.text();
}

// Typdefinitionen
interface Wizard {
    x: number;
    y: number;
    dir: { x: number; y: number };
    spellIndex: number;
}

interface Velocity {
    x: number;
    y: number;
}

// Hilfsfunktion: Velocity zu Direction (0-8) konvertieren
const getDirectionFromVelocity = (vx: number, vy: number): number => {
    if (Math.abs(vx) < 0.1 && Math.abs(vy) < 0.1) return 0;        // Keine Bewegung
    if (vx > 0.1 && Math.abs(vy) < 0.1) return 1;                   // Osten
    if (vx > 0.1 && vy > 0.1) return 2;                              // Südosten
    if (Math.abs(vx) < 0.1 && vy > 0.1) return 3;                   // Süden
    if (vx < -0.1 && vy > 0.1) return 4;                            // Südwesten
    if (vx < -0.1 && Math.abs(vy) < 0.1) return 5;                  // Westen
    if (vx < -0.1 && vy < -0.1) return 6;                           // Nordwesten
    if (Math.abs(vx) < 0.1 && vy < -0.1) return 7;                  // Norden
    if (vx > 0.1 && vy < -0.1) return 8;                            // Nordosten
    return 0;                                                        // Fallback
};

// Hauptfunktion für die Anwendung
async function init(): Promise<void> {
    const canvas = document.getElementById('gl-canvas') as HTMLCanvasElement;
    if (!canvas) {
        console.error('Canvas nicht gefunden');
        return;
    }

    // State-Arrays werden für Uniforms verwendet

    const gl = canvas.getContext('webgl2');
    if (!gl) {
        alert('WebGL 2.0 wird nicht unterstützt. Bitte einen modernen Browser verwenden.');
        return;
    }

    // TypeScript weiß jetzt, dass gl nicht null ist
    const glContext = gl as WebGL2RenderingContext;

    const speedSlider = document.getElementById('speed-slider') as HTMLInputElement;
    if (!speedSlider) {
        console.error('Speed Slider nicht gefunden');
        return;
    }

    let simulationInterval = 400 - speedSlider.valueAsNumber;
    speedSlider.oninput = () => {
        simulationInterval = 400 - speedSlider.valueAsNumber;
    };

    // Sim-Dimensionen (größer als Bildschirm für Zoom/Pan)
    const simWidth = 512;
    const simHeight = 512;

    // Zoom und Pan Variablen
    let zoom = 0.3; // Startet zoomed out
    let panX = 0.0;
    let panY = 0.0;

    // Target-Werte für smooth interpolation
    let targetZoom = 0.3;
    let targetPanX = 0.0;
    let targetPanY = 0.0;

    // Maus-Interaktion Variablen
    let isDragging = false;
    let lastMouseX = 0;
    let lastMouseY = 0;

    // Spell-Manager initialisieren
    const spellManager = new SpellManager();

    // Wizard-Steuerung
    let wizard: Wizard = {
        x: Math.floor(simWidth / 2),
        y: Math.floor(simHeight / 2),
        dir: { x: 0, y: -1 }, // initial up
        spellIndex: 0 // 0-basiert für Spell-Array
    };
    const pressed = new Set<string>();

    // Shader-Quellcode laden
    const vertexShaderSource = await loadShader('shaders/vertex-shader.glsl');
    const simFragmentShaderSource = await loadShader('shaders/sim-fragment-shader.glsl');
    const movementFragmentShaderSource = await loadShader('shaders/movement-fragment-shader.glsl');
    const displayFragmentShaderSource = await loadShader('shaders/display-fragment-shader.glsl');

    // WebGL-Hilfsfunktionen
    function createShader(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
        const shader = gl.createShader(type);
        if (!shader) return null;

        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.error('Shader-Fehler:', gl.getShaderInfoLog(shader));
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    function createProgram(gl: WebGL2RenderingContext, vertexShader: WebGLShader, fragmentShader: WebGLShader): WebGLProgram | null {
        const program = gl.createProgram();
        if (!program) return null;

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.error('Programm-Link-Fehler:', gl.getProgramInfoLog(program));
            gl.deleteProgram(program);
            return null;
        }
        return program;
    }

    // Shader-Programme erstellen
    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
    if (!vertexShader) return;

    const simFragmentShader = createShader(gl, gl.FRAGMENT_SHADER, simFragmentShaderSource);
    if (!simFragmentShader) return;
    const simProgram = createProgram(gl, vertexShader, simFragmentShader);
    if (!simProgram) return;

    // State-Uniforms nur einmal setzen (da sich diese Werte zur Laufzeit nicht ändern)
    gl.useProgram(simProgram);
    gl.uniform1fv(gl.getUniformLocation(simProgram, 'u_masses'), masses);
    gl.uniform1iv(gl.getUniformLocation(simProgram, 'u_type'), type);

    const movementFragmentShader = createShader(gl, gl.FRAGMENT_SHADER, movementFragmentShaderSource);
    if (!movementFragmentShader) return;
    const movementProgram = createProgram(gl, vertexShader, movementFragmentShader);
    if (!movementProgram) return;

    // State-Uniforms nur einmal setzen (da sich diese Werte zur Laufzeit nicht ändern)
    gl.useProgram(movementProgram);
    gl.uniform1fv(gl.getUniformLocation(movementProgram, 'u_masses'), masses);
    gl.uniform1iv(gl.getUniformLocation(movementProgram, 'u_type'), type);

    const displayFragmentShader = createShader(gl, gl.FRAGMENT_SHADER, displayFragmentShaderSource);
    if (!displayFragmentShader) return;
    const displayProgram = createProgram(gl, vertexShader, displayFragmentShader);
    if (!displayProgram) return;

    // State-Uniforms für Display-Shader nur einmal setzen (da sich diese Werte zur Laufzeit nicht ändern)
    gl.useProgram(displayProgram);
    gl.uniform1fv(gl.getUniformLocation(displayProgram, 'u_colors'), colors);

    // Wizard-Shader-Programm
    const wizardVertexSource = await loadShader('shaders/wizard-vertex-shader.glsl');
    const wizardFragmentSource = await loadShader('shaders/wizard-fragment-shader.glsl');
    const wizVertex = createShader(gl, gl.VERTEX_SHADER, wizardVertexSource);
    if (!wizVertex) return;
    const wizFragment = createShader(gl, gl.FRAGMENT_SHADER, wizardFragmentSource);
    if (!wizFragment) return;
    const wizardProgram = createProgram(gl, wizVertex, wizFragment);
    if (!wizardProgram) return;

    // Positionen für ein den ganzen Bildschirm füllendes Viereck
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    // Wizard-Quad (Einheit [-1,1] um Ursprung); wird im Vertex transformiert
    const wizardBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, wizardBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
        -1, -1, 1, -1, -1, 1, 1, 1
    ]), gl.STATIC_DRAW);

    // Texturen für Ping-Pong-Rendering
    function createTexture(gl: WebGL2RenderingContext): WebGLTexture | null {
        const texture = gl.createTexture();
        if (!texture) return null;

        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, simWidth, simHeight, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); // oder CLAMP_TO_EDGE
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
        return texture;
    }

    const textures = [createTexture(gl), createTexture(gl)];
    if (!textures[0] || !textures[1]) return;

    const framebuffers = [gl.createFramebuffer(), gl.createFramebuffer()];
    if (!framebuffers[0] || !framebuffers[1]) return;

    for (let i = 0; i < 2; i++) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffers[i]);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, textures[i], 0);
    }

    // Zelltypen-Konstanten (28 Elemente)
    const DEATH = 0;
    const FIRE = 1;
    const WATER = 2;
    const STEAM = 3;
    const SAND = 4;
    const WOOD = 5;
    const STONE = 6;
    const WIND = 7;
    const LAVA = 8;
    const OIL = 9;
    const SMOKE = 10;
    const ICE = 11;
    const DIRT = 12;
    const METAL = 13;
    const ACID = 14;
    const MUD = 15;
    const PLANT = 16;
    const CRYSTAL = 17;
    const ELECTRICITY = 18;
    const MAGMA = 19;
    const VAPOR = 20;
    const CLAY = 21;
    const GRANITE = 22;
    const POISON = 23;
    const GOLD = 24;
    const LIGHTNING = 25;
    const DIAMOND = 26;
    const PLASMA = 27;

    // Startzustand erstellen (zufällig)
    const initialData = new Uint8Array(simWidth * simWidth * 4);
    for (let i = 0; i < initialData.length; i += 4) {
        if (Math.random() < 0.001) { // Startdichte
            // Zufälliger Zelltyp: 0=death, 1-27 für alle Elemente
            const cellType = Math.floor(Math.random() * 28);

            // Zufällige Team-ID (0-15)
            const teamId = Math.floor(Math.random() * 7);

            // Diskrete 9 Richtungen (none + 8 Nachbarn)
            const dirs: Velocity[] = [
                { x: 0, y: 0 },   // none
                { x: 0, y: -1 },  // up
                { x: -1, y: 0 },  // left
                { x: 0, y: 1 },   // down
                { x: 1, y: 0 },   // right
                { x: -1, y: -1 }, // up-left
                { x: 1, y: -1 },  // up-right
                { x: -1, y: 1 },  // down-left
                { x: 1, y: 1 }    // down-right
            ];
            const choice = dirs[Math.floor(Math.random() * dirs.length)];
            const velocityX = choice.x;
            const velocityY = choice.y;


            // Neue Struktur: g-Kanal enthält Team-ID + Direction, b und a enthalten stepsLeft als 16-Bit
            const maxAge = getMaxAge(cellType);
            const encodedTeamId = teamId;
            const stepsLeft = Math.floor(maxAge);
            const direction = getDirectionFromVelocity(velocityX, velocityY);
            const combinedG = encodedTeamId + direction * 16;

            // Steps Left auf 2 Bytes aufteilen (16-Bit)
            const stepsLeftHigh = (stepsLeft >> 8) & 0xFF;  // Höhere 8 Bits
            const stepsLeftLow = stepsLeft & 0xFF;           // Niedere 8 Bits

            // Gefüllter Kreis mit Radius 2 um das aktuelle Zentrum zeichnen
            const centerIndex = (i >>> 2);
            const centerX = centerIndex % simWidth;
            const centerY = Math.floor(centerIndex / simHeight);
            const radius = 10;
            const r2 = radius * radius;
            for (let dy = -radius; dy <= radius; dy++) {
                const y = centerY + dy;
                if (y < 0 || y >= simHeight) continue;
                for (let dx = -radius; dx <= radius; dx++) {
                    if (dx * dx + dy * dy > r2) continue;
                    const x = centerX + dx;
                    if (x < 0 || x >= simWidth) continue;
                    const j = ((y * simWidth + x) << 2);
                    initialData[j] = cellType;            // R: Typ
                    initialData[j + 1] = combinedG;       // G: Team-ID + Direction
                    initialData[j + 2] = stepsLeftHigh;   // B: Steps Left höhere 8 Bits
                    initialData[j + 3] = stepsLeftLow;    // A: Steps Left niedere 8 Bits
                }
            }
        }
    }
    gl.bindTexture(gl.TEXTURE_2D, textures[0]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, simWidth, simHeight, 0, gl.RGBA, gl.UNSIGNED_BYTE, initialData);

    let currentTextureIndex = 0;
    let lastUpdateTime = 0;

    // Funktion zur Überprüfung gefährlicher Kollisionen
    function checkDangerousCollisions(wizard: Wizard, texture: WebGLTexture, gl: WebGL2RenderingContext, simWidth: number, simHeight: number): void {
        // Gefährliche Zelltypen definieren (Feuer, Plasma, Lava)
        const dangerousTypes = [FIRE, PLASMA, LAVA];

        // Framebuffer erstellen, um die Textur zu lesen
        const framebuffer = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

        // Pixel-Daten direkt in ein Array lesen
        const pixelData = new Uint8Array(simWidth * simHeight * 4);
        gl.readPixels(0, 0, simWidth, simHeight, gl.RGBA, gl.UNSIGNED_BYTE, pixelData);

        // Framebuffer löschen
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.deleteFramebuffer(framebuffer);

        // Wizard-Position in Pixel-Koordinaten
        const wizardX = Math.floor(wizard.x);
        const wizardY = Math.floor(wizard.y);
        const wizardRadius = 2;

        // Prüfe alle Pixel im Wizard-Bereich
        for (let dy = -wizardRadius; dy <= wizardRadius; dy++) {
            for (let dx = -wizardRadius; dx <= wizardRadius; dx++) {
                const x = wizardX + dx;
                const y = wizardY + dy;

                // Grenzen prüfen
                if (x < 0 || x >= simWidth || y < 0 || y >= simHeight) continue;

                // Abstand zum Wizard-Zentrum prüfen
                if (dx * dx + dy * dy > wizardRadius * wizardRadius) continue;

                // Pixel-Index im Array berechnen
                const pixelIndex = ((simHeight - 1 - y) * simWidth + x) * 4; // Y ist in WebGL invertiert
                const cellType = pixelData[pixelIndex];     // R-Kanal enthält den Zelltyp
                // g-Kanal enthält nur Team-ID
                const teamId = pixelData[pixelIndex + 1];

                // Prüfe ob es eine gefährliche Zelle ist
                if (dangerousTypes.includes(cellType)) {
                    // Prüfe ob der Wizard von diesem Team ist (gleiche Team-ID = immun)
                    const currentSpell = spellManager.getSpellByIndex(wizard.spellIndex);
                    if (currentSpell) {
                        const wizardTeamId = currentSpell.getParameters().teamId || 0;
                        if (teamId !== wizardTeamId) {
                            console.log(`🚨 WARNUNG: Wizard wurde von einer gefährlichen Zelle getroffen! Typ: ${getCellTypeName(cellType)}, Team: ${teamId}, Wizard-Team: ${wizardTeamId}`);
                        }
                    }
                }
            }
        }
    }

    // Hilfsfunktion um Zelltyp-Namen zu bekommen
    function getCellTypeName(cellType: number): string {
        const typeNames = [
            'DEATH', 'FIRE', 'WATER', 'STEAM', 'SAND', 'WOOD', 'STONE', 'WIND',
            'LAVA', 'OIL', 'SMOKE', 'ICE', 'DIRT', 'METAL', 'ACID', 'MUD',
            'PLANT', 'CRYSTAL', 'ELECTRICITY', 'MAGMA', 'VAPOR', 'CLAY', 'GRANITE',
            'POISON', 'GOLD', 'LIGHTNING', 'DIAMOND', 'PLASMA'
        ];
        return typeNames[cellType] || 'UNKNOWN';
    }

    function render(time: number): void {
        time *= 0.001; // in Sekunden

        // Kamera-Follow: wenn WASD gedrückt wird, smooth auf Wizard folgen (mit Look-Ahead)
        const isMoving = pressed.has('KeyW') || pressed.has('KeyA') || pressed.has('KeyS') || pressed.has('KeyD');
        if (isMoving) {
            const lookAheadCells = 4; // Blick voraus in Sim-Pixeln
            const targetUVx = (wizard.x + wizard.dir.x * lookAheadCells) / simWidth;
            const targetUVy = (wizard.y - wizard.dir.y * lookAheadCells) / simHeight;
            targetPanX = targetUVx - 0.5;
            targetPanY = targetUVy - 0.5;
            // Horizontal begrenzen wie bei Maus (verhindert Leerränder)
            const mapBoundaryX = (1.0 - 1.0 / targetZoom) * 0.5;
            targetPanX = Math.max(-mapBoundaryX, Math.min(mapBoundaryX, targetPanX));
            // Vertikal belassen (unbegrenzt), wie bestehende Logik
        }

        // Smooth interpolation für Zoom und Pan
        const lerpFactor = 0.1; // Höhere Werte = schnellere Interpolation
        zoom += (targetZoom - zoom) * lerpFactor;
        panX += (targetPanX - panX) * lerpFactor;
        panY += (targetPanY - panY) * lerpFactor;

        // Wizard Eingabe verarbeiten (WASD & Arrows & 1-8)
        const speed = 0.2; // Zellen pro Tick
        let moveX = 0; let moveY = 0;
        if (pressed.has('KeyW')) moveY += 1;
        if (pressed.has('KeyS')) moveY -= 1;
        if (pressed.has('KeyA')) moveX -= 1;
        if (pressed.has('KeyD')) moveX += 1;
        if (moveX !== 0 || moveY !== 0) {
            wizard.x = Math.max(0, Math.min(simWidth - 1, wizard.x + Math.sign(moveX) * speed));
            wizard.y = Math.max(0, Math.min(simHeight - 1, wizard.y + Math.sign(moveY) * speed));
            wizard.dir = { x: Math.sign(moveX), y: Math.sign(moveY) };
        }
        // Pfeile setzen Richtung ohne Bewegung
        if (pressed.has('ArrowUp')) wizard.dir = { x: 0, y: -1 };
        if (pressed.has('ArrowDown')) wizard.dir = { x: 0, y: +1 };
        if (pressed.has('ArrowLeft')) wizard.dir = { x: -1, y: 0 };
        if (pressed.has('ArrowRight')) wizard.dir = { x: 1, y: 0 };
        // Simulationsschritt (nur wenn Intervall abgelaufen)
        if (Date.now() - lastUpdateTime > simulationInterval) {
            lastUpdateTime = Date.now();

            // 1. Bewegung berechnen
            gl.useProgram(movementProgram);
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffers[1 - currentTextureIndex]);
            gl.viewport(0, 0, simWidth, simHeight);

            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, textures[currentTextureIndex]);
            gl.uniform1i(gl.getUniformLocation(movementProgram, "u_texture"), 0);
            gl.uniform2f(gl.getUniformLocation(movementProgram, "u_resolution"), simWidth, simHeight);
            // State-Uniforms werden nicht mehr bei jedem Frame gesetzt - nur einmal beim Erstellen

            const posLocation = gl.getAttribLocation(movementProgram, "a_position");
            gl.enableVertexAttribArray(posLocation);
            gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
            gl.vertexAttribPointer(posLocation, 2, gl.FLOAT, false, 0, 0);

            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

            // Texturen tauschen (Movement-Ergebnis wird zur Eingabe für Regeln)
            currentTextureIndex = 1 - currentTextureIndex;

            // 2. Zellinteraktionen (Regeln) berechnen
            gl.useProgram(simProgram);
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffers[1 - currentTextureIndex]);
            gl.viewport(0, 0, simWidth, simHeight);

            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, textures[currentTextureIndex]);
            gl.uniform1i(gl.getUniformLocation(simProgram, "u_texture"), 0);
            gl.uniform2f(gl.getUniformLocation(simProgram, "u_resolution"), simWidth, simHeight);
            // State-Uniforms werden nicht mehr bei jedem Frame gesetzt - nur einmal beim Erstellen

            const posLocation2 = gl.getAttribLocation(simProgram, "a_position");
            gl.enableVertexAttribArray(posLocation2);
            gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
            gl.vertexAttribPointer(posLocation2, 2, gl.FLOAT, false, 0, 0);

            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

            // Texturen tauschen (Regel-Ergebnis wird angezeigt)
            currentTextureIndex = 1 - currentTextureIndex;
        }

        // Ergebnis auf den Canvas zeichnen
        gl.useProgram(displayProgram);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); // Auf Canvas zeichnen
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);

        gl.bindTexture(gl.TEXTURE_2D, textures[currentTextureIndex]);
        gl.uniform1i(gl.getUniformLocation(displayProgram, "u_texture"), 0);
        gl.uniform2f(gl.getUniformLocation(displayProgram, "u_resolution"), gl.canvas.width, gl.canvas.height);
        gl.uniform1f(gl.getUniformLocation(displayProgram, "u_zoom"), zoom);
        gl.uniform2f(gl.getUniformLocation(displayProgram, "u_pan"), panX, panY);
        gl.uniform2f(gl.getUniformLocation(displayProgram, "u_simResolution"), simWidth, simHeight);
        gl.uniform2f(gl.getUniformLocation(displayProgram, "u_wizardPos"), wizard.x, wizard.y);
        gl.uniform1f(gl.getUniformLocation(displayProgram, "u_wizardRadius"), 2.0);
        gl.uniform1f(gl.getUniformLocation(displayProgram, "u_time"), time * 1000.0); // Zeit in Millisekunden

        const posLocation = gl.getAttribLocation(displayProgram, "a_position");
        gl.enableVertexAttribArray(posLocation);
        gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
        gl.vertexAttribPointer(posLocation, 2, gl.FLOAT, false, 0, 0);

        // Wizard-Uniforms setzen (Overlay-Kreis)
        gl.uniform2f(gl.getUniformLocation(displayProgram, "u_wizardPos"), wizard.x, wizard.y);
        gl.uniform1f(gl.getUniformLocation(displayProgram, "u_wizardRadius"), 2.0);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        // 3. Wizard als separater Pass rendern
        gl.useProgram(wizardProgram);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.bindBuffer(gl.ARRAY_BUFFER, wizardBuffer);
        const wizPosLoc = gl.getAttribLocation(wizardProgram, 'a_position');
        gl.enableVertexAttribArray(wizPosLoc);
        gl.vertexAttribPointer(wizPosLoc, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(gl.getUniformLocation(wizardProgram, 'u_wizSimPos'), wizard.x, wizard.y);
        gl.uniform1f(gl.getUniformLocation(wizardProgram, 'u_wizRadius'), 2.0);
        gl.uniform2f(gl.getUniformLocation(wizardProgram, 'u_simResolution'), simWidth, simHeight);
        gl.uniform1f(gl.getUniformLocation(wizardProgram, 'u_zoom'), zoom);
        gl.uniform2f(gl.getUniformLocation(wizardProgram, 'u_pan'), panX, panY);
        gl.uniform2f(gl.getUniformLocation(wizardProgram, 'u_resolution'), gl.canvas.width, gl.canvas.height);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        // Kollisionserkennung für gefährliche Zellen
        checkDangerousCollisions(wizard, textures[currentTextureIndex], gl, simWidth, simHeight);

        // Zauber sprühen mit dem neuen Spell-System
        const shootDirX = (pressed.has('ArrowLeft') ? -1 : 0) + (pressed.has('ArrowRight') ? 1 : 0);
        const shootDirY = (pressed.has('ArrowUp') ? 1 : 0) + (pressed.has('ArrowDown') ? -1 : 0);

        if (shootDirX !== 0 || shootDirY !== 0) {
            const currentSpell = spellManager.getSpellByIndex(wizard.spellIndex);
            if (currentSpell) {
                const cells = currentSpell.cast(wizard.x, wizard.y, shootDirX || wizard.dir.x, shootDirY || wizard.dir.y);

                // Erstellte Zellen in die Textur einfügen
                if (cells.length > 0) {
                    gl.bindTexture(gl.TEXTURE_2D, textures[currentTextureIndex]);



                    cells.forEach(cell => {
                        // Geschwindigkeit packen: -1->0, 0->128, +1->255
                        const packedVelX = cell.velocityX < 0 ? 0 : (cell.velocityX > 0 ? 255 : 128);
                        const packedVelY = cell.velocityY < 0 ? 0 : (cell.velocityY > 0 ? 255 : 128);

                        // Neue Struktur: g-Kanal enthält Team-ID + Direction (0-8)
                        const encodedTeamId = cell.teamId;
                        const maxAge = getMaxAge(cell.type);
                        const stepsLeft = Math.floor(maxAge);
                        const direction = getDirectionFromVelocity(cell.velocityX, cell.velocityY);
                        const combinedG = encodedTeamId + direction * 16;

                        // Steps Left auf 2 Bytes aufteilen (16-Bit)
                        const stepsLeftHigh = (stepsLeft >> 8) & 0xFF;  // Höhere 8 Bits
                        const stepsLeftLow = stepsLeft & 0xFF;           // Niedere 8 Bits

                        const pixel = new Uint8Array([cell.type, combinedG, stepsLeftHigh, stepsLeftLow]);
                        gl.texSubImage2D(gl.TEXTURE_2D, 0, cell.x, cell.y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
                    });
                }
            }
        }

        requestAnimationFrame(render);
    }

    // Canvas-Größe anpassen und Animation starten
    function onResize(): void {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
    }
    window.addEventListener('resize', onResize);
    onResize();

    // Maus-Event-Handler für Zoom und Pan
    canvas.addEventListener('wheel', (e: WheelEvent) => {
        e.preventDefault();
        const zoomFactor = 1.1;
        if (e.deltaY < 0) {
            targetZoom *= zoomFactor; // Hereinzoomen
        } else {
            targetZoom /= zoomFactor; // Herauszoomen
        }
        // Zoom begrenzen
        targetZoom = Math.max(0.1, Math.min(targetZoom, 20.0));
    });

    canvas.addEventListener('mousedown', (e: MouseEvent) => {
        if (e.button === 0) { // Linke Maustaste
            isDragging = true;
            lastMouseX = e.clientX;
            lastMouseY = e.clientY;
            canvas.style.cursor = 'grabbing';
        }
    });

    canvas.addEventListener('mousemove', (e: MouseEvent) => {
        if (isDragging) {
            const deltaX = e.clientX - lastMouseX;
            const deltaY = e.clientY - lastMouseY;

            // Pan-Geschwindigkeit basierend auf Zoom
            const panSpeed = 0.002 / targetZoom;
            targetPanX -= deltaX * panSpeed;
            targetPanY += deltaY * panSpeed; // Y ist invertiert in WebGL

            // Map-Grenzen berechnen basierend auf Zoom (nur horizontal)
            const mapBoundaryX = (1.0 - 1.0 / targetZoom) * 0.5;

            // Pan nur horizontal begrenzen, vertikal unbegrenzt
            targetPanX = Math.max(-mapBoundaryX, Math.min(mapBoundaryX, targetPanX));
            // targetPanY bleibt unbegrenzt

            lastMouseX = e.clientX;
            lastMouseY = e.clientY;
        }
    });

    canvas.addEventListener('mouseup', (e: MouseEvent) => {
        if (e.button === 0) {
            isDragging = false;
            canvas.style.cursor = 'grab';
        }
    });

    canvas.addEventListener('mouseleave', () => {
        isDragging = false;
        canvas.style.cursor = 'grab';
    });

    // Initial cursor style
    canvas.style.cursor = 'grab';

    // Tastatur-Events (innerhalb von init, damit `pressed`/`wizard` im Scope sind)
    window.addEventListener('keydown', (e: KeyboardEvent) => {
        pressed.add(e.code);

        // Spell-Auswahl mit Zahlen 1-9
        if (e.code.startsWith('Digit')) {
            const n = parseInt(e.code.slice(5), 10);
            if (!isNaN(n) && n >= 1 && n <= 9) {
                wizard.spellIndex = n - 1; // 0-basiert
                const currentSpell = spellManager.getSpellByIndex(wizard.spellIndex);
                if (currentSpell) {
                    console.log(`Spell gewechselt zu: ${currentSpell.getName()}`);
                }
            }
        }

        // Schnellzugriff auf bestimmte Spells
        if (e.code === 'KeyQ') {
            wizard.spellIndex = 0; // Erster Spell
            const currentSpell = spellManager.getSpellByIndex(wizard.spellIndex);
            if (currentSpell) {
                console.log(`Spell gewechselt zu: ${currentSpell.getName()}`);
            }
        }
        if (e.code === 'KeyE') {
            wizard.spellIndex = 1; // Zweiter Spell
            const currentSpell = spellManager.getSpellByIndex(wizard.spellIndex);
            if (currentSpell) {
                console.log(`Spell gewechselt zu: ${currentSpell.getName()}`);
            }
        }
        if (e.code === 'KeyR') {
            wizard.spellIndex = 2; // Dritter Spell
            const currentSpell = spellManager.getSpellByIndex(wizard.spellIndex);
            if (currentSpell) {
                console.log(`Spell gewechselt zu: ${currentSpell.getName()}`);
            }
        }

        // Debug: Alle verfügbaren Spells anzeigen
        if (e.code === 'KeyI') {
            console.log('Verfügbare Spells:');
            spellManager.getAllSpells().forEach((spell, index) => {
                console.log(`${index}: ${spell.getName()} (${spell.getParameters().cellType})`);
            });
        }
    });
    window.addEventListener('keyup', (e: KeyboardEvent) => {
        pressed.delete(e.code);
    });

    requestAnimationFrame(render);
}

// Anwendung starten, wenn die Seite geladen ist
document.addEventListener('DOMContentLoaded', init);
