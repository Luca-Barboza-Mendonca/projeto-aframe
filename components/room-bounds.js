AFRAME.registerComponent('room-bounds', {
  schema: {
    maxX: { type: 'number', default: 6.6 },
    maxZ: { type: 'number', default: 5.6 },
    minX: { type: 'number', default: -6.6 },
    minZ: { type: 'number', default: -5.6 },
  },

  tick() {
    const position = this.el.object3D.position;

    position.x = THREE.MathUtils.clamp(position.x, this.data.minX, this.data.maxX);
    position.z = THREE.MathUtils.clamp(position.z, this.data.minZ, this.data.maxZ);
  },
});
