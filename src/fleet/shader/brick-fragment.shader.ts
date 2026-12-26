export const brickFragmentShader = `
in vec3 vWorld;
in vec3 vLocal;
in vec3 vFace;
flat in vec4 vTurn;
in vec3 vColor;
in vec2 vShade;
out vec4 outColor;

uniform vec3 uGloss;
uniform vec3 uSky;
uniform vec3 uGround;
uniform vec3 uKey;

vec3 turn(vec4 q, vec3 v) {
    return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
}

float softbox(vec3 r, vec3 dir, vec2 size, float soft) {
    vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), dir));
    vec3 top = cross(dir, side);
    float facing = dot(r, dir);
    vec2 plane = vec2(dot(r, side), dot(r, top)) / max(facing, 0.001);
    vec2 edge = 1.0 - smoothstep(size - soft, size + soft, abs(plane));
    return edge.x * edge.y * step(0.0, facing);
}

void main() {
    vec3 rim = smoothstep(vec3(0.32), vec3(0.5), abs(vLocal)) * sign(vLocal) * (1.0 - abs(vFace));
    vec3 n = turn(normalize(vTurn), normalize(vFace + 0.6 * rim));
    vec3 v = normalize(vWorld - cameraPosition);
    vec3 r = reflect(v, n);
    vec3 key = normalize(vec3(-0.5, 0.75, 0.62));
    float ao = vShade.x;
    float lit = vShade.y;
    float diffuse = max(dot(n, key), 0.0) * lit;
    vec3 ambient = mix(uGround, uSky, 0.5 + 0.5 * n.y) * ao;
    vec3 bounce = vColor * (1.0 - ao) * 0.22;
    vec3 color = vColor * (ambient + uKey * diffuse + bounce);
    float edge = clamp(1.0 - dot(-v, n), 0.0, 1.0);
    float fresnel = 0.045 + 0.7 * pow(edge, 5.0);
    float shine = softbox(r, normalize(vec3(-0.55, 0.72, 0.6)), vec2(0.6, 0.36), 0.16) * 2.6 * mix(0.35, 1.0, lit);
    shine += softbox(r, normalize(vec3(0.95, 0.22, 0.4)), vec2(0.16, 0.95), 0.12) * 1.3;
    vec3 tintedShine = mix(vec3(1.0), vColor * 1.6, uGloss.y);
    color += tintedShine * shine * mix(fresnel, 0.75, uGloss.y) * uGloss.x * ao;
    color += uSky * fresnel * 0.45 * ao;
    float back = pow(edge, 3.0) * max(dot(n, normalize(vec3(0.7, 0.35, -0.6))), 0.0);
    color += uKey * back * uGloss.z * ao;
    color = color / (1.0 + max(max(color.r, color.g), color.b) * 0.12) * 1.1;
    outColor = vec4(pow(clamp(color, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0);
}
`;
