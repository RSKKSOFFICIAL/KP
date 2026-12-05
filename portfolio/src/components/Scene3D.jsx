import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// ── Mouse tracker shared across components ──────────────────────────────────
const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
if (typeof window !== 'undefined') {
  window.addEventListener('mousemove', (e) => {
    mouse.targetX = (e.clientX / window.innerWidth)  * 2 - 1;
    mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });
}

// ── Floating particle field ──────────────────────────────────────────────────
function ParticleField({ count = 180 }) {
  const ref = useRef();

  const { positions, sizes } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes     = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      sizes[i] = Math.random() * 1.5 + 0.3;
    }
    return { positions, sizes };
  }, [count]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    // Gentle drift
    ref.current.rotation.y = t * 0.012 + mouse.x * 0.08;
    ref.current.rotation.x = t * 0.007 + mouse.y * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size"     args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#c9a84c"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ── Wireframe architectural cube (room corner feel) ──────────────────────────
function WireBox({ position, size = [1, 1, 1], speed = 0.3, rotOffset = 0 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * speed + rotOffset;
    ref.current.rotation.x = t * 0.4 + mouse.y * 0.15;
    ref.current.rotation.y = t * 0.6 + mouse.x * 0.2;
  });
  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={size} />
      <meshBasicMaterial color="#c9a84c" wireframe transparent opacity={0.18} />
    </mesh>
  );
}

// ── Wireframe octahedron ─────────────────────────────────────────────────────
function WireOcta({ position, radius = 0.9, speed = 0.25, rotOffset = 0 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * speed + rotOffset;
    ref.current.rotation.x = t * 0.5 - mouse.y * 0.1;
    ref.current.rotation.z = t * 0.3 + mouse.x * 0.12;
  });
  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[radius, 0]} />
      <meshBasicMaterial color="#e8d5b0" wireframe transparent opacity={0.14} />
    </mesh>
  );
}

// ── Wireframe torus (design ring) ────────────────────────────────────────────
function WireTorus({ position, speed = 0.2, rotOffset = 0 }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime * speed + rotOffset;
    ref.current.rotation.x = t * 0.6 + mouse.y * 0.18;
    ref.current.rotation.y = t * 0.3 + mouse.x * 0.14;
  });
  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[0.7, 0.18, 8, 24]} />
      <meshBasicMaterial color="#c9a84c" wireframe transparent opacity={0.16} />
    </mesh>
  );
}

// ── Floating grid plane (drafting table feel) ─────────────────────────────────
function DraftGrid() {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.position.y = -2.8 + Math.sin(clock.elapsedTime * 0.3) * 0.08;
    ref.current.rotation.x = -Math.PI / 2 + mouse.y * 0.04;
    ref.current.rotation.z = mouse.x * 0.03;
  });

  // Build grid lines manually as line segments
  const geometry = useMemo(() => {
    const pts = [];
    const half = 7;
    const step = 1;
    for (let i = -half; i <= half; i += step) {
      pts.push(new THREE.Vector3(i, 0, -half));
      pts.push(new THREE.Vector3(i, 0,  half));
      pts.push(new THREE.Vector3(-half, 0, i));
      pts.push(new THREE.Vector3( half, 0, i));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    return geo;
  }, []);

  return (
    <lineSegments ref={ref} geometry={geometry}>
      <lineBasicMaterial color="#c9a84c" transparent opacity={0.07} />
    </lineSegments>
  );
}

// ── Connecting lines between random points (blueprint feel) ──────────────────
function BlueprintLines() {
  const ref = useRef();

  const geometry = useMemo(() => {
    const pts = [];
    const nodes = Array.from({ length: 12 }, () => new THREE.Vector3(
      (Math.random() - 0.5) * 16,
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 6
    ));
    // Connect nearby nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 7) {
          pts.push(nodes[i], nodes[j]);
        }
      }
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.elapsedTime * 0.025 + mouse.x * 0.1;
    ref.current.rotation.x = clock.elapsedTime * 0.015 + mouse.y * 0.06;
  });

  return (
    <lineSegments ref={ref} geometry={geometry}>
      <lineBasicMaterial color="#c9a84c" transparent opacity={0.1} />
    </lineSegments>
  );
}

// ── Camera subtle drift ───────────────────────────────────────────────────────
function CameraDrift() {
  const { camera } = useThree();
  useFrame(() => {
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;
    camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.03;
    camera.position.y += (mouse.y * 0.4 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

// ── Main exported Scene ───────────────────────────────────────────────────────
export default function Scene3D() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      zIndex: 0,
      pointerEvents: 'none',
    }}>
      <Canvas
        camera={{ position: [0, 0, 9], fov: 55 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <CameraDrift />
        <ParticleField count={220} />
        <BlueprintLines />
        <DraftGrid />

        {/* Wireframe geometry — scattered architectural forms */}
        <Float speed={0.8} floatIntensity={0.4} rotationIntensity={0}>
          <WireBox    position={[-5.5,  1.5, -2]} size={[1.4, 1.4, 1.4]} speed={0.18} rotOffset={0} />
        </Float>
        <Float speed={1.1} floatIntensity={0.5} rotationIntensity={0}>
          <WireBox    position={[ 5.0, -1.2, -1]} size={[1.0, 1.8, 1.0]} speed={0.22} rotOffset={2} />
        </Float>
        <Float speed={0.7} floatIntensity={0.6} rotationIntensity={0}>
          <WireOcta   position={[-3.5, -1.8, 0]}  radius={1.1} speed={0.2} rotOffset={1} />
        </Float>
        <Float speed={1.0} floatIntensity={0.4} rotationIntensity={0}>
          <WireOcta   position={[ 4.0,  2.0, -2]} radius={0.75} speed={0.28} rotOffset={3} />
        </Float>
        <Float speed={0.9} floatIntensity={0.7} rotationIntensity={0}>
          <WireTorus  position={[ 0.5,  2.5, -1]} speed={0.15} rotOffset={1.5} />
        </Float>
        <Float speed={1.2} floatIntensity={0.5} rotationIntensity={0}>
          <WireTorus  position={[-4.5, -0.5,  1]} speed={0.2}  rotOffset={4} />
        </Float>
        <Float speed={0.6} floatIntensity={0.8} rotationIntensity={0}>
          <WireBox    position={[ 2.5,  0.5,  1]} size={[0.7, 2.2, 0.7]} speed={0.3} rotOffset={5} />
        </Float>
        <Float speed={1.3} floatIntensity={0.3} rotationIntensity={0}>
          <WireOcta   position={[ 6.5,  0.2, -3]} radius={0.6} speed={0.35} rotOffset={2.5} />
        </Float>
      </Canvas>
    </div>
  );
}
