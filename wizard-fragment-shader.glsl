#version 300 es

precision highp float;

in vec2 v_local;     // aus Vertex: [-1,1] Quad-Koordinate
out vec4 fragColor;

void main() {
    // Kreis-Maskierung in lokaler Quad-Koordinate
    float d = length(v_local);
    if (d > 0.2) {
        discard;
    }
    // Einfaches Grün
    fragColor = vec4(0.2, 0.9, 0.2, 1.0);
}


