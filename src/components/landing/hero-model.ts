import {
  ACESFilmicToneMapping,
  Box3,
  Euler,
  Group,
  MathUtils,
  Object3D,
  PerspectiveCamera,
  PMREMGenerator,
  Quaternion,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

/** Maximum gaze angles. The model only glances, it never turns fully. */
const MAX_YAW = MathUtils.degToRad(11);
const MAX_PITCH = MathUtils.degToRad(6);
const SCROLL_PITCH = MathUtils.degToRad(5);
/** Higher is snappier; 3.5 gives a soft, delayed follow. */
const FOLLOW_RATE = 3.5;
const IDLE_AFTER_MS = 2600;
const TOUCH_RELEASE_MS = 1400;

export interface HeroModel {
  destroy(): void;
}

function findGazeTarget(root: Object3D): { node: Object3D; share: number }[] {
  const head = root.getObjectByProperty('name', 'Head') ?? findByName(root, /head|kopf|cabeza/i);
  const eyes = root.getObjectByProperty('name', 'Eyes') ?? findByName(root, /^eyes?$/i);
  const targets: { node: Object3D; share: number }[] = [];
  if (head) targets.push({ node: head, share: eyes ? 0.75 : 1 });
  if (eyes) targets.push({ node: eyes, share: head ? 0.4 : 1 });
  return targets;
}

function findByName(root: Object3D, pattern: RegExp): Object3D | undefined {
  let match: Object3D | undefined;
  root.traverse((child) => {
    if (!match && child !== root && pattern.test(child.name)) match = child;
  });
  return match;
}

export async function mountHeroModel(stage: HTMLElement, src: string): Promise<HeroModel> {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.domElement.classList.add('model-canvas');
  renderer.domElement.setAttribute('aria-hidden', 'true');

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;
  pmrem.dispose();

  const camera = new PerspectiveCamera(28, 1, 0.01, 100);

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(src);
  const model = gltf.scene;

  // Centre the model in a pivot so whole-model rotation turns around its middle.
  const pivot = new Group();
  const box = new Box3().setFromObject(model);
  const size = box.getSize(new Vector3());
  const center = box.getCenter(new Vector3());
  model.position.sub(center);
  pivot.add(model);
  scene.add(pivot);

  const radius = Math.max(size.x, size.y, size.z) / 2;
  camera.near = radius / 100;
  camera.far = radius * 100;

  const gazeTargets = findGazeTarget(model);
  const rest = gazeTargets.map(({ node }) => node.quaternion.clone());
  const gazeEuler = new Euler(0, 0, 0, 'YXZ');
  const gazeWorld = new Quaternion();
  const parentWorld = new Quaternion();

  const state = {
    yaw: 0,
    pitch: 0,
    targetYaw: 0,
    targetPitch: 0,
    scroll: 0,
    lastInput: 0,
    touching: false,
    idleUntil: 0,
    visible: true,
  };

  function aimAt(clientX: number, clientY: number) {
    const rect = stage.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const nx = MathUtils.clamp((clientX - cx) / (window.innerWidth * 0.5), -1, 1);
    const ny = MathUtils.clamp((clientY - cy) / (window.innerHeight * 0.5), -1, 1);
    state.targetYaw = nx * MAX_YAW;
    state.targetPitch = ny * MAX_PITCH;
    state.lastInput = performance.now();
  }

  const controller = new AbortController();
  const { signal } = controller;

  window.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType === 'mouse' && finePointer.matches) aimAt(event.clientX, event.clientY);
    },
    { passive: true, signal },
  );

  document.documentElement.addEventListener(
    'mouseleave',
    () => {
      state.targetYaw = 0;
      state.targetPitch = 0;
    },
    { signal },
  );

  // Touch: look at the finger while it rests on or moves across the hero.
  // Touch events keep firing while the page scrolls; pointer events would be cancelled.
  const hero = stage.closest('section') ?? stage;
  const onTouch = (event: TouchEvent) => {
    const point = event.touches[0];
    if (!point) return;
    state.touching = true;
    aimAt(point.clientX, point.clientY);
  };
  hero.addEventListener('touchstart', onTouch, { passive: true, signal });
  hero.addEventListener('touchmove', onTouch, { passive: true, signal });
  for (const type of ['touchend', 'touchcancel'] as const) {
    hero.addEventListener(
      type,
      () => {
        state.touching = false;
        state.lastInput = performance.now() - IDLE_AFTER_MS + TOUCH_RELEASE_MS;
      },
      { passive: true, signal },
    );
  }

  // Scrolling past the hero makes the model glance after the reader.
  window.addEventListener(
    'scroll',
    () => {
      const rect = hero.getBoundingClientRect();
      state.scroll = MathUtils.clamp(-rect.top / Math.max(rect.height, 1), 0, 1);
    },
    { passive: true, signal },
  );

  function idle(now: number) {
    if (now - state.lastInput < IDLE_AFTER_MS || state.touching) return;
    if (now < state.idleUntil) return;
    state.targetYaw = (Math.random() * 2 - 1) * MAX_YAW * 0.55;
    state.targetPitch = (Math.random() * 2 - 1) * MAX_PITCH * 0.45;
    state.idleUntil = now + 3200 + Math.random() * 2200;
  }

  function applyGaze() {
    const yaw = state.yaw;
    const pitch = state.pitch + state.scroll * SCROLL_PITCH;
    if (gazeTargets.length === 0) {
      pivot.rotation.set(pitch, yaw, 0, 'YXZ');
      return;
    }
    pivot.rotation.set(pitch * 0.2, yaw * 0.2, 0, 'YXZ');
    pivot.updateMatrixWorld(true);
    // Rotate head/eyes around world axes, whatever orientation their bones have.
    gazeTargets.forEach(({ node, share }, index) => {
      gazeWorld.setFromEuler(gazeEuler.set(pitch * share * 0.8, yaw * share * 0.8, 0));
      node.parent?.getWorldQuaternion(parentWorld);
      node.quaternion
        .copy(parentWorld)
        .invert()
        .multiply(gazeWorld)
        .multiply(parentWorld)
        .multiply(rest[index]);
    });
  }

  function resize() {
    const { width, height } = stage.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Fit the real silhouette; width includes depth because the model turns a little.
    const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
    const fitHeight = size.y / 2 / tan;
    const fitWidth = Math.max(size.x, size.z) / 2 / (tan * camera.aspect);
    camera.position.z = Math.max(fitHeight, fitWidth) * 1.12 + size.z / 2;
    camera.updateProjectionMatrix();
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);

  const visibility = new IntersectionObserver(([entry]) => {
    state.visible = entry.isIntersecting;
    if (state.visible && !frame) frame = requestAnimationFrame(tick);
  });
  visibility.observe(stage);

  let frame = 0;
  let last = performance.now();

  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    if (!reduceMotion) {
      idle(now);
      const k = 1 - Math.exp(-dt * FOLLOW_RATE);
      state.yaw += (state.targetYaw - state.yaw) * k;
      state.pitch += (state.targetPitch - state.pitch) * k;
      applyGaze();
    }
    renderer.render(scene, camera);
    frame = state.visible ? requestAnimationFrame(tick) : 0;
  }

  stage.append(renderer.domElement);
  resize();
  renderer.render(scene, camera);
  stage.classList.add('is-live');
  if (!reduceMotion) frame = requestAnimationFrame(tick);

  return {
    destroy() {
      cancelAnimationFrame(frame);
      controller.abort();
      resizeObserver.disconnect();
      visibility.disconnect();
      environment.dispose();
      scene.traverse((object) => {
        const mesh = object as Partial<{ geometry: { dispose(): void }; material: unknown }>;
        mesh.geometry?.dispose();
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach((material) => (material as { dispose?: () => void })?.dispose?.());
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
