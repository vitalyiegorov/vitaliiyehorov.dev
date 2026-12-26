export const brickVertexShader = `
uniform mat4 uPlaceA;
uniform mat4 uPlaceB;
uniform vec4 uTurnA;
uniform vec4 uTurnB;
uniform float uSizeA;
uniform float uSizeB;
uniform vec2 uCopyA;
uniform vec2 uCopyB;
uniform float uMorph;
uniform float uTime;
uniform float uLift;
uniform vec3 uPaletteA[8];
uniform vec3 uPaletteB[8];
uniform vec4 uPointer;
uniform vec4 uWave;

in vec3 aPlaceA;
in vec2 aKindA;
in vec4 aTurnA;
in vec4 aLookA;
in vec3 aPlaceB;
in vec2 aKindB;
in vec4 aTurnB;
in vec4 aLookB;
in vec4 aSeed;

out vec3 vWorld;
out vec3 vLocal;
out vec3 vFace;
flat out vec4 vTurn;
out vec3 vColor;
out vec2 vShade;

const float TAU = 6.2831853;
const float CUBES = 1.457;
const float SPLIT = 1.1;
const vec3 HUB = vec3(0.079, 0.836, 0.178);

vec3 turn(vec4 q, vec3 v) {
    return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
}

vec4 join(vec4 a, vec4 b) {
    return vec4(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz));
}

vec4 spin(vec3 axis, float angle) {
    return vec4(axis * sin(angle * 0.5), cos(angle * 0.5));
}

float under(vec2 band, vec3 at, float pad, float soft) {
    float y = at.y * 9.0 / (9.0 - at.z);
    return smoothstep(0.0, soft + pad, band.y + pad - y) * smoothstep(0.0, soft + pad, y - band.x + pad);
}

vec3 drift(vec3 p, float kind, vec4 seed, inout vec4 q) {
    if (kind < 0.5) {
        return p;
    }
    if (kind < 1.5) {
        float angle = uTime * (0.16 + 0.12 * seed.x);
        float s = sin(angle);
        float c = cos(angle);
        q = join(spin(normalize(seed.xyz - 0.5), uTime * (0.4 + seed.y)), q);
        return vec3(c * p.x + s * p.z, p.y + 0.02 * sin(uTime + seed.w * TAU), -s * p.x + c * p.z);
    }
    if (kind < 2.5) {
        vec3 n = turn(q, vec3(0.0, 0.0, 1.0));
        float voice = 0.5 + 0.5 * sin(uTime * 2.3 + p.x * 5.0) * sin(uTime * 3.1 + p.x * 9.0 + 1.3);
        return p + n * (0.16 * voice * (0.35 + 0.65 * sin(uTime * 0.7) * sin(uTime * 0.7)) - 0.03);
    }
    if (kind < 3.5) {
        return p + vec3(0.0, 0.028 * sin(uTime * 1.3), 0.0);
    }
    if (kind < 4.5) {
        return p + vec3(0.0, 0.018 * sin(uTime * 1.1 + p.x * 3.0 + p.z * 2.0), 0.0);
    }
    if (kind < 5.5) {
        return p + vec3(0.0, 0.34 * sin(uTime * 0.6), 0.0);
    }
    vec4 orbit = spin(vec3(0.0, 1.0, 0.0), uTime * (kind < 6.5 ? 0.22 : 0.3));
    vec3 hub = kind < 6.5 ? vec3(0.0) : HUB;
    q = join(orbit, q);
    return hub + turn(orbit, p - hub);
}

void main() {
    vec4 qa = normalize(aTurnA);
    vec4 qb = normalize(aTurnB);
    vec3 pa = drift(aPlaceA * 4.095875, floor(aKindA.x * 7.96875 + 0.5), aSeed, qa);
    vec3 pb = drift(aPlaceB * 4.095875, floor(aKindB.x * 7.96875 + 0.5), aSeed, qb);
    vec3 wa = (uPlaceA * vec4(pa, 1.0)).xyz;
    vec3 wb = (uPlaceB * vec4(pb, 1.0)).xyz;
    qa = join(uTurnA, qa);
    qb = join(uTurnB, qb);

    bool whole = uLift < 0.01;
    vec3 cell = whole ? floor(pa * CUBES + 0.5) / CUBES : pa;
    float own = whole ? fract(sin(dot(cell, vec3(12.9, 78.2, 37.7))) * 43758.5) : aSeed.w;
    float late = 0.62 * (0.34 * own + 0.66 * clamp(0.5 - cell.y * 0.34 + cell.x * 0.16, 0.0, 1.0));
    float t = clamp((uMorph - late) / (1.0 - 0.62), 0.0, 1.0);
    float e = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
    float air = sin(e * 3.14159265);
    vec3 center = mix(wa, wb, e);
    float whirl = air * uLift * (0.9 + 0.8 * aSeed.x);
    vec2 axis = mix(uPlaceA[3].xz, uPlaceB[3].xz, e);
    vec2 away = center.xz - axis;
    center.xz = axis + mat2(cos(whirl), sin(whirl), -sin(whirl), cos(whirl)) * away * (1.0 + 0.55 * air * uLift * aSeed.y);
    center += air * uLift * vec3(aSeed.y - 0.5, (aSeed.x - 0.5) * 0.7, aSeed.z * 1.1 - 0.1);

    if (dot(qa, qb) < 0.0) {
        qb = -qb;
    }
    vec4 q = normalize(mix(qa, qb, e));
    q = join(spin(normalize(aSeed.yzx - 0.5), air * uLift * (3.0 + 4.0 * aSeed.w)), q);

    vec2 kind = vec2(aKindA.y, aKindB.y) * 4.0;
    float size = mix(aLookA.x * uSizeA, aLookB.x * uSizeB, e) * 0.25 * (1.0 - 0.3 * air * uLift);
    float thick = mix(kind.x, kind.y, e);

    vec3 toPointer = center - uPointer.xyz;
    float near = uPointer.w * exp(-dot(toPointer.xy, toPointer.xy) * 5.5);
    float ring = length(center - uWave.xyz) - uWave.w * 3.4;
    float wave = exp(-ring * ring * 26.0) * exp(-uWave.w * 1.5) * step(0.001, uWave.w);
    float push = near * 0.34 + wave * 0.5;
    vec3 n = turn(q, vec3(0.0, 0.0, 1.0));
    center += n * push + vec3(normalize(toPointer.xy + 0.0001) * near * 0.16, 0.0);
    q = join(spin(normalize(vec3(-toPointer.y, toPointer.x, 0.2)), near * 1.2 + wave * 2.4), q);

    float loose = smoothstep(0.0, 0.2, air);
    float block = whole ? loose : 0.0;
    float soft = mix(0.04, 0.22, loose);
    vec3 heart = mix(center, mix((uPlaceA * vec4(cell, 1.0)).xyz, (uPlaceB * vec4(cell * SPLIT, 1.0)).xyz, e), block);
    float pad = 0.14 * block;
    float shown = 1.0 - max(under(uCopyA, heart, pad, soft), under(uCopyB, heart, pad, soft));
    center = heart + (center - heart) * shown;
    size *= shown;

    vec3 scale = vec3(size, size, size * thick);
    vec3 world = center + turn(q, position * scale);
    vTurn = q;
    vFace = normal;
    vLocal = position;
    vWorld = world;
    int ca = int(aLookA.y * 255.0 + 0.5);
    int cb = int(aLookB.y * 255.0 + 0.5);
    vec3 tint = mix(uPaletteA[ca], uPaletteB[cb], smoothstep(0.25, 0.75, e));
    vColor = tint * (0.93 + 0.14 * aSeed.x);
    vShade = mix(mix(aLookA.zw, aLookB.zw, e), vec2(1.0), air * uLift * 0.75);
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`;
