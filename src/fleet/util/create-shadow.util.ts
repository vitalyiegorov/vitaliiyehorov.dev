import { Mesh, PlaneGeometry, ShaderMaterial } from 'three';

import { shadowFragmentShader } from '../shader/shadow-fragment.shader';
import { shadowVertexShader } from '../shader/shadow-vertex.shader';

import type { FleetScene } from '../type/fleet-scene.type';
import type { Matrix4 } from 'three';

const SPREAD = 2.7;

export const createShadow = () => {
    const uniforms = { uStrength: { value: 0 } };
    const mesh = new Mesh(
        new PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
        new ShaderMaterial({
            vertexShader: shadowVertexShader,
            fragmentShader: shadowFragmentShader,
            uniforms,
            transparent: true,
            depthWrite: false
        })
    );
    mesh.frustumCulled = false;
    mesh.matrixAutoUpdate = false;

    return {
        mesh,
        cast: ({ floor, half }: FleetScene, place: Matrix4, landed: number): void => {
            mesh.visible = floor !== undefined && landed > 0;
            uniforms.uStrength.value = landed;
            mesh.matrix
                .makeScale(half[0] * SPREAD, 1, half[0] * SPREAD)
                .setPosition(0, -(floor ?? 0), 0)
                .premultiply(place);
        },
        dispose: (): void => {
            mesh.geometry.dispose();
            mesh.material.dispose();
        }
    };
};
