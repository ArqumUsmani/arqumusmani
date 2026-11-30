"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Canvas, useFrame } from "@react-three/fiber";
import { Image as DreiImage, RoundedBox } from "@react-three/drei";
import type { MotionValue } from "motion/react";
import * as THREE from "three";

export type FanCard = { id: string; title: string; href: string; cover: string };

type HeroFanProps = {
  cards: FanCard[];
  /** 0 → 1 as the hero scrolls out of view. */
  progress: MotionValue<number>;
  /** Fired once every texture has loaded and the first frame is drawn. */
  onReady: () => void;
  /** Reports hover so the wrapper can set the contextual cursor label. */
  onHoverChange: (hovering: boolean) => void;
};

const CARD_W = 2.9;
const CARD_H = CARD_W / 1.6;
const ACCENT = new THREE.Color("#e9a23b");
const SLAB = new THREE.Color("#1a1a19");

function Card({
  card,
  index,
  count,
  progress,
  hovered,
  setHovered,
}: {
  card: FanCard;
  index: number;
  count: number;
  progress: MotionValue<number>;
  hovered: string | null;
  setHovered: (id: string | null) => void;
}) {
  const router = useRouter();
  const group = useRef<THREE.Group>(null);
  const slabMat = useRef<THREE.MeshStandardMaterial>(null);
  const offset = index - (count - 1) / 2;
  const isHovered = hovered === card.id;

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const s = progress.get();
    const t = state.clock.elapsedTime;
    const spread = 1 + s * 1.4;

    const targetX = offset * 0.78 * spread;
    const targetY = -Math.abs(offset) * 0.1 + Math.sin(t * 0.8 + index) * 0.04 + (isHovered ? 0.35 : 0) + s * 0.6;
    const targetZ = index * 0.04 + (isHovered ? 0.9 : 0);
    const targetRot = -offset * 0.13 * (1 - s * 0.6);
    const targetScale = isHovered ? 1.06 : 1;

    const k = 1 - Math.exp(-delta * 7);
    g.position.x += (targetX - g.position.x) * k;
    g.position.y += (targetY - g.position.y) * k;
    g.position.z += (targetZ - g.position.z) * k;
    g.rotation.z += (targetRot - g.rotation.z) * k;
    const sc = g.scale.x + (targetScale - g.scale.x) * k;
    g.scale.setScalar(sc);

    if (slabMat.current) slabMat.current.emissive.lerp(isHovered ? ACCENT : SLAB, k);
  });

  return (
    <group
      ref={group}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(card.id);
      }}
      onPointerOut={() => setHovered(null)}
      onClick={(e) => {
        e.stopPropagation();
        router.push(card.href);
      }}
    >
      <RoundedBox args={[CARD_W + 0.06, CARD_H + 0.06, 0.04]} radius={0.06} smoothness={4} position={[0, 0, -0.03]}>
        <meshStandardMaterial ref={slabMat} color="#1a1a19" emissive={SLAB} emissiveIntensity={0.35} roughness={0.6} />
      </RoundedBox>
      <DreiImage url={card.cover} scale={[CARD_W, CARD_H]} radius={0.05} toneMapped={false} transparent />
    </group>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const rig = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!rig.current) return;
    const k = 1 - Math.exp(-delta * 3);
    rig.current.rotation.y += (state.pointer.x * 0.28 - rig.current.rotation.y) * k;
    rig.current.rotation.x += (-state.pointer.y * 0.16 - rig.current.rotation.x) * k;
  });
  return <group ref={rig}>{children}</group>;
}

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    const id = requestAnimationFrame(() => onReady());
    return () => cancelAnimationFrame(id);
  }, [onReady]);
  return null;
}

export default function HeroFan({ cards, progress, onReady, onHoverChange }: HeroFanProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const ordered = useMemo(() => cards.slice(0, 6), [cards]);

  useEffect(() => {
    onHoverChange(hovered !== null);
  }, [hovered, onHoverChange]);

  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 35 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[-4, -2, 3]} color="#e9a23b" intensity={6} distance={12} />
      <Suspense fallback={null}>
        <Rig>
          {ordered.map((card, i) => (
            <Card key={card.id} card={card} index={i} count={ordered.length} progress={progress} hovered={hovered} setHovered={setHovered} />
          ))}
        </Rig>
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
