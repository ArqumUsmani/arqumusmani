"use client";

import { useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera, View } from "@react-three/drei";
import { InterestObject } from "@/components/three/InterestObjects";
import type { InterestModel } from "@/data/about";

export type SceneSlot = {
  id: string;
  model: InterestModel;
  track: React.RefObject<HTMLElement>;
  hovered: boolean;
  visible: boolean;
};

/**
 * One fixed, full-viewport, click-through canvas; each interest tile's
 * front face is a tracked View (scissored region), so four objects share a
 * single WebGL context and stay locked to their tiles while scrolling.
 * `active` pauses rendering entirely when the section is off screen.
 */
export default function InterestsScene({ slots, active, onReady }: { slots: SceneSlot[]; active: boolean; onReady: () => void }) {
  useEffect(() => {
    const id = requestAnimationFrame(onReady);
    return () => cancelAnimationFrame(id);
  }, [onReady]);

  return (
    <Canvas
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 40 }}
      aria-hidden="true"
    >
      {slots.map((slot) => (
        <View key={slot.id} track={slot.track}>
          <PerspectiveCamera makeDefault position={[0, 0, 4.2]} fov={40} />
          <ambientLight intensity={0.9} />
          <directionalLight position={[2, 3, 4]} intensity={1.6} />
          <pointLight position={[-3, -1, 2]} color="#0b6e79" intensity={5} distance={10} />
          <InterestObject model={slot.model} hovered={slot.hovered} visible={slot.visible} />
        </View>
      ))}
    </Canvas>
  );
}
