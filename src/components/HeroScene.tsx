'use client';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const PETALS = 70;
const DUST = 260;
const ASPECT = 0.8; // cutouts are 4:5

/** 0 at the top of the page, 1 once the hero has scrolled through. */
const scrollProgress = () => Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.8)));

/**
 * A cutout rendered as relief: a fine grid pushed toward the viewer by the piece's depth map
 * (see scripts/make-depth.mjs), so it has real volume and catches the light as it turns.
 */
function Relief({ map, depthMap, height, depth, position, dim = 1 }: { map: THREE.Texture; depthMap: THREE.Texture; height: number; depth: number; position: [number, number, number]; dim?: number }) {
  const geometry = useMemo(() => {
    const img = depthMap.image as HTMLImageElement;
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0);
    const px = ctx.getImageData(0, 0, img.width, img.height).data;
    // One vertex per depth pixel, in the same row order as the image.
    const geo = new THREE.PlaneGeometry(height * ASPECT, height, img.width - 1, img.height - 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setZ(i, (px[i * 4] / 255) * depth);
    geo.computeVertexNormals();
    return geo;
  }, [depthMap, height, depth]);

  return (
    <mesh geometry={geometry} position={position}>
      {/* alphaToCoverage keeps the cutout edge soft while still writing depth, so near petals hide far ones. */}
      <meshStandardMaterial map={map} color={new THREE.Color(dim, dim, dim)} roughness={0.85} metalness={0} alphaTest={0.4} alphaToCoverage />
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
  const [bouquet, orchid, bouquetDepth, orchidDepth] = useLoader(THREE.TextureLoader, [
    '/products/blush-pedestal-1.webp',
    '/products/phalaenopsis-garden.webp',
    '/products/depth/blush-pedestal-1.png',
    '/products/depth/phalaenopsis-garden.png',
  ]);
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
  const back = useRef<THREE.Group>(null);
  const rig = useRef<THREE.Group>(null);
  const glowMat = useRef<THREE.MeshBasicMaterial>(null);
  const time = useRef(0);

  useEffect(() => {
    [bouquet, orchid].forEach((m) => {
      m.colorSpace = THREE.SRGBColorSpace;
      m.needsUpdate = true;
    });
    onReady();
  }, [bouquet, orchid, onReady]);

  useFrame((state, delta) => {
    time.current += delta;
    const p = scrollProgress();
    // The bouquet turns and opens toward the viewer as the page scrolls.
    // The slow sway keeps the volume readable even when nobody scrolls.
    main.current!.rotation.y = THREE.MathUtils.lerp(-0.34, 0.34, p) + Math.sin(time.current * 0.5) * 0.13;
    main.current!.rotation.x = Math.sin(time.current * 0.37) * 0.04;
    back.current!.rotation.y = -0.3 + Math.sin(time.current * 0.4 + 1) * 0.12;
    main.current!.scale.setScalar(0.94 + p * 0.1);
    main.current!.position.y = -0.15 + Math.sin(time.current * 0.6) * 0.05;
    rig.current!.rotation.y += (state.pointer.x * 0.07 - rig.current!.rotation.y) * 0.05;
    rig.current!.rotation.x += (-state.pointer.y * 0.04 - rig.current!.rotation.x) * 0.05;
    state.camera.position.z = 7 - p * 0.6;
    glowMat.current!.opacity = 0.22 + p * 0.3;
  });

  return (
    <group ref={rig}>
      <mesh position={[1.9, 0.6, -2.5]}>
        <planeGeometry args={[9, 9]} />
        <meshBasicMaterial ref={glowMat} map={glow} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <ambientLight intensity={1.9} />
      <directionalLight position={[-3, 4, 6]} intensity={1.7} color="#fff1dc" />
      {/* Kept to the right so nothing sits behind the headline. */}
      <group ref={back} position={[4.7, -0.7, -2]}>
        <Relief map={orchid} depthMap={orchidDepth} height={2.9} depth={0.45} position={[0, 0, 0]} dim={0.45} />
      </group>
      <Dust />
      <group ref={main} position={[1.9, 0, 0]}>
        <Relief map={bouquet} depthMap={bouquetDepth} height={4} depth={0.8} position={[0, 0, -0.4]} />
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
      <Canvas flat dpr={[1, 1.5]} camera={{ fov: 32, position: [0, 0, 7] }} gl={{ alpha: true, powerPreference: 'high-performance' }} frameloop={visible ? 'always' : 'never'}>
        <Suspense fallback={null}>
          <Stage onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  );
}
