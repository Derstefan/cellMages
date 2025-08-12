#version 300 es

in vec2 a_position; // Quad-Koordinaten im Bereich [-1, 1]

uniform vec2 u_wizSimPos;       // Wizard-Position in Sim-Pixeln
uniform float u_wizRadius;      // Wizard-Radius in Sim-Pixeln
uniform vec2 u_simResolution;   // Sim-Auflösung (Pixel)
uniform float u_zoom;           // Zoom wie im Display-Shader
uniform vec2 u_pan;             // Pan wie im Display-Shader
uniform vec2 u_resolution;      // Canvas-Auflösung (Pixel) für Aspect-Ratio

out vec2 v_local;               // lokale Quad-Koordinate für Kreis-Maskierung

void main() {
    // Mapping wie im Display-Shader (invertiert):
    // uv_target = wizUV - pan
    // aspectCorrected = 0.5 + (uv_target - 0.5) * zoom
    // screenPos = inverseAspect(aspectCorrected)
    vec2 wizUV = u_wizSimPos / u_simResolution;
    vec2 uvTarget = wizUV - u_pan;
    vec2 aspectCorrected = vec2(0.5) + (uvTarget - vec2(0.5)) * u_zoom;

    float aspect = u_resolution.x / u_resolution.y;
    vec2 screenPos;
    if (aspect > 1.0) {
        screenPos.x = 0.5 + (aspectCorrected.x - 0.5) / aspect;
        screenPos.y = aspectCorrected.y;
    } else {
        screenPos.x = aspectCorrected.x;
        screenPos.y = 0.5 + (aspectCorrected.y - 0.5) * aspect;
    }

    // Zentrum in NDC
    vec2 centerNDC = screenPos * 2.0 - 1.0;

    // Achsenskalierung in NDC, sodass der Kreis nicht zur Ellipse wird
    // Delta in uv pro 1 Sim-Pixel
    vec2 pixUV = vec2(1.0 / u_simResolution.x, 1.0 / u_simResolution.y);
    // Ableitungen d(screen)/d(uv)
    float dx_du = (aspect > 1.0) ? (u_zoom / aspect) : u_zoom;
    float dy_dv = (aspect > 1.0) ? u_zoom : (u_zoom * aspect);
    // NDC-Skalierung (x2 von screenPos)
    float scaleX = 2.0 * dx_du * pixUV.x * u_wizRadius;
    float scaleY = 2.0 * dy_dv * pixUV.y * u_wizRadius;

    vec2 posNDC = centerNDC + a_position * vec2(scaleX, scaleY);

    v_local = a_position; // Kreis in lokaler Koordinate
    gl_Position = vec4(posNDC, 0.0, 1.0);
}


