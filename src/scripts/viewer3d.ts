// Visualiseur 3D (model-viewer), chargé uniquement sur les pages qui en contiennent un.
// Le décodeur meshopt est servi par le site lui-même plutôt que par un CDN.
(self as unknown as { ModelViewerElement: object }).ModelViewerElement = {
  meshoptDecoderLocation: '/vendor/meshopt_decoder.js',
};
await import('@google/model-viewer');

type Viewer = HTMLElement & {
  animationName: string;
  cameraOrbit: string;
  play(o?: { repetitions?: number }): void;
  getCameraOrbit(): { theta: number; phi: number; radius: number };
};

for (const box of document.querySelectorAll<HTMLElement>('.viewer3d')) {
  const mv = box.querySelector('model-viewer') as Viewer | null;
  const btn = box.querySelector<HTMLButtonElement>('[data-explode]');
  if (!mv || !btn) continue;
  let exploded = false;
  btn.addEventListener('click', () => {
    exploded = !exploded;
    mv.animationName = exploded ? 'eclater' : 'rassembler';
    mv.play({ repetitions: 1 });
    // Recule la caméra pour garder toute la vue éclatée dans le cadre
    const o = mv.getCameraOrbit();
    mv.cameraOrbit = `${o.theta}rad ${o.phi}rad ${o.radius * (exploded ? 1.45 : 1 / 1.45)}m`;
    box.classList.toggle('exploded', exploded);
    btn.setAttribute('aria-pressed', String(exploded));
    btn.textContent = exploded ? 'Rassembler' : 'Vue éclatée';
  });
}

export {};
