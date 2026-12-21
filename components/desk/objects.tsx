"use client";

import { useEffect, useState, type ReactNode } from "react";
import * as THREE from "three";
import {
  blueprintSheet,
  chessTop,
  draftingMat,
  envelopeTop,
  prepnovaScreen,
  rejaScreen,
  sketchbookCover,
  tillPlaceholder,
  wallGrid,
} from "./textures";

/**
 * Every desk object is built from primitives, with its base at y = 0 (the desk top) so it can be
 * placed at an item's x/z. Painted textures come from ./textures.
 */

/** Make a texture once per mount and free its GPU memory on unmount. */
export function usePainted(make: () => THREE.Texture): THREE.Texture {
  // Lazy state initialiser: runs once, even though callers pass a fresh arrow each render.
  const [tex] = useState(make);
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

/** A cylinder stretched between two points (lamp arms, threads). */
export function Rod({ from, to, r, color, metal = 0.5 }: { from: THREE.Vector3Tuple; to: THREE.Vector3Tuple; r: number; color: string; metal?: number }) {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const dir = b.clone().sub(a);
  const len = dir.length();
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  const mid = a.add(b).multiplyScalar(0.5);
  return (
    <mesh position={mid} quaternion={quat} castShadow>
      <cylinderGeometry args={[r, r, len, 12]} />
      <meshStandardMaterial color={color} metalness={metal} roughness={0.4} />
    </mesh>
  );
}

/* ---------------- Room and furniture ---------------- */

export function Room() {
  const grid = usePainted(wallGrid);
  const s0 = usePainted(() => blueprintSheet(0));
  const s1 = usePainted(() => blueprintSheet(1));
  const s2 = usePainted(() => blueprintSheet(2));
  const sheets: [THREE.Texture, THREE.Vector3Tuple, number][] = [
    [s0, [-1.7, 1.35, -1.39], 0.03],
    [s1, [-0.35, 1.6, -1.39], -0.02],
    [s2, [1.25, 1.4, -1.39], 0.015],
  ];
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.76, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#0d1726" roughness={0.95} />
      </mesh>
      <mesh position={[0, 1.6, -1.4]} receiveShadow>
        <planeGeometry args={[16, 6]} />
        <meshStandardMaterial map={grid} roughness={0.9} />
      </mesh>
      {sheets.map(([tex, pos, rot], i) => (
        <group key={i} position={pos} rotation-z={rot}>
          <mesh receiveShadow>
            <planeGeometry args={[0.96, 0.72]} />
            <meshStandardMaterial map={tex} roughness={0.8} />
          </mesh>
          {/* drawing pins */}
          {[-0.42, 0.42].map((x) => (
            <mesh key={x} position={[x, 0.31, 0.01]}>
              <sphereGeometry args={[0.018, 12, 8]} />
              <meshStandardMaterial color="#b4362c" roughness={0.4} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

export function DeskTable() {
  const mat = usePainted(draftingMat);
  const legs: THREE.Vector3Tuple[] = [
    [-2.05, -0.4, -0.8],
    [2.05, -0.4, -0.8],
    [-2.05, -0.4, 0.8],
    [2.05, -0.4, 0.8],
  ];
  return (
    <group>
      <mesh position={[0, -0.04, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.4, 0.08, 1.9]} />
        <meshStandardMaterial color="#6b4528" roughness={0.65} />
      </mesh>
      {legs.map((p, i) => (
        <mesh key={i} position={p} castShadow>
          <boxGeometry args={[0.09, 0.72, 0.09]} />
          <meshStandardMaterial color="#4a2f1c" roughness={0.7} />
        </mesh>
      ))}
      <mesh rotation-x={-Math.PI / 2} position={[0.05, 0.002, 0.18]} receiveShadow>
        <planeGeometry args={[2.1, 1.05]} />
        <meshStandardMaterial map={mat} roughness={0.85} />
      </mesh>
      {/* set square on the mat */}
      <mesh rotation-x={-Math.PI / 2} rotation-z={0.4} position={[-0.95, 0.006, 0.55]}>
        <circleGeometry args={[0.16, 3]} />
        <meshStandardMaterial color="#9fd0ff" transparent opacity={0.45} roughness={0.2} />
      </mesh>
      {/* rolled drawings */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-0.95 + i * 0.02, 0.045 + i * 0.075, -0.62]} rotation-z={Math.PI / 2} rotation-y={0.12 * i} castShadow>
          <cylinderGeometry args={[0.04, 0.04, 0.7, 16]} />
          <meshStandardMaterial color={i === 1 ? "#dfe9f6" : "#2a5a9a"} roughness={0.8} />
        </mesh>
      ))}
      {/* mug of pencils */}
      <group position={[-1.95, 0, 0.62]}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.06, 0.16, 20]} />
          <meshStandardMaterial color="#1f5fd1" roughness={0.5} />
        </mesh>
        {[-0.02, 0.015, 0.03].map((x, i) => (
          <mesh key={i} position={[x, 0.2, x * 0.7]} rotation-z={x * 3} castShadow>
            <cylinderGeometry args={[0.008, 0.008, 0.22, 6]} />
            <meshStandardMaterial color={i === 1 ? "#b4362c" : "#f2c14e"} roughness={0.6} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Adjustable drafting lamp. Returns its own warm spot light pointed at the desk. */
export function Lamp() {
  const base: THREE.Vector3Tuple = [-1.85, 0.03, -0.55];
  const elbow: THREE.Vector3Tuple = [-1.78, 0.8, -0.66];
  const head: THREE.Vector3Tuple = [-1.3, 1.08, -0.36];
  const aim = new THREE.Vector3(-0.35, 0, 0.1);
  const dir = aim.clone().sub(new THREE.Vector3(...head)).normalize();
  const shadeQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
  const [target] = useState(() => new THREE.Object3D());

  return (
    <group>
      <mesh position={[base[0], 0.02, base[2]]} castShadow>
        <cylinderGeometry args={[0.15, 0.17, 0.04, 24]} />
        <meshStandardMaterial color="#26303c" metalness={0.6} roughness={0.35} />
      </mesh>
      <Rod from={base} to={elbow} r={0.016} color="#c9d2dc" />
      <Rod from={elbow} to={head} r={0.016} color="#c9d2dc" />
      <mesh position={elbow}>
        <sphereGeometry args={[0.03, 12, 8]} />
        <meshStandardMaterial color="#26303c" metalness={0.6} roughness={0.35} />
      </mesh>
      <group position={head} quaternion={shadeQuat}>
        <mesh position={[0, -0.04, 0]} castShadow>
          <coneGeometry args={[0.15, 0.2, 24, 1, true]} />
          <meshStandardMaterial color="#b4362c" roughness={0.45} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.09, 0]}>
          <sphereGeometry args={[0.045, 16, 12]} />
          <meshBasicMaterial color="#fff1d6" toneMapped={false} />
        </mesh>
      </group>
      <primitive object={target} position={aim.toArray()} />
      <spotLight
        position={new THREE.Vector3(...head).addScaledVector(dir, 0.08)}
        target={target}
        color="#ffd29a"
        intensity={9}
        distance={6}
        angle={0.95}
        penumbra={0.65}
        decay={1.4}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
    </group>
  );
}

/* ---------------- The pickable objects ---------------- */

function Screen({ tex, w, h }: { tex: THREE.Texture; w: number; h: number }) {
  return (
    <mesh>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

/** PrepNova: a monitor showing a practice question. */
export function Monitor() {
  const tex = usePainted(prepnovaScreen);
  return (
    <group>
      <mesh position={[0, 0.012, 0]} castShadow>
        <boxGeometry args={[0.36, 0.024, 0.22]} />
        <meshStandardMaterial color="#26303c" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.16, -0.02]} castShadow>
        <boxGeometry args={[0.06, 0.3, 0.04]} />
        <meshStandardMaterial color="#26303c" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1.1, 0.66, 0.045]} />
        <meshStandardMaterial color="#1a2230" metalness={0.3} roughness={0.5} />
      </mesh>
      <group position={[0, 0.5, 0.024]}>
        <Screen tex={tex} w={1.04} h={0.6} />
      </group>
      <pointLight position={[0, 0.5, 0.35]} color="#9cc2ff" intensity={0.5} distance={1.6} />
    </group>
  );
}

function Piece({ at, dark, king = false, tall = 0.1 }: { at: [number, number]; dark: boolean; king?: boolean; tall?: number }) {
  const color = dark ? "#2a1d14" : "#efe4cf";
  return (
    <group position={[at[0], 0.04, at[1]]}>
      <mesh position={[0, 0.012, 0]} castShadow>
        <cylinderGeometry args={[0.026, 0.03, 0.024, 16]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.024 + tall / 2, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.022, tall, 16]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.03 + tall, 0]} castShadow>
        <sphereGeometry args={[0.018, 16, 12]} />
        <meshStandardMaterial color={color} roughness={0.35} />
      </mesh>
      {king && (
        <mesh position={[0, 0.062 + tall, 0]} castShadow>
          <boxGeometry args={[0.008, 0.035, 0.008]} />
          <meshStandardMaterial color={color} roughness={0.35} />
        </mesh>
      )}
    </group>
  );
}

/** Shaxmat Polvon: a chessboard mid-game. */
export function Chessboard() {
  const tex = usePainted(chessTop);
  const sq = 0.07;
  const at = (c: number, r: number): [number, number] => [(c - 3.5) * sq, (r - 3.5) * sq];
  return (
    <group rotation-y={-0.25}>
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.64, 0.04, 0.64]} />
        <meshStandardMaterial color="#4a2f1c" roughness={0.55} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.0405, 0]} receiveShadow>
        <planeGeometry args={[0.64, 0.64]} />
        <meshStandardMaterial map={tex} roughness={0.5} />
      </mesh>
      <Piece at={at(4, 7)} dark={false} king tall={0.11} />
      <Piece at={at(3, 6)} dark={false} tall={0.09} />
      <Piece at={at(2, 4)} dark={false} tall={0.05} />
      <Piece at={at(5, 5)} dark={false} tall={0.05} />
      <Piece at={at(6, 6)} dark={false} tall={0.07} />
      <Piece at={at(4, 0)} dark king tall={0.11} />
      <Piece at={at(3, 2)} dark tall={0.05} />
      <Piece at={at(5, 3)} dark tall={0.09} />
      <Piece at={at(1, 1)} dark tall={0.05} />
      {/* a captured piece lying beside the board */}
      <group position={[0.4, 0.015, 0.2]} rotation-z={Math.PI / 2}>
        <mesh castShadow>
          <cylinderGeometry args={[0.012, 0.022, 0.08, 16]} />
          <meshStandardMaterial color="#2a1d14" roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}

/** Loads the real screenshot; keeps the painted placeholder if it fails. */
function useScreenshot(src: string | undefined, fallback: THREE.Texture): THREE.Texture {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    if (!src) return;
    let alive = true;
    let loaded: THREE.Texture | null = null;
    new THREE.TextureLoader().load(
      src,
      (t) => {
        loaded = t;
        if (!alive) return t.dispose();
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 4;
        setTex(t);
      },
      undefined,
      () => {
        /* keep the placeholder */
      },
    );
    return () => {
      alive = false;
      loaded?.dispose();
    };
  }, [src]);
  return tex ?? fallback;
}

/** Asha Market: a shop till with its real checkout screen and a receipt. */
export function Till({ screenshot }: { screenshot?: string }) {
  const placeholder = usePainted(tillPlaceholder);
  const tex = useScreenshot(screenshot, placeholder);
  return (
    <group rotation-y={-0.4}>
      <mesh position={[0, 0.07, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.14, 0.44]} />
        <meshStandardMaterial color="#2b3440" roughness={0.5} />
      </mesh>
      {/* cash drawer line and handle */}
      <mesh position={[0, 0.06, 0.262]}>
        <boxGeometry args={[0.5, 0.004, 0.002]} />
        <meshStandardMaterial color="#11161d" />
      </mesh>
      <mesh position={[0, 0.035, 0.265]}>
        <boxGeometry args={[0.12, 0.016, 0.01]} />
        <meshStandardMaterial color="#9aa6b4" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* keypad */}
      {Array.from({ length: 12 }, (_, i) => (
        <mesh key={i} position={[-0.2 + (i % 4) * 0.045, 0.145, 0.14 + Math.floor(i / 4) * 0.038]} castShadow>
          <boxGeometry args={[0.034, 0.012, 0.03]} />
          <meshStandardMaterial color={i === 11 ? "#0f766e" : "#d7dde5"} roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 0.22, -0.1]} castShadow>
        <boxGeometry args={[0.05, 0.16, 0.04]} />
        <meshStandardMaterial color="#2b3440" roughness={0.5} />
      </mesh>
      <group position={[0, 0.42, -0.08]} rotation-x={-0.22}>
        <mesh castShadow>
          <boxGeometry args={[0.58, 0.38, 0.03]} />
          <meshStandardMaterial color="#1a2230" roughness={0.5} />
        </mesh>
        <group position={[0, 0, 0.016]}>
          <Screen tex={tex} w={0.54} h={0.338} />
        </group>
      </group>
      {/* receipt printer and paper */}
      <mesh position={[0.25, 0.18, -0.08]} castShadow>
        <boxGeometry args={[0.1, 0.08, 0.12]} />
        <meshStandardMaterial color="#d7dde5" roughness={0.5} />
      </mesh>
      <mesh position={[0.25, 0.27, -0.06]} rotation-x={-0.35} castShadow>
        <planeGeometry args={[0.07, 0.14]} />
        <meshStandardMaterial color="#fbfbf7" side={THREE.DoubleSide} roughness={0.9} />
      </mesh>
    </group>
  );
}

/** Reja: a phone on a stand showing today's plan. */
export function Phone() {
  const tex = usePainted(rejaScreen);
  return (
    <group rotation-y={-0.15}>
      <mesh position={[0, 0.03, -0.02]} rotation-x={-0.5} castShadow>
        <boxGeometry args={[0.14, 0.012, 0.12]} />
        <meshStandardMaterial color="#c9d2dc" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.012, 0.02]} castShadow>
        <boxGeometry args={[0.16, 0.024, 0.14]} />
        <meshStandardMaterial color="#c9d2dc" metalness={0.6} roughness={0.35} />
      </mesh>
      <group position={[0, 0.18, -0.01]} rotation-x={-0.25}>
        <mesh castShadow>
          <boxGeometry args={[0.165, 0.33, 0.014]} />
          <meshStandardMaterial color="#111821" roughness={0.4} />
        </mesh>
        <group position={[0, 0, 0.0075]}>
          <Screen tex={tex} w={0.15} h={0.3} />
        </group>
      </group>
    </group>
  );
}

/** About me: a cloth sketchbook with a pencil. */
export function Sketchbook() {
  const tex = usePainted(sketchbookCover);
  return (
    <group rotation-y={0.25}>
      <mesh position={[0, 0.015, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.44, 0.03, 0.31]} />
        <meshStandardMaterial color="#f3efe4" roughness={0.9} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.0305, 0]}>
        <planeGeometry args={[0.44, 0.31]} />
        <meshStandardMaterial map={tex} roughness={0.85} />
      </mesh>
      <group position={[0.05, 0.04, 0.2]} rotation-y={0.3} rotation-z={Math.PI / 2}>
        <mesh castShadow>
          <cylinderGeometry args={[0.009, 0.009, 0.24, 6]} />
          <meshStandardMaterial color="#f2c14e" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.13, 0]} rotation-x={Math.PI}>
          <coneGeometry args={[0.009, 0.025, 6]} />
          <meshStandardMaterial color="#e8c9a0" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}

/** Contact: a stamped envelope addressed to me. */
export function Envelope() {
  const tex = usePainted(envelopeTop);
  return (
    <group rotation-y={-0.3}>
      <mesh position={[0, 0.006, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.42, 0.012, 0.27]} />
        <meshStandardMaterial color="#e6dcc5" roughness={0.9} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.0125, 0]}>
        <planeGeometry args={[0.42, 0.27]} />
        <meshStandardMaterial map={tex} roughness={0.9} />
      </mesh>
    </group>
  );
}

export const OBJECTS: Record<string, (props: { screenshot?: string }) => ReactNode> = {
  prepnova: Monitor,
  "shaxmat-polvon": Chessboard,
  "asha-market": Till,
  reja: Phone,
  about: Sketchbook,
  contact: Envelope,
};
