"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { InterestModel } from "@/data/about";

/**
 * Small procedural models — primitives only, no .glb downloads. Palette is
 * the site's: ink-dark bodies, warm-grey details, one peacock accent each.
 */
const INK = "#232322";
const BONE = "#d3cfc6";
const ACCENT = "#0b6e79";

type ObjectProps = { hovered: boolean; visible: boolean };

/** Shared idle spin + hover tilt toward the pointer + flip-out scale. */
function useIdle(ref: React.RefObject<THREE.Group | null>, { hovered, visible }: ObjectProps, baseY = 0) {
  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    const k = 1 - Math.exp(-delta * 6);
    const t = state.clock.elapsedTime;
    const spin = hovered ? 1.6 : 0.45;
    g.rotation.y += delta * spin;
    g.rotation.x += ((hovered ? -state.pointer.y * 0.4 : Math.sin(t * 0.6) * 0.12) - g.rotation.x) * k;
    g.position.y = baseY + Math.sin(t * 1.2) * 0.06;
    const target = visible ? (hovered ? 1.1 : 1) : 0.001;
    g.scale.setScalar(g.scale.x + (target - g.scale.x) * k);
  });
}

function Controller(props: ObjectProps) {
  const ref = useRef<THREE.Group>(null);
  useIdle(ref, props);
  return (
    <group ref={ref} rotation={[0.3, 0, 0]}>
      <RoundedBox args={[1.9, 0.85, 0.45]} radius={0.22} smoothness={6}>
        <meshStandardMaterial color={INK} roughness={0.45} />
      </RoundedBox>
      {[-0.72, 0.72].map((x) => (
        <mesh key={x} position={[x, -0.42, 0]} rotation={[0, 0, x > 0 ? 0.35 : -0.35]}>
          <capsuleGeometry args={[0.26, 0.45, 8, 16]} />
          <meshStandardMaterial color={INK} roughness={0.45} />
        </mesh>
      ))}
      {/* d-pad */}
      <mesh position={[-0.55, 0.05, 0.24]}>
        <boxGeometry args={[0.36, 0.11, 0.06]} />
        <meshStandardMaterial color={BONE} />
      </mesh>
      <mesh position={[-0.55, 0.05, 0.24]}>
        <boxGeometry args={[0.11, 0.36, 0.06]} />
        <meshStandardMaterial color={BONE} />
      </mesh>
      {/* face buttons */}
      {[
        [0.55, 0.2],
        [0.72, 0.05],
        [0.38, 0.05],
        [0.55, -0.1],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, y, 0.24]}>
          <sphereGeometry args={[0.065, 16, 16]} />
          <meshStandardMaterial color={i === 0 ? ACCENT : BONE} emissive={i === 0 ? ACCENT : "#000"} emissiveIntensity={i === 0 ? 0.6 : 0} />
        </mesh>
      ))}
      {/* sticks */}
      {[-0.25, 0.25].map((x) => (
        <mesh key={x} position={[x, -0.18, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.1, 24]} />
          <meshStandardMaterial color="#3a3a38" />
        </mesh>
      ))}
    </group>
  );
}

function Cat(props: ObjectProps) {
  const ref = useRef<THREE.Group>(null);
  const eyes = useRef<THREE.Group>(null);
  // The cat doesn't spin like the others — it watches the cursor instead.
  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    const k = 1 - Math.exp(-delta * 5);
    const t = state.clock.elapsedTime;
    g.rotation.y += (state.pointer.x * 0.6 - g.rotation.y) * k;
    g.rotation.x += (-state.pointer.y * 0.3 - g.rotation.x) * k;
    g.position.y = Math.sin(t * 1.4) * 0.05;
    const target = props.visible ? (props.hovered ? 1.1 : 1) : 0.001;
    g.scale.setScalar(g.scale.x + (target - g.scale.x) * k);
    // blink every ~4s
    if (eyes.current) eyes.current.scale.y = (t % 4) < 0.12 ? 0.1 : 1;
  });
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry args={[0.85, 48, 48]} />
        <meshStandardMaterial color={BONE} roughness={0.7} />
      </mesh>
      {[-0.48, 0.48].map((x) => (
        <mesh key={x} position={[x, 0.72, 0]} rotation={[0, 0, x > 0 ? -0.35 : 0.35]}>
          <coneGeometry args={[0.28, 0.5, 4]} />
          <meshStandardMaterial color={BONE} roughness={0.7} />
        </mesh>
      ))}
      <group ref={eyes}>
        {[-0.3, 0.3].map((x) => (
          <group key={x} position={[x, 0.12, 0.74]}>
            <mesh>
              <sphereGeometry args={[0.15, 24, 24]} />
              <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.5} />
            </mesh>
            <mesh position={[0, 0, 0.12]} scale={[0.35, 1, 0.4]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial color="#0e0e0e" />
            </mesh>
          </group>
        ))}
      </group>
      <mesh position={[0, -0.12, 0.84]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.07, 0.08, 3]} />
        <meshStandardMaterial color="#e8a598" />
      </mesh>
      {[-1, 1].map((side) =>
        [0, 1].map((row) => (
          <mesh key={`${side}-${row}`} position={[side * 0.55, -0.15 - row * 0.08, 0.68]} rotation={[0, 0, side * (0.08 + row * 0.12)]}>
            <boxGeometry args={[0.5, 0.012, 0.012]} />
            <meshStandardMaterial color="#8a8883" />
          </mesh>
        )),
      )}
    </group>
  );
}

function Helmet(props: ObjectProps) {
  const ref = useRef<THREE.Group>(null);
  useIdle(ref, props);
  return (
    <group ref={ref} rotation={[0.1, 0.4, 0]}>
      <mesh>
        <sphereGeometry args={[0.95, 48, 48, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
        <meshStandardMaterial color={BONE} roughness={0.35} metalness={0.1} side={THREE.DoubleSide} />
      </mesh>
      {/* chin guard */}
      <mesh position={[0, -0.25, 0.1]} rotation={[0.2, 0, 0]}>
        <torusGeometry args={[0.78, 0.2, 16, 48, Math.PI]} />
        <meshStandardMaterial color={BONE} roughness={0.35} />
      </mesh>
      {/* visor */}
      <mesh position={[0, 0.05, 0.15]} rotation={[0, 0, 0]}>
        <sphereGeometry args={[0.92, 48, 48, -Math.PI * 0.35, Math.PI * 0.7, Math.PI * 0.32, Math.PI * 0.26]} />
        <meshStandardMaterial color="#141414" roughness={0.08} metalness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {/* racing stripe */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.955, 0.035, 12, 64, Math.PI * 0.62]} />
        <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

function Globe(props: ObjectProps) {
  const ref = useRef<THREE.Group>(null);
  useIdle(ref, props);
  const pins: [number, number][] = [
    [0.4, 1.1],
    [-0.2, 2.4],
    [0.7, 3.9],
    [-0.5, 5.2],
  ];
  return (
    <group ref={ref} rotation={[0.35, 0, 0.2]}>
      <mesh>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshStandardMaterial color={INK} roughness={0.8} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.87, 18, 12]} />
        <meshBasicMaterial color={BONE} wireframe transparent opacity={0.25} />
      </mesh>
      {pins.map(([lat, lon], i) => {
        const r = 0.9;
        const pos = new THREE.Vector3(r * Math.cos(lat) * Math.cos(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.sin(lon));
        return (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.8} />
          </mesh>
        );
      })}
      <mesh rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[1.25, 0.012, 8, 96]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

export function InterestObject({ model, ...props }: ObjectProps & { model: InterestModel }) {
  switch (model) {
    case "controller":
      return <Controller {...props} />;
    case "cat":
      return <Cat {...props} />;
    case "helmet":
      return <Helmet {...props} />;
    case "globe":
      return <Globe {...props} />;
  }
}
