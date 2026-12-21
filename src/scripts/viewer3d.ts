// Visualiseur 3D (model-viewer), chargé uniquement sur les pages qui en contiennent un.
// Le décodeur meshopt est servi par le site lui-même plutôt que par un CDN.
(self as unknown as { ModelViewerElement: object }).ModelViewerElement = {
  meshoptDecoderLocation: '/vendor/meshopt_decoder.js',
};
await import('@google/model-viewer');

type Viewer = HTMLElement & {
  animationName: string;
  autoRotate: boolean;
  model?: { materials: { pbrMetallicRoughness: { setRoughnessFactor(v: number): void } }[] };
  cameraOrbit: string;
  play(o?: { repetitions?: number }): void;
  getCameraOrbit(): { theta: number; phi: number; radius: number };
};

for (const box of document.querySelectorAll<HTMLElement>('.viewer3d')) {
  const mv = box.querySelector('model-viewer') as Viewer | null;
  const btn = box.querySelector<HTMLButtonElement>('[data-explode]');
  if (!mv || !btn) continue;
  let exploded = false;
  // L'export Onshape est mat (rugosité 1) : un peu de brillance donne du relief
  mv.addEventListener('load', () => {
    for (const m of mv.model?.materials ?? []) m.pbrMetallicRoughness.setRoughnessFactor(0.45);
  });
  // La rotation automatique s'arrête dès qu'on manipule le modèle
  mv.addEventListener('camera-change', (e) => {
    if ((e as CustomEvent<{ source: string }>).detail.source === 'user-interaction') mv.autoRotate = false;
  });
  btn.addEventListener('click', () => {
    exploded = !exploded;
    mv.animationName = exploded ? 'eclater' : 'rassembler';
    mv.autoRotate = false;
    mv.play({ repetitions: 1 });
    // Recule la caméra pour garder toute la vue éclatée dans le cadre
    const o = mv.getCameraOrbit();
    // (rayon en % de la distance de cadrage automatique)
    const zoomOut = mv.clientWidth < 700 ? '135%' : '120%';
    mv.cameraOrbit = `${o.theta}rad ${o.phi}rad ${exploded ? zoomOut : '100%'}`;
    box.classList.toggle('exploded', exploded);
    btn.setAttribute('aria-pressed', String(exploded));
    const label = btn.querySelector('span');
    if (label) label.textContent = exploded ? 'Rassembler' : 'Vue éclatée';
  });
}

export {};
