"use client";

import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import type { DeskItem } from "@/lib/desk";
import { stopView, viewAt, type Stop } from "@/lib/tour";
import { Climber, JetBot } from "./mascots";
import { DeskTable, Lamp, OBJECTS, Room } from "./objects";

export interface DeskSceneProps {
  items: DeskItem[];
  stops: Stop[];
  /** Scroll progress in stop units (0 = intro), written by the page on scroll and read every frame. */
  progress: RefObject<number>;
  hovered: string | null;
  onPick: (id: string) => void;
  onHover: (id: string | null) => void;
  narrow: boolean;
  reducedMotion: boolean;
}

export default function DeskScene({ items, stops, progress, hovered, onPick, onHover, narrow, reducedMotion }: DeskSceneProps) {
  // R3F rebuilds the camera whenever this prop changes, so it is fixed at mount; CameraRig keeps fov in step.
  const [camera] = useState(() => {
    const start = stopView(stops[0], narrow);
    return { fov: narrow ? 50 : 40, position: start.eye, near: 0.05, far: 40 };
  });

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      // The page moves the camera through a ref without re-rendering, so the scene must keep drawing.
      frameloop="always"
      camera={camera}
      fallback={<p className="desk-nowebgl">{ui.noWebgl}</p>}
    >
      <color attach="background" args={["#0b1524"]} />
      <fog attach="fog" args={["#0b1524", 7, 15]} />
      <hemisphereLight args={["#6d8fc4", "#1a1008", 0.8]} />
      <directionalLight position={[-4, 5, 3]} intensity={0.3} color="#8fb0e8" />
      <Room />
      <DeskTable />
      <Lamp reducedMotion={reducedMotion} />
      {items.map((i) => {
        const Obj = OBJECTS[i.id];
        const screenshot = i.slug ? projects.find((p) => p.slug === i.slug)?.screens[0] : undefined;
        return (
          <Pickable key={i.id} item={i} lifted={hovered === i.id} onPick={onPick} onHover={onHover} still={reducedMotion}>
            {Obj && <Obj screenshot={screenshot} />}
          </Pickable>
        );
      })}
      <JetBot still={reducedMotion} />
      <Climber still={reducedMotion} />
      <CameraRig stops={stops} progress={progress} narrow={narrow} snap={reducedMotion} />
    </Canvas>
  );
}

/** Wraps a desk object: lifts it under the pointer and reports hover and clicks. */
function Pickable({
  item,
  lifted,
  onPick,
  onHover,
  still,
  children,
}: {
  item: DeskItem;
  lifted: boolean;
  onPick: (id: string) => void;
  onHover: (id: string | null) => void;
  still: boolean;
  children: ReactNode;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const goal = lifted ? 0.035 : 0;
    g.position.y = still ? goal : THREE.MathUtils.damp(g.position.y, goal, 10, dt);
  });

  // Leave the cursor as we found it if the object unmounts while hovered.
  useEffect(() => () => void (document.body.style.cursor = ""), []);

  const over = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "pointer";
    onHover(item.id);
  };
  const out = () => {
    document.body.style.cursor = "";
    onHover(null);
  };
  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    // The page scrolls away under a still pointer, so no pointer-out will come: clear the hover now.
    document.body.style.cursor = "";
    onHover(null);
    onPick(item.id);
  };

  return (
    <group position={[item.at[0], 0, item.at[2]]}>
      <group ref={group} onPointerOver={over} onPointerOut={out} onClick={click}>
        {children}
      </group>
    </group>
  );
}

/**
 * Follows the scroll: reads the progress ref every frame and eases the camera toward the view for it.
 * With reduced motion it snaps to the nearest stop. In the intro it drifts a little with the pointer.
 */
function CameraRig({ stops, progress, narrow, snap }: { stops: Stop[]; progress: RefObject<number>; narrow: boolean; snap: boolean }) {
  const look = useRef<THREE.Vector3 | null>(null);
  const eye = useRef(new THREE.Vector3());
  const target = useRef(new THREE.Vector3());

  useFrame((state, dt) => {
    const cam = state.camera as THREE.PerspectiveCamera;
    const fov = narrow ? 50 : 40;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    const p = progress.current ?? 0;
    const view = snap
      ? stopView(stops[Math.min(stops.length - 1, Math.max(0, Math.round(p)))], narrow)
      : viewAt(stops, p, narrow);
    eye.current.set(...view.eye);
    target.current.set(...view.target);
    if (!snap && p < 0.5) {
      eye.current.x += state.pointer.x * 0.3;
      eye.current.y += state.pointer.y * 0.15;
    }
    // Frame-rate independent easing: about 90% of the way in 0.6 s.
    const k = snap ? 1 : 1 - Math.exp(-dt * 4);
    if (!look.current) look.current = target.current.clone();
    cam.position.lerp(eye.current, k);
    look.current.lerp(target.current, k);
    cam.lookAt(look.current);
  });

  return null;
}
