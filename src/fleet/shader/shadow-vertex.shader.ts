export const shadowVertexShader = `
varying vec2 vSpot;

void main() {
    vSpot = uv * 2.0 - 1.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;
