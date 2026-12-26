import type { FleetScene } from '../type/fleet-scene.type';

const hand: FleetScene = {
    half: [0.62, 1.02],
    pitch: 0.06,
    yaw: -0.28,
    swing: 0.7,
    gloss: [0.6, 0, 1.5],
    sky: '#c3c9b4',
    ground: '#a9784a',
    key: '#ecd2b4',
    palette: ['#fbf6ea', '#0f120d', '#0f120d', '#ff4a1c', '#0f120d', '#ffffff', '#ffffff', '#ffffff']
};

export const fleetScenes: Readonly<Record<string, FleetScene>> = {
    hand,
    budgie: {
        floor: 0.97,
        half: [1.05, 1.06],
        pitch: 0.16,
        yaw: -0.2,
        swing: 0.8,
        gloss: [1.5, 0.85, 1.6],
        sky: '#8a5a86',
        ground: '#4a1c3a',
        key: '#ffe2ae',
        palette: ['#ffb52e', '#f09a1c', '#ffc044', '#ffcf5c', '#ffb224', '#ffffff', '#ffffff', '#ffffff']
    },
    sudoku: {
        flight: 0.35,
        half: [1.2, 1.12],
        pitch: -0.5,
        yaw: -0.5,
        swing: 0.9,
        gloss: [0.8, 0, 0.6],
        sky: '#dfe8ff',
        ground: '#4c66d8',
        key: '#fffaf0',
        palette: ['#ffffff', '#cfdcff', '#0d1c66', '#ffffff', '#ffd21f', '#0d1c66', '#ffffff', '#ffffff']
    },
    pony: {
        floor: 0.93,
        half: [1.08, 1.02],
        pitch: 0.08,
        yaw: -0.5,
        swing: 0.7,
        gloss: [0.7, 0, 0.8],
        sky: '#fff3f6',
        ground: '#7fae58',
        key: '#fff2dc',
        palette: ['#ff9fb3', '#ff7d9b', '#d3a8ff', '#f0914f', '#ffffff', '#fff6dc', '#ffd84a', '#3a1422']
    },
    joint: {
        half: [0.92, 1.04],
        pitch: 0.2,
        yaw: -0.6,
        swing: 0.9,
        gloss: [0.8, 0, 1.4],
        sky: '#bcd2ff',
        ground: '#1c3a78',
        key: '#fff4e2',
        palette: ['#efd3a4', '#e2c294', '#6fd9d2', '#12c2b5', '#ffffff', '#ffffff', '#ffffff', '#ffffff']
    },
    trust: {
        floor: 0.98,
        half: [1.1, 1.1],
        pitch: 0.1,
        yaw: -0.4,
        swing: 1.3,
        gloss: [0.8, 0, 0.6],
        sky: '#ffffff',
        ground: '#9dbcb6',
        key: '#fff6ea',
        palette: ['#007a75', '#0b4f4c', '#ff6a3a', '#d3dfd8', '#ffffff', '#ffffff', '#ffffff', '#ffffff']
    },
    unyoke: {
        floor: 1,
        flight: 0.5,
        half: [1.12, 1.08],
        pitch: 0.16,
        yaw: -0.45,
        swing: 1,
        gloss: [1, 0, 1],
        sky: '#e9fff8',
        ground: '#2f9a80',
        key: '#fff8ea',
        palette: ['#0f4238', '#1a6354', '#ffffff', '#ffffff', '#ffd021', '#ffffff', '#ffffff', '#ffffff']
    },
    packages: {
        floor: 0.9,
        flight: 0.5,
        half: [1.32, 1.12],
        pitch: 0.3,
        yaw: 0.55,
        swing: 0.9,
        gloss: [0.6, 0, 0.6],
        sky: '#fff0e6',
        ground: '#a0231c',
        key: '#fff4e4',
        palette: ['#fff3e0', '#ffd9b0', '#16181d', '#5ed3f3', '#fff3e0', '#ffc02e', '#ffffff', '#ffffff']
    },
    tooling: {
        half: [1.14, 0.74],
        pitch: 0.06,
        yaw: -0.3,
        swing: 0.6,
        gloss: [1.1, 0, 1.4],
        sky: '#8d95a8',
        ground: '#2a2d38',
        key: '#ffffff',
        palette: ['#5b5bf6', '#ff5b2e', '#12b981', '#f43f8e', '#d2f53c', '#ffffff', '#3a3d47', '#0b0c10']
    },
    plan: {
        flight: 0.7,
        pin: [false, true],
        half: [1.66, 1.5],
        pitch: 0.42,
        yaw: 0.7,
        swing: 0.9,
        gloss: [0.8, 0, 0.6],
        sky: '#ffffff',
        ground: '#b5b09f',
        key: '#fff6ea',
        palette: ['#c9f03a', '#b4dc22', '#ffffff', '#ffffff', '#14160f', '#ffffff', '#ffffff', '#ffffff']
    },
    fan: {
        flight: 0,
        pin: [true, true],
        half: [1.55, 1.42],
        pitch: 0.42,
        yaw: 0.6,
        swing: 1,
        gloss: [0.8, 0, 0.6],
        sky: '#ffffff',
        ground: '#b5b09f',
        key: '#fff6ea',
        palette: ['#e2683c', '#14160f', '#2f6bff', '#8b5cf6', '#14160f', '#14160f', '#ffffff', '#ffffff']
    },
    council: {
        flight: 0.25,
        floor: 0.32,
        pin: [true, false],
        half: [1.24, 0.84],
        pitch: 0.5,
        yaw: 0.4,
        swing: 1.2,
        gloss: [0.8, 0, 0.6],
        sky: '#ffffff',
        ground: '#b5b09f',
        key: '#fff6ea',
        palette: ['#e2683c', '#14160f', '#2f6bff', '#8b5cf6', '#c9f03a', '#14160f', '#ffffff', '#ffffff']
    },
    year: {
        half: [1.06, 0.74],
        pitch: 0.34,
        yaw: 0.62,
        swing: 0.5,
        gloss: [0.6, 0, 1],
        sky: '#c4d28a',
        ground: '#4a5422',
        key: '#fbffe6',
        palette: ['#7c9a1c', '#c9f03a', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff', '#ffffff']
    },
    career: {
        floor: 0.98,
        half: [0.8, 1.02],
        pitch: 0.36,
        yaw: -0.6,
        swing: 2.6,
        gloss: [0.8, 0, 0.8],
        sky: '#ffffff',
        ground: '#8a76c8',
        key: '#fff4ea',
        palette: ['#2a1d5c', '#2a1d5c', '#2a1d5c', '#2a1d5c', '#2a1d5c', '#fbf8ff', '#ff4a1c', '#ffffff'],
        lit: '#d2f53c'
    },
    hello: {
        ...hand,
        palette: ['#fbf6ea', '#0f120d', '#0f120d', '#ff4a1c', '#ffb52e', '#1f49e6', '#ff9fb3', '#1aa996']
    }
};
