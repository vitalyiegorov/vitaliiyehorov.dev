export const UNDRAWN = `
    for (const name of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
        WebGL2RenderingContext.prototype[name] = () => {};
    }
`;
