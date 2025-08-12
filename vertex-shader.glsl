#version 300 es

in vec2 a_position;

uniform vec2 u_wizardPos;     // in Sim-Koordinaten
uniform float u_wizardRadius; // in Sim-Pixeln
uniform vec2 u_resolution;    // Canvas-Auflösung in Pixeln
uniform float u_zoom;
uniform vec2 u_pan;
uniform vec2 u_simResolution; // Sim-Auflösung in Pixeln

// Wir zeichnen ein Fullscreen-Quad unverändert; der Wizard-Kreis wird NICHT hier gezeichnet,
// da WebGL2 Core keine Geometry/Instancing im vorhandenen Setup zeigt. Damit wir den Wizard
// tatsächlich über den Vertex-Shader bewegen, brauchen wir einen separaten Draw-Call mit
// einem Kreis-Mesh oder einem kleinen Quad-Sprite. Diese Uniforms sind vorbereitet, aber
// der aktuelle Fullscreen-Vertex-Shader lässt den Fragment-Shader das Bild berechnen.
void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
}
