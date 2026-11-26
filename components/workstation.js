AFRAME.registerComponent('workstation', {
  schema: {
    chairRotation: { type: 'number', default: 180 },
  },

  init() {
    const { chairRotation } = this.data;

    this.el.innerHTML = `
      <a-box
        class="desk-top"
        position="0 0.75 0"
        width="2.4"
        height="0.1"
        depth="0.95"
        material="color: #ab5543; roughness: 0.72"
        shadow="cast: true; receive: true"
      ></a-box>
      <a-box class="desk-leg" position="-1.05 0.35 -0.35" width="0.11" height="0.7" depth="0.11" material="color: #c9aa59; roughness: 0.85"></a-box>
      <a-box class="desk-leg" position="1.05 0.35 -0.35" width="0.11" height="0.7" depth="0.11" material="color: #c9aa59; roughness: 0.85"></a-box>
      <a-box class="desk-leg" position="-1.05 0.35 0.35" width="0.11" height="0.7" depth="0.11" material="color: #c9aa59; roughness: 0.85"></a-box>
      <a-box class="desk-leg" position="1.05 0.35 0.35" width="0.11" height="0.7" depth="0.11" material="color: #c9aa59; roughness: 0.85"></a-box>
      <a-box
        class="desk-modesty-panel"
        position="0 0.47 -0.405"
        width="2.06"
        height="0.42"
        depth="0.04"
        material="color: #be9a4c; roughness: 0.88"
      ></a-box>
      <a-entity
        class="monitor"
        gltf-model="#computer-monitor"
        position="0 1.18 -0.22"
        rotation="0 -90 0"
        scale="1.25 1.25 1.25"
        shadow="cast: true; receive: true"
      ></a-entity>
      <a-plane
        class="monitor-screen-image"
        position="0 1.2 -0.183"
        width="0.36"
        height="0.405"
        material="shader: flat; src: #monitor-screen-image"
      ></a-plane>
      <a-entity
        class="keyboard"
        gltf-model="#keyboard"
        position="-1.26 0.835 -0.57"
        scale="1.7 1.7 1.7"
        shadow="cast: true; receive: true"
      ></a-entity>
      <a-entity
        class="mouse"
        gltf-model="#computer-mouse"
        position="0.72 0.792 0.17"
        rotation="0 90 0"
        scale="0.038 0.038 0.038"
        shadow="cast: true; receive: true"
      ></a-entity>
      <a-entity
        class="workstation-chair"
        gltf-model="#office-chair"
        position="0 0.01 1.02"
        rotation="0 ${chairRotation} 0"
        scale="0.6 0.6 0.6"
        shadow="cast: true; receive: true"
      ></a-entity>
    `;
  },
});
