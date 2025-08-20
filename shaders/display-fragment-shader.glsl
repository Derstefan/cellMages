#version 300 es

precision highp float;

uniform sampler2D u_texture;
uniform vec2 u_resolution;
uniform float u_zoom;
uniform vec2 u_pan;
uniform vec2 u_simResolution;
uniform float u_time;
uniform float u_colors[84]; // 28 Zelltypen * 3 RGB-Komponenten
// Wizard-Overlay wird in separatem Shader gezeichnet

out vec4 fragColor;

// Hilfsfunktion zum Abrufen der Farbe eines Zelltyps
vec3 getCellColor(float cellType) {
    int index = int(cellType) * 3;
    return vec3(u_colors[index], u_colors[index + 1], u_colors[index + 2]);
}

float blink(float teamId) {
    float blinkPeriod = 1320.0;
    // teamId ist jetzt 0-15 statt 0-255
    return teamId > 0.0 ? 0.3 + 0.7 * (sin(u_time * 6.28318 / blinkPeriod) * 0.5 + 0.5) : 1.0;
}

void main() {
    // Screen-Koordinaten normalisieren

    vec2 screenPos = gl_FragCoord.xy / u_resolution;
    vec2 simPos = screenPos * u_simResolution;


    // Aspect Ratio korrigieren (quadratische Zellen)
    float aspectRatio = u_resolution.x / u_resolution.y;
    vec2 aspectCorrected = screenPos;
    if (aspectRatio > 1.0) {
        aspectCorrected.x = (screenPos.x - 0.5) * aspectRatio + 0.5;
    } else {
        aspectCorrected.y = (screenPos.y - 0.5) / aspectRatio + 0.5;
    }
    
    // Zoom und Pan anwenden
    vec2 zoomedPos = (aspectCorrected - 0.5) / u_zoom + 0.5;
    vec2 uv = zoomedPos + u_pan;
    
    // Prüfen ob wir horizontal außerhalb der Map sind
    if (uv.x < 0.0 || uv.x > 1.0) {
        fragColor = vec4(0.0, 0.0, 0.0, 1.0); // Schwarz außerhalb der Map (horizontal)
        return;
    }
    
    // Vertikal außerhalb der Map: schwarz
    if (uv.y < 0.0 || uv.y > 1.0) {
        fragColor = vec4(0.0, 0.0, 0.0, 1.0); // Schwarz außerhalb der Map (vertikal)
        return;
    }
    
    // Anti-Aliasing für kleine Zoom-Stufen (verhindert Krieseln)
    vec4 cellData;
    if (u_zoom < 0.5) {
        // Mehrere Samples nehmen und mitteln bei kleinem Zoom
        vec2 texelSize = 1.0 / u_simResolution;
        vec4 sample1 = texture(u_texture, uv);
        vec4 sample2 = texture(u_texture, uv + vec2(texelSize.x, 0.0));
        vec4 sample3 = texture(u_texture, uv + vec2(0.0, texelSize.y));
        vec4 sample4 = texture(u_texture, uv + texelSize);
        cellData = (sample1 + sample2 + sample3 + sample4) * 0.25;
    } else {
        cellData = texture(u_texture, uv);
    }

    float cellType = floor(cellData.r * 255.0 + 0.5);
    // Neue Struktur: g-Kanal enthält Team-ID + direction, b/a-Kanäle enthalten ticksLeft
    float combinedG = floor(cellData.g * 255.0 + 0.5);
    float teamId = floor(combinedG * 0.0625); // Bits 0-3: Team-ID (0-15)
    float direction = floor(combinedG * 0.0625); // Bits 4-7: Direction (0-8)
    
    // ticksLeft aus b und a Kanälen (16-Bit: 0-65535)
    float ticksLeftHigh = floor(cellData.b * 255.0);
    float ticksLeftLow = floor(cellData.a * 255.0);
    float ticksLeft = ticksLeftHigh * 256.0 + ticksLeftLow;
    
    // Fade-Effekt basierend auf ticksLeft: 0-400 = ausfadend, 400+ = voll sichtbar
    float fadeFactor = 1.0;
    if (ticksLeft <= 400.0) {
       fadeFactor = float(ticksLeft) / 400.0; // Linear von 0 bis 1 im Bereich 0-400
    }

    // Alle Zelltypen mit entsprechenden Farben aus dem Array
    if (cellType == 0.0) {
        // 0 = death (schwarz)
        fragColor = vec4(0.0, 0.0, 0.0, 1.0);
        return;
    } else if (cellType == 1.0) {
        // 1 = fire - GEFÄHRLICH, blinkt!
        vec3 fireColor = getCellColor(cellType);
        float baseBrightness = 0.6 + 0.4; // Fester Wert statt age
        // Sinus-Blinken mit 1 Sekunde Periode (2π/1000ms)
        float blinkFactor = blink(teamId);
        float brightness = baseBrightness * blinkFactor * fadeFactor;
        fragColor = vec4(fireColor * brightness, 1.0);
        return;
    } else if (cellType == 2.0) {
        // 2 = water
        vec3 waterColor = getCellColor(cellType);
        float brightness = 0.5 + 0.5; // Fester Wert statt age
        fragColor = vec4(waterColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 3.0) {
        // 3 = steam
        vec3 steamColor = getCellColor(cellType);
        float brightness = 0.4 + 0.6; // Fester Wert statt age
        fragColor = vec4(steamColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 4.0) {
        // 4 = sand
        vec3 sandColor = getCellColor(cellType);
        float brightness = 0.5 + 0.5; // Fester Wert statt age
        fragColor = vec4(sandColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 5.0) {
        // 5 = wood
        vec3 woodColor = getCellColor(cellType);
        float brightness = 0.4 + 0.6; // Fester Wert statt age
        fragColor = vec4(woodColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 6.0) {
        // 6 = stone
        vec3 stoneColor = getCellColor(cellType);
        float brightness = 0.3 + 0.7; // Fester Wert statt age
        fragColor = vec4(stoneColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 7.0) {
        // 7 = wind
        vec3 windColor = getCellColor(cellType);
        float brightness = 0.6 + 0.4; // Fester Wert statt age
        fragColor = vec4(windColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 8.0) {
        // 8 = lava - GEFÄHRLICH, blinkt!
        vec3 lavaColor = getCellColor(cellType);
        float baseBrightness = 0.7 + 0.3; // Fester Wert statt age
        // Sinus-Blinken mit 1 Sekunde Periode (2π/1000ms)
         float blinkFactor = blink(teamId);
        float brightness = baseBrightness * blinkFactor * fadeFactor;
        fragColor = vec4(lavaColor * brightness, 1.0);
        return;
    } else if (cellType == 9.0) {
        // 9 = oil
        vec3 oilColor = getCellColor(cellType);
        float brightness = 0.4 + 0.6; // Fester Wert statt age
        fragColor = vec4(oilColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 10.0) {
        // 10 = smoke
        vec3 smokeColor = getCellColor(cellType);
        float brightness = 0.3 + 0.7; // Fester Wert statt age
        fragColor = vec4(smokeColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 11.0) {
        // 11 = ice
        vec3 iceColor = getCellColor(cellType);
        float brightness = 0.6 + 0.4; // Fester Wert statt age
        fragColor = vec4(iceColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 12.0) {
        // 12 = dirt
        vec3 dirtColor = getCellColor(cellType);
        float brightness = 0.4 + 0.6; // Fester Wert statt age
        fragColor = vec4(dirtColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 13.0) {
        // 13 = metal
        vec3 metalColor = getCellColor(cellType);
        float brightness = 0.5 + 0.5; // Fester Wert statt age
        fragColor = vec4(metalColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 14.0) {
        // 14 = acid
        vec3 acidColor = getCellColor(cellType);
        float brightness = 0.6 + 0.4; // Fester Wert statt age
        fragColor = vec4(acidColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 15.0) {
        // 15 = mud
        vec3 mudColor = getCellColor(cellType);
        float brightness = 0.3 + 0.7; // Fester Wert statt age
        fragColor = vec4(mudColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 16.0) {
        // 16 = plant
        vec3 plantColor = getCellColor(cellType);
        float brightness = 0.5 + 0.5; // Fester Wert statt age
        fragColor = vec4(plantColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 17.0) {
        // 17 = crystal
        vec3 crystalColor = getCellColor(cellType);
        float brightness = 0.6 + 0.4; // Fester Wert statt age
        fragColor = vec4(crystalColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 18.0) {
        // 18 = electricity
        vec3 electricityColor = getCellColor(cellType);
        float brightness = 0.7 + 0.3; // Fester Wert statt age
        fragColor = vec4(electricityColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 19.0) {
        // 19 = magma
        vec3 magmaColor = getCellColor(cellType);
        float brightness = 0.6 + 0.4; // Fester Wert statt age
        fragColor = vec4(magmaColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 20.0) {
        // 20 = vapor
        vec3 vaporColor = getCellColor(cellType);
        float brightness = 0.5 + 0.5; // Fester Wert statt age
        fragColor = vec4(vaporColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 21.0) {
        // 21 = clay
        vec3 clayColor = getCellColor(cellType);
        float brightness = 0.4 + 0.6; // Fester Wert statt age
        fragColor = vec4(clayColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 22.0) {
        // 22 = granite
        vec3 graniteColor = getCellColor(cellType);
        float brightness = 0.3 + 0.7; // Fester Wert statt age
        fragColor = vec4(graniteColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 23.0) {
        // 23 = poison
        vec3 poisonColor = getCellColor(cellType);
        float brightness = 0.4 + 0.4; // Fester Wert statt age
        fragColor = vec4(poisonColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 24.0) {
        // 24 = gold
        vec3 goldColor = getCellColor(cellType);
        float brightness = 0.6 + 0.4; // Fester Wert statt age
        fragColor = vec4(goldColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 25.0) {
        // 25 = lightning
        vec3 lightningColor = getCellColor(cellType);
        float brightness = 0.8 + 0.2; // Fester Wert statt age
        fragColor = vec4(lightningColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 26.0) {
        // 26 = diamond
        vec3 diamondColor = getCellColor(cellType);
        float brightness = 0.7 + 0.3; // Fester Wert statt age
        fragColor = vec4(diamondColor * brightness * fadeFactor, 1.0);
        return;
    } else if (cellType == 27.0) {
        // 27 = plasma - GEFÄHRLICH, blinkt!
        vec3 plasmaColor = getCellColor(cellType);
        float baseBrightness = 0.6 + 0.4; // Fester Wert statt age
        // Sinus-Blinken mit 1 Sekunde Periode (2π/1000ms)
         float blinkFactor = blink(teamId);
        float brightness = baseBrightness * blinkFactor * fadeFactor;
        fragColor = vec4(plasmaColor * brightness, 1.0);
        return;
    }

    // Fallback: schwarz
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
}
