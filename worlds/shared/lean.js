// three walks through every object and every bone each frame, hidden ones too. Hidden branches wait here until they are shown.
export const lean = Object3D => {
  Object3D.prototype.updateMatrixWorld = function (force) {
    if (this.matrixAutoUpdate) this.updateMatrix();
    if (this.matrixWorldNeedsUpdate || force) {
      if (this.matrixWorldAutoUpdate) {
        if (this.parent === null) this.matrixWorld.copy(this.matrix);
        else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
      }
      this.matrixWorldNeedsUpdate = false; force = true;
    }
    for (const child of this.children) if (child.visible) child.updateMatrixWorld(force); else if (force) child.matrixWorldNeedsUpdate = true;
  };
};
