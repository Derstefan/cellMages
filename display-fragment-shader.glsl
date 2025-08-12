#version 300 es

precision highp float;

uniform sampler2D u_texture;
uniform vec2 u_resolution;
uniform float u_zoom;
uniform vec2 u_pan;
uniform vec2 u_simResolution;
// Wizard-Overlay wird in separatem Shader gezeichnet

out vec4 fragColor;

void main() {
    // Screen-Koordinaten normalisieren
    vec2 screenPos = gl_FragCoord.xy / u_resolution;
    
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
    float teamId = floor(cellData.g * 255.0 + 0.5);
    float directionIndex = floor(cellData.b * 255.0 + 0.5);
    float age = floor(cellData.a * 255.0 + 0.5);

    // Alle Zelltypen mit entsprechenden Farben
    if (cellType == 0.0) {
        // 0 = death (schwarz) oder Wizard-Marker im Team-Kanal färbt grün
        if (teamId > 250.0) {
            fragColor = vec4(0.2, 0.9, 0.2, 1.0);
        } else {
            fragColor = vec4(0.0, 0.0, 0.0, 1.0);
        }
        return;
    } else if (cellType == 1.0) {
        // 1 = fire (orange)
        vec3 fireColor = vec3(1.0, 0.5, 0.0); // Orange
        float brightness = 0.6 + (age / 255.0) * 0.4;
        fragColor = vec4(fireColor * brightness, 1.0);
        return;
    } else if (cellType == 2.0) {
        // 2 = water (blau)
        vec3 waterColor = vec3(0.0, 0.5, 1.0); // Blau
        float brightness = 0.5 + (age / 255.0) * 0.5;
        fragColor = vec4(waterColor * brightness, 1.0);
        return;
    } else if (cellType == 3.0) {
        // 3 = steam (grau)
        vec3 steamColor = vec3(0.7, 0.7, 0.7); // Grau
        float brightness = 0.4 + (age / 255.0) * 0.6;
        fragColor = vec4(steamColor * brightness, 1.0);
        return;
    } else if (cellType == 4.0) {
        // 4 = sand (gelb/beige)
        vec3 sandColor = vec3(0.9, 0.8, 0.6); // Gelb/Beige
        float brightness = 0.5 + (age / 255.0) * 0.5;
        fragColor = vec4(sandColor * brightness, 1.0);
        return;
    } else if (cellType == 5.0) {
        // 5 = wood (braun)
        vec3 woodColor = vec3(0.6, 0.4, 0.2); // Braun
        float brightness = 0.4 + (age / 255.0) * 0.6;
        fragColor = vec4(woodColor * brightness, 1.0);
        return;
    } else if (cellType == 6.0) {
        // 6 = stone (dunkelgrau)
        vec3 stoneColor = vec3(0.4, 0.4, 0.4); // Dunkelgrau
        float brightness = 0.3 + (age / 255.0) * 0.7;
        fragColor = vec4(stoneColor * brightness, 1.0);
        return;
    } else if (cellType == 7.0) {
        // 7 = wind (hellblau/weiß)
        vec3 windColor = vec3(0.8, 0.9, 1.0); // Hellblau/Weiß
        float brightness = 0.6 + (age / 255.0) * 0.4;
        fragColor = vec4(windColor * brightness, 1.0);
        return;
    } else if (cellType == 8.0) {
        // 8 = wizard (grün)
        vec3 wizColor = vec3(0.2, 0.9, 0.2);
        fragColor = vec4(wizColor, 1.0);
        return;
    }

    // Fallback: schwarz
    fragColor = vec4(0.0, 0.0, 0.0, 1.0);
}
