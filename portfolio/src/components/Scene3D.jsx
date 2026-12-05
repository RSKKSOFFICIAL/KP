import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Scene3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    // ── Renderer ──────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);

    // ── Scene + Camera ────────────────────────────────────────────────────
    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 9);

    // ── Mouse ─────────────────────────────────────────────────────────────
    const mouse  = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onMouseMove = (e) => {
      target.x =  (e.clientX / window.innerWidth)  * 2 - 1;
      target.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // ── Gold material helpers ─────────────────────────────────────────────
    const wireMat = (color = '#c9a84c', opacity = 0.18) =>
      new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity });
    const lineMat = (opacity = 0.1) =>
      new THREE.LineBasicMaterial({ color: '#c9a84c', transparent: true, opacity });

    // ── Particle field ────────────────────────────────────────────────────
    const COUNT = 220;
    const pPositions = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      pPositions[i * 3]     = (Math.random() - 0.5) * 22;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particles = new THREE.Points(pGeo,
      new THREE.PointsMaterial({ size: 0.045, color: '#c9a84c', transparent: true, opacity: 0.55, sizeAttenuation: true, depthWrite: false })
    );
    scene.add(particles);

    // ── Wireframe boxes ───────────────────────────────────────────────────
    const boxes = [
      { pos: [-5.5,  1.5, -2], size: [1.4, 1.4, 1.4], speed: 0.18, off: 0   },
      { pos: [ 5.0, -1.2, -1], size: [1.0, 1.8, 1.0], speed: 0.22, off: 2   },
      { pos: [ 2.5,  0.5,  1], size: [0.7, 2.2, 0.7], speed: 0.3,  off: 5   },
    ].map(({ pos, size, speed, off }) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(...size), wireMat('#c9a84c', 0.18));
      m.position.set(...pos);
      m.userData = { speed, off };
      scene.add(m);
      return m;
    });

    // ── Wireframe octahedra ───────────────────────────────────────────────
    const octas = [
      { pos: [-3.5, -1.8,  0], r: 1.1,  speed: 0.2,  off: 1   },
      { pos: [ 4.0,  2.0, -2], r: 0.75, speed: 0.28, off: 3   },
      { pos: [ 6.5,  0.2, -3], r: 0.6,  speed: 0.35, off: 2.5 },
    ].map(({ pos, r, speed, off }) => {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(r, 0), wireMat('#e8d5b0', 0.14));
      m.position.set(...pos);
      m.userData = { speed, off };
      scene.add(m);
      return m;
    });

    // ── Wireframe tori ────────────────────────────────────────────────────
    const tori = [
      { pos: [ 0.5,  2.5, -1], speed: 0.15, off: 1.5 },
      { pos: [-4.5, -0.5,  1], speed: 0.2,  off: 4   },
    ].map(({ pos, speed, off }) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.18, 8, 24), wireMat('#c9a84c', 0.16));
      m.position.set(...pos);
      m.userData = { speed, off };
      scene.add(m);
      return m;
    });

    // ── Drafting grid ─────────────────────────────────────────────────────
    const gridPts = [];
    const half = 7;
    for (let i = -half; i <= half; i++) {
      gridPts.push(new THREE.Vector3(i, 0, -half), new THREE.Vector3(i, 0, half));
      gridPts.push(new THREE.Vector3(-half, 0, i), new THREE.Vector3(half, 0, i));
    }
    const grid = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(gridPts),
      new THREE.LineBasicMaterial({ color: '#c9a84c', transparent: true, opacity: 0.07 })
    );
    grid.rotation.x = -Math.PI / 2;
    grid.position.y = -2.8;
    scene.add(grid);

    // ── Blueprint connection lines ─────────────────────────────────────────
    const nodes = Array.from({ length: 12 }, () => new THREE.Vector3(
      (Math.random() - 0.5) * 16,
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 6
    ));
    const linePts = [];
    for (let i = 0; i < nodes.length; i++)
      for (let j = i + 1; j < nodes.length; j++)
        if (nodes[i].distanceTo(nodes[j]) < 7)
          linePts.push(nodes[i], nodes[j]);

    const blueprint = new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(linePts),
      lineMat(0.1)
    );
    scene.add(blueprint);

    // ── Float offsets for bobbing ─────────────────────────────────────────
    const floatOffsets = [...boxes, ...octas, ...tori].map(() => Math.random() * Math.PI * 2);

    // ── Resize ────────────────────────────────────────────────────────────
    const onResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener('resize', onResize);

    // ── Animate ───────────────────────────────────────────────────────────
    const lerp = (a, b, t) => a + (b - a) * t;
    const clock = new THREE.Clock();
    let rafId;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth mouse lerp
      mouse.x = lerp(mouse.x, target.x, 0.05);
      mouse.y = lerp(mouse.y, target.y, 0.05);

      // Camera drift with mouse
      camera.position.x = lerp(camera.position.x, mouse.x * 0.6, 0.03);
      camera.position.y = lerp(camera.position.y, mouse.y * 0.4, 0.03);
      camera.lookAt(0, 0, 0);

      // Particles drift
      particles.rotation.y = t * 0.012 + mouse.x * 0.08;
      particles.rotation.x = t * 0.007 + mouse.y * 0.05;

      // Blueprint lines rotate
      blueprint.rotation.y = t * 0.025 + mouse.x * 0.1;
      blueprint.rotation.x = t * 0.015 + mouse.y * 0.06;

      // Grid tilt with mouse
      grid.rotation.x = -Math.PI / 2 + mouse.y * 0.04;
      grid.rotation.z = mouse.x * 0.03;
      grid.position.y = -2.8 + Math.sin(t * 0.3) * 0.08;

      // Animate each wireframe mesh
      const allMeshes = [...boxes, ...octas, ...tori];
      allMeshes.forEach((m, i) => {
        const { speed, off } = m.userData;
        const ft = t * speed + off;
        m.rotation.x = ft * 0.4 + mouse.y * 0.15;
        m.rotation.y = ft * 0.6 + mouse.x * 0.2;
        // Gentle float bob
        m.position.y += Math.sin(t * 0.8 + floatOffsets[i]) * 0.0008;
      });

      renderer.render(scene, camera);
    };
    animate();

    // ── Cleanup ───────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize',    onResize);
      renderer.dispose();
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    />
  );
}
