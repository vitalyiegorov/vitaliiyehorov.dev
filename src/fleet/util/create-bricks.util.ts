import {
    BoxGeometry,
    Color,
    GLSL3,
    InstancedBufferAttribute,
    InstancedBufferGeometry,
    MathUtils,
    Matrix4,
    Mesh,
    ShaderMaterial,
    Vector2,
    Vector3,
    Vector4
} from 'three';

import { brickCount } from '../constant/brick-count.constant';
import { brickFragmentShader } from '../shader/brick-fragment.shader';
import { brickVertexShader } from '../shader/brick-vertex.shader';

import type { Formation } from '../type/formation.type';

const PALETTE = 8;

export const createBricks = () => {
    const box = new BoxGeometry(1, 1, 1);
    const geometry = new InstancedBufferGeometry();
    geometry.setIndex(box.getIndex());
    geometry.setAttribute('position', box.getAttribute('position'));
    geometry.setAttribute('normal', box.getAttribute('normal'));
    MathUtils.seededRandom(5);
    geometry.setAttribute(
        'aSeed',
        new InstancedBufferAttribute(
            Float32Array.from({ length: brickCount * 4 }, () => MathUtils.seededRandom()),
            4
        )
    );
    geometry.instanceCount = brickCount;
    const uniforms = {
        uPlaceA: { value: new Matrix4() },
        uPlaceB: { value: new Matrix4() },
        uTurnA: { value: new Vector4(0, 0, 0, 1) },
        uTurnB: { value: new Vector4(0, 0, 0, 1) },
        uSizeA: { value: 1 },
        uSizeB: { value: 1 },
        uCopyA: { value: new Vector2() },
        uCopyB: { value: new Vector2() },
        uMorph: { value: 0 },
        uTime: { value: 0 },
        uLift: { value: 1 },
        uPaletteA: { value: Array.from({ length: PALETTE }, () => new Color()) },
        uPaletteB: { value: Array.from({ length: PALETTE }, () => new Color()) },
        uPointer: { value: new Vector4(0, 0, 0, 0) },
        uWave: { value: new Vector4(0, 0, 0, 0) },
        uGloss: { value: new Vector3() },
        uSky: { value: new Color() },
        uGround: { value: new Color() },
        uKey: { value: new Color() }
    };
    const material = new ShaderMaterial({
        glslVersion: GLSL3,
        vertexShader: brickVertexShader,
        fragmentShader: brickFragmentShader,
        uniforms
    });
    const mesh = new Mesh(geometry, material);
    mesh.frustumCulled = false;

    return {
        mesh,
        uniforms,
        wear: (from: Formation, to: Formation): void => {
            geometry.setAttribute('aPlaceA', from.place);
            geometry.setAttribute('aKindA', from.kind);
            geometry.setAttribute('aTurnA', from.turn);
            geometry.setAttribute('aLookA', from.look);
            geometry.setAttribute('aPlaceB', to.place);
            geometry.setAttribute('aKindB', to.kind);
            geometry.setAttribute('aTurnB', to.turn);
            geometry.setAttribute('aLookB', to.look);
        },
        dispose: (formations: Iterable<Formation>): void => {
            for (const [index, { place, kind, turn }] of [...formations].entries()) {
                geometry.setAttribute(`place${index}`, place);
                geometry.setAttribute(`kind${index}`, kind);
                geometry.setAttribute(`turn${index}`, turn);
            }
            geometry.dispose();
            material.dispose();
        }
    };
};
