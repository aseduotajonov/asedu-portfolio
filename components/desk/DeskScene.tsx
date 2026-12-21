"use client";

import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { OVERVIEW, type DeskItem, type View } from "@/lib/desk";
import { OVERVIEW_NARROW, frameFor } from "@/lib/tour";
import { Climber, JetBot } from "./mascots";
import { DeskTable, Lamp, OBJECTS, Room } from "./objects";

export interface DeskSceneProps {
  items: DeskItem[];
  focused: string | null;
  hovered: string | null;
  onPick: (id: string | null) => void;
  onHover: (id: string | null) => void;
  narrow: boolean;
  reducedMotion: boolean;
}

/** On a tall phone screen the doorway view steps back and widens so most of the desk fits. */

export default function DeskScene({ items, focused, hovered, onPick, onHover, narrow, reducedMotion }: DeskSceneProps) {
  const item = items.find((i) => i.id === focused) ?? null;
  const view = item ? frameFor(item.view, "right", narrow) : narrow ? OVERVIEW_NARROW : OVERVIEW;

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      frameloop={reducedMotion ? "demand" : "always"}
      camera={{ fov: narrow ? 50 : 40, position: (narrow ? OVERVIEW_NARROW : OVERVIEW).eye, near: 0.05, far: 40 }}
      fallback={<p className="desk-nowebgl">{ui.noWebgl}</p>}
      onPointerMissed={() => onPick(null)}
    >
      <color attach="background" args={["#0b1524"]} />
      <fog attach="fog" args={["#0b1524", 7, 15]} />
      <hemisphereLight args={["#5d7fb5", "#1a1008", 0.55]} />
      <directionalLight position={[-4, 5, 3]} intensity={0.35} color="#8fb0e8" />
      <Room />
      <DeskTable />
      <Lamp />
      {items.map((i) => {
        const Obj = OBJECTS[i.id];
        const screenshot = i.slug ? projects.find((p) => p.slug === i.slug)?.screens[0] : undefined;
        return (
          <Pickable key={i.id} item={i} lifted={hovered === i.id && focused !== i.id} onPick={onPick} onHover={onHover} still={reducedMotion}>
            {Obj && <Obj screenshot={screenshot} />}
          </Pickable>
        );
      })}
      <JetBot still={reducedMotion} />
      <Climber still={reducedMotion} />
      <CameraRig view={view} fov={narrow ? 50 : 40} parallax={!item && !reducedMotion} snap={reducedMotion} />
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

/** Glides the camera to the current view; in the overview it drifts a little with the pointer. */
function CameraRig({ view, fov, parallax, snap }: { view: View; fov: number; parallax: boolean; snap: boolean }) {
  const look = useRef(new THREE.Vector3(...OVERVIEW.target));
  const eye = useRef(new THREE.Vector3());
  const target = useRef(new THREE.Vector3());

  useFrame((state, dt) => {
    const cam = state.camera as THREE.PerspectiveCamera;
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    eye.current.set(...view.eye);
    target.current.set(...view.target);
    if (parallax) {
      eye.current.x += state.pointer.x * 0.3;
      eye.current.y += state.pointer.y * 0.15;
    }
    // Frame-rate independent easing: about 90% of the way in 0.75 s.
    const k = snap ? 1 : 1 - Math.exp(-dt * 3);
    cam.position.lerp(eye.current, k);
    look.current.lerp(target.current, k);
    cam.lookAt(look.current);
  });

  return null;
}
