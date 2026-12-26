export const shadowFragmentShader = `
uniform float uStrength;
varying vec2 vSpot;

void main() {
    float fade = max(1.0 - length(vSpot), 0.0);
    gl_FragColor = vec4(0.02, 0.03, 0.05, fade * fade * 0.5 * uStrength);
}
`;
