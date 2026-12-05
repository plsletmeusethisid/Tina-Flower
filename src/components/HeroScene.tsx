'use client';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const PETALS = 70;
const DUST = 260;
const ASPECT = 0.8; // cutouts are 4:5

/** 0 at the top of the page, 1 once the hero has scrolled through. */
const scrollProgress = () => Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.8)));

function Cutout({ map, height, position, dim = 1 }: { map: THREE.Texture; height: number; position: [number, number, number]; dim?: number }) {
  return (
    <mesh position={position}>
      <planeGeometry args={[height * ASPECT, height]} />
      <meshBasicMaterial map={map} transparent depthWrite={false} color={new THREE.Color(dim, dim, dim)} />
    </mesh>
  );
}

function Petals() {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const [seeds] = useState(() =>
    Array.from({ length: PETALS }, () => ({
      x: (Math.random() - 0.5) * 12,
      y: Math.random() * 9,
      z: -3 + Math.random() * 5,
      speed: 0.15 + Math.random() * 0.25,
      spin: Math.random() * Math.PI * 2,
      size: 0.05 + Math.random() * 0.06,
    })),
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const blush = new THREE.Color('#e8c4c0');
    const ivory = new THREE.Color('#f1ece3');
    seeds.forEach((_, i) => mesh.current!.setColorAt(i, i % 3 ? blush : ivory));
    mesh.current!.instanceColor!.needsUpdate = true;
  }, [seeds]);

  useFrame((_, delta) => {
    seeds.forEach((p, i) => {
      p.y -= p.speed * delta;
      p.spin += delta * 0.6;
      if (p.y < -4.5) p.y = 4.5;
      dummy.position.set(p.x + Math.sin(p.spin) * 0.3, p.y, p.z);
      dummy.rotation.set(p.spin, p.spin * 0.7, p.spin * 0.4);
      dummy.scale.set(p.size, p.size * 1.5, p.size);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current!.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, PETALS]}>
      <circleGeometry args={[1, 10]} />
      <meshBasicMaterial side={THREE.DoubleSide} transparent opacity={0.85} />
    </instancedMesh>
  );
}

function Dust() {
  const points = useRef<THREE.Points>(null);
  const [positions] = useState(() => Float32Array.from({ length: DUST * 3 }, (_, i) => (Math.random() - 0.5) * (i % 3 === 2 ? 6 : 12)));
  useFrame((_, delta) => {
    points.current!.rotation.y += delta * 0.015;
  });
  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#c4ad82" size={0.022} transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function Stage({ onReady }: { onReady: () => void }) {
  const maps = useLoader(THREE.TextureLoader, ['/products/blush-pedestal-1.webp', '/products/phalaenopsis-garden.webp']);
  const glow = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, 'rgba(196,173,130,0.9)');
    grad.addColorStop(1, 'rgba(196,173,130,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }, []);
  const main = useRef<THREE.Group>(null);
  const rig = useRef<THREE.Group>(null);
  const glowMat = useRef<THREE.MeshBasicMaterial>(null);
  const time = useRef(0);

  useEffect(() => {
    maps.forEach((m) => {
      m.colorSpace = THREE.SRGBColorSpace;
      m.needsUpdate = true;
    });
    onReady();
  }, [maps, onReady]);

  useFrame((state, delta) => {
    time.current += delta;
    const p = scrollProgress();
    // The bouquet turns and opens toward the viewer as the page scrolls.
    main.current!.rotation.y = THREE.MathUtils.lerp(-0.4, 0.4, p) + Math.sin(time.current * 0.3) * 0.04;
    main.current!.scale.setScalar(0.94 + p * 0.2);
    main.current!.position.y = Math.sin(time.current * 0.6) * 0.05;
    rig.current!.rotation.y += (state.pointer.x * 0.07 - rig.current!.rotation.y) * 0.05;
    rig.current!.rotation.x += (-state.pointer.y * 0.04 - rig.current!.rotation.x) * 0.05;
    state.camera.position.z = 7 - p * 1.1;
    glowMat.current!.opacity = 0.22 + p * 0.3;
  });

  return (
    <group ref={rig}>
      <mesh position={[1.9, 0.6, -2.5]}>
        <planeGeometry args={[9, 9]} />
        <meshBasicMaterial ref={glowMat} map={glow} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {/* Kept to the right so nothing sits behind the headline. */}
      <Cutout map={maps[1]} height={2.9} position={[4.7, -0.7, -2]} dim={0.4} />
      <Dust />
      <group ref={main} position={[1.9, 0, 0]}>
        <Cutout map={maps[0]} height={4} position={[0, 0, 0]} />
      </group>
      <Petals />
    </group>
  );
}

export default function HeroScene({ onReady }: { onReady: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // Stop rendering once the hero has scrolled away.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(wrap.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ fov: 32, position: [0, 0, 7] }} gl={{ alpha: true, powerPreference: 'high-performance' }} frameloop={visible ? 'always' : 'never'}>
        <Suspense fallback={null}>
          <Stage onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  );
}
