'use client';

import { useEffect, useRef } from 'react';
import {
  ACESFilmicToneMapping, Box3, DirectionalLight, DoubleSide, ExtrudeGeometry, Group, Mesh, MeshPhysicalMaterial,
  PerspectiveCamera, PMREMGenerator, Scene, Vector3, WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

interface Props {
  /** Extra yaw in radians (eased); the menu uses it to turn the mark on hover. */
  nudge: number;
  onReady: () => void;
  onFail: () => void;
  onInteract: () => void;
}

const FOV = 30;
const HEIGHT = 2; // world units; the mark is scaled to this height
const DRAG_RADIANS_PER_PX = 0.011;
const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt);

/** WebGL scene: the traced logo extruded into a glossy object you can spin by dragging or swiping. */
export default function MarkScene({ nudge, onReady, onFail, onInteract }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const nudgeRef = useRef(nudge);
  const callbacks = useRef({ onReady, onFail, onInteract });

  useEffect(() => { nudgeRef.current = nudge; }, [nudge]);
  useEffect(() => { callbacks.current = { onReady, onFail, onInteract }; });

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let raf = 0;
    const cleanups: (() => void)[] = [];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      callbacks.current.onFail();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const canvas = renderer.domElement;
    canvas.className = 'absolute inset-0 h-full w-full cursor-grab touch-none outline-none active:cursor-grabbing';
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'CAS.09 mark, a three-dimensional object. Drag, swipe or use the arrow keys to rotate it.');
    canvas.dataset.cursor = 'Spin';
    host.appendChild(canvas);

    const scene = new Scene();
    const pmrem = new PMREMGenerator(renderer);
    const environment = new RoomEnvironment();
    scene.environment = pmrem.fromScene(environment, 0.04).texture;
    const key = new DirectionalLight(0xffffff, 1.2);
    key.position.set(2, 3, 4);
    scene.add(key);

    const camera = new PerspectiveCamera(FOV, 1, 0.1, 50);
    const pivot = new Group();
    scene.add(pivot);

    const material = new MeshPhysicalMaterial({
      color: 0x0a0a09, metalness: 0.35, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.7, side: DoubleSide,
    });
    let geometry: ExtrudeGeometry | null = null;
    let aspect = 1.2; // object width / height, set once the geometry exists

    const fit = () => {
      const { clientWidth: w, clientHeight: h } = host;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const t = Math.tan((FOV * Math.PI) / 360);
      // Fit the object (with room to turn) inside the available box.
      const byHeight = (HEIGHT / 2) / t;
      const byWidth = (HEIGHT * aspect / 2) / (t * camera.aspect);
      camera.position.set(0, 0, Math.max(byHeight, byWidth) * 1.12 + 0.4);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    cleanups.push(() => ro.disconnect());

    // Interaction state
    let yaw = 0.45, pitch = 0, vYaw = 0, vPitch = 0, nudgeNow = 0;
    let dragging = false, lastX = 0, lastY = 0, lastT = 0, interacted = false;
    const baseSpin = reduceMotion ? 0 : 0.2;
    const markInteracted = () => { if (!interacted) { interacted = true; callbacks.current.onInteract(); } };

    const down = (e: PointerEvent) => {
      dragging = true; lastX = e.clientX; lastY = e.clientY; lastT = performance.now(); vYaw = 0; vPitch = 0;
      canvas.setPointerCapture(e.pointerId); markInteracted();
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dt = Math.max((now - lastT) / 1000, 0.001);
      const dx = (e.clientX - lastX) * DRAG_RADIANS_PER_PX;
      const dy = (e.clientY - lastY) * DRAG_RADIANS_PER_PX;
      yaw += dx; pitch = Math.max(-0.8, Math.min(0.8, pitch + dy));
      // Smoothed release velocity so a flick keeps spinning.
      vYaw = vYaw * 0.6 + (dx / dt) * 0.4; vPitch = vPitch * 0.6 + (dy / dt) * 0.4;
      lastX = e.clientX; lastY = e.clientY; lastT = now;
    };
    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      if (performance.now() - lastT > 90 || reduceMotion) { vYaw = 0; vPitch = 0; }
      vYaw = Math.max(-14, Math.min(14, vYaw));
    };
    const keys = (e: KeyboardEvent) => {
      const step = 3;
      if (e.key === 'ArrowLeft') vYaw -= step;
      else if (e.key === 'ArrowRight') vYaw += step;
      else if (e.key === 'ArrowUp') vPitch -= step * 0.5;
      else if (e.key === 'ArrowDown') vPitch += step * 0.5;
      else return;
      e.preventDefault(); markInteracted();
    };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('keydown', keys);
    const lost = (e: Event) => { e.preventDefault(); callbacks.current.onFail(); };
    canvas.addEventListener('webglcontextlost', lost);

    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!dragging) {
        yaw += vYaw * dt;
        pitch = Math.max(-0.8, Math.min(0.8, pitch + vPitch * dt));
        vYaw += (baseSpin - vYaw) * ease(1.4, dt);
        vPitch -= vPitch * ease(3, dt);
        pitch -= pitch * ease(1.2, dt); // settle back upright
      }
      nudgeNow += (nudgeRef.current - nudgeNow) * ease(4, dt);
      pivot.rotation.set(pitch, yaw + nudgeNow, 0);
      renderer.render(scene, camera);
    };

    new SVGLoader().loadAsync('/models/mark.svg').then((data) => {
      if (disposed) return;
      const shapes = data.paths.flatMap((p) => p.toShapes());
      geometry = new ExtrudeGeometry(shapes, {
        depth: 54, curveSegments: 10, bevelEnabled: true, bevelThickness: 42, bevelSize: 7, bevelSegments: 12,
      });
      geometry.computeBoundingBox();
      const box = geometry.boundingBox as Box3;
      const size = box.getSize(new Vector3());
      const centre = box.getCenter(new Vector3());
      geometry.translate(-centre.x, -centre.y, -centre.z);
      const s = HEIGHT / size.y;
      const mesh = new Mesh(geometry, material);
      mesh.scale.set(s, -s, s); // SVG y runs downward
      pivot.add(mesh);
      aspect = size.x / size.y;
      fit();
      raf = requestAnimationFrame(frame);
      callbacks.current.onReady();
    }).catch(() => { if (!disposed) callbacks.current.onFail(); });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanups.forEach((fn) => fn());
      canvas.removeEventListener('webglcontextlost', lost);
      geometry?.dispose();
      material.dispose();
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, []);

  return <div ref={hostRef} className="absolute inset-0" />;
}
