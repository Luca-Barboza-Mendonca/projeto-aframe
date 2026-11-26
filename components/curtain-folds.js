AFRAME.registerComponent('curtain-folds', {
  schema: {
    depth: { type: 'number', default: 0.12 },
    folds: { type: 'number', default: 3 },
    width: { type: 'number', default: 1.2 },
  },

  init() {
    this.el.addEventListener('object3dset', (event) => {
      if (event.detail.type === 'mesh') this.applyFolds();
    });
    this.el.addEventListener('loaded', () => this.applyFolds());
  },

  applyFolds() {
    const mesh = this.el.getObject3D('mesh');
    const geometry = mesh?.geometry;
    const position = geometry?.attributes.position;
    if (!position) return;

    const base = geometry.userData.curtainBasePositions || position.array.slice();
    geometry.userData.curtainBasePositions = base;

    for (let index = 0; index < position.count; index += 1) {
      const offset = index * 3;
      const x = base[offset];
      const phase = ((x / this.data.width) + 0.5) * this.data.folds * Math.PI * 2;
      position.setXYZ(index, x, base[offset + 1], base[offset + 2] + Math.sin(phase) * this.data.depth);
    }

    position.needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
  },
});
