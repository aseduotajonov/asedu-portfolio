"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import {
  blueprintSheet,
  chessTop,
  draftingMat,
  envelopeTop,
  moonSky,
  prepnovaScreen,
  rejaScreen,
  rugWeave,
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

const WALL_Z = -1.4;

export function Room() {
  const grid = usePainted(wallGrid);
  const s0 = usePainted(() => blueprintSheet(0));
  const s1 = usePainted(() => blueprintSheet(1));
  const s2 = usePainted(() => blueprintSheet(2));
  const sheets: [THREE.Texture, THREE.Vector3Tuple, number][] = [
    [s0, [-2.1, 0.85, WALL_Z + 0.01], 0.03],
    [s1, [0.35, 1.3, WALL_Z + 0.01], -0.02],
    [s2, [1.05, 0.75, WALL_Z + 0.01], 0.015],
  ];
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.76, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#121c2b" roughness={0.95} />
      </mesh>
      <mesh position={[0, 1.6, WALL_Z]} receiveShadow>
        <planeGeometry args={[16, 6]} />
        <meshStandardMaterial map={grid} roughness={0.9} />
      </mesh>
      {/* skirting board where the wall meets the floor */}
      <mesh position={[0, -0.7, WALL_Z + 0.01]}>
        <boxGeometry args={[16, 0.12, 0.02]} />
        <meshStandardMaterial color="#1c2a40" roughness={0.8} />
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
      <Window />
      <Shelf />
      <Rug />
    </group>
  );
}

/** Tall window on the back wall, left of centre, with a moonlit sky and a cool light falling on the desk. */
function Window() {
  const sky = usePainted(moonSky);
  const [x, y, w, h] = [-0.85, 0.82, 0.74, 1.14];
  const [target] = useState(() => new THREE.Object3D());
  const frame = "#22324a";
  const bars: [THREE.Vector3Tuple, THREE.Vector3Tuple][] = [
    [[0, h / 2 + 0.03, 0], [w + 0.12, 0.06, 0.06]],
    [[0, -h / 2 - 0.03, 0.02], [w + 0.2, 0.06, 0.12]],
    [[-w / 2 - 0.03, 0, 0], [0.06, h + 0.12, 0.06]],
    [[w / 2 + 0.03, 0, 0], [0.06, h + 0.12, 0.06]],
    [[0, 0, 0.01], [0.03, h, 0.03]],
    [[0, h * 0.18, 0.01], [w, 0.03, 0.03]],
  ];
  return (
    <group position={[x, y, WALL_Z + 0.02]}>
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={sky} toneMapped={false} />
      </mesh>
      {bars.map(([p, s], i) => (
        <mesh key={i} position={p}>
          <boxGeometry args={s} />
          <meshStandardMaterial color={frame} roughness={0.7} />
        </mesh>
      ))}
      {/* faint moonlight through the glass onto the desk */}
      <primitive object={target} position={[0.5, -y, 1.3]} />
      <spotLight
        position={[0, 0.2, -0.3]}
        target={target}
        color="#9db8e8"
        intensity={2.2}
        distance={6}
        angle={0.55}
        penumbra={0.9}
        decay={1.2}
      />
      {/* soft spill on the wall around the frame */}
      <pointLight position={[0, 0, 0.35]} color="#7f9fd6" intensity={0.5} distance={1.8} decay={1.5} />
    </group>
  );
}

const BOOKS: [number, number, number, string][] = [
  // x offset, height, thickness, colour
  [-0.36, 0.26, 0.05, "#1f5fd1"],
  [-0.305, 0.22, 0.045, "#b4362c"],
  [-0.255, 0.28, 0.05, "#e6eef8"],
  [-0.2, 0.24, 0.04, "#163457"],
  [-0.155, 0.2, 0.045, "#c9a46a"],
  [-0.05, 0.22, 0.05, "#2c4a72"],
  [0.0, 0.25, 0.04, "#b4362c"],
];

/** Wall shelf on the right with a row of books and a small plant. */
function Shelf() {
  const books = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = books.current;
    if (!m) return;
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    BOOKS.forEach(([dx, bh, bt, color], i) => {
      o.position.set(dx, 0.02 + bh / 2, 0);
      o.rotation.set(0, 0, i === 4 ? 0.22 : 0);
      if (i === 4) o.position.x += 0.02;
      o.scale.set(bt, bh, 0.17);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
      m.setColorAt(i, c.set(color));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, []);

  return (
    <group position={[2.12, 0.62, WALL_Z + 0.14]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.0, 0.04, 0.26]} />
        <meshStandardMaterial color="#5a3a22" roughness={0.7} />
      </mesh>
      {[-0.38, 0.38].map((bx) => (
        <mesh key={bx} position={[bx, -0.08, -0.08]}>
          <boxGeometry args={[0.03, 0.14, 0.1]} />
          <meshStandardMaterial color="#26303c" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
      <instancedMesh ref={books} args={[undefined, undefined, BOOKS.length]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.75} />
      </instancedMesh>
      {/* small plant in a clay pot */}
      <group position={[0.3, 0.02, 0]}>
        <mesh position={[0, 0.06, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.045, 0.12, 16]} />
          <meshStandardMaterial color="#b4632c" roughness={0.8} />
        </mesh>
        {[
          [0, 0.17, 0, 0.07],
          [-0.05, 0.14, 0.02, 0.05],
          [0.05, 0.15, -0.01, 0.055],
          [0.01, 0.23, 0.01, 0.045],
        ].map(([lx, ly, lz, r], i) => (
          <mesh key={i} position={[lx, ly, lz]} scale={[1, 1.25, 1]} castShadow>
            <sphereGeometry args={[r, 10, 8]} />
            <meshStandardMaterial color={i % 2 ? "#3f7a4a" : "#2f6a3c"} roughness={0.8} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Dark rug under the desk so the floor is not a void. */
function Rug() {
  const tex = usePainted(rugWeave);
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, -0.755, 0.55]} receiveShadow>
      <planeGeometry args={[5.6, 3.6]} />
      <meshStandardMaterial map={tex} roughness={1} />
    </mesh>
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

const LAMP_INTENSITY = 9;
const BULB_ON = new THREE.Color("#fff1d6");
const BULB_OFF = new THREE.Color("#3a2c1c");

/** Lamp brightness (0..1) `t` seconds after the first frame: off, then a 1.2 s ease-out with one flicker. */
function lampLevel(t: number): number {
  const s = t - 0.4;
  if (s <= 0) return 0;
  if (s >= 1.2) return 1;
  const x = s / 1.2;
  const eased = 1 - (1 - x) ** 3;
  return s > 0.45 && s < 0.53 ? eased * 0.25 : eased;
}

/** Adjustable drafting lamp. Returns its own warm spot light pointed at the desk; it switches on after mount. */
export function Lamp({ reducedMotion }: { reducedMotion: boolean }) {
  const base: THREE.Vector3Tuple = [-1.85, 0.03, -0.55];
  const elbow: THREE.Vector3Tuple = [-1.78, 0.8, -0.66];
  const head: THREE.Vector3Tuple = [-1.3, 1.08, -0.36];
  const aim = new THREE.Vector3(-0.35, 0, 0.1);
  const dir = aim.clone().sub(new THREE.Vector3(...head)).normalize();
  const shadeQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
  const [target] = useState(() => new THREE.Object3D());
  const light = useRef<THREE.SpotLight>(null);
  const bulb = useRef<THREE.MeshBasicMaterial>(null);
  const firstFrame = useRef<number | null>(null);

  useFrame(({ clock }) => {
    if (firstFrame.current === null) firstFrame.current = clock.elapsedTime;
    const level = reducedMotion ? 1 : lampLevel(clock.elapsedTime - firstFrame.current);
    if (light.current) light.current.intensity = LAMP_INTENSITY * level;
    if (bulb.current) bulb.current.color.lerpColors(BULB_OFF, BULB_ON, level);
  });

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
          <meshBasicMaterial ref={bulb} color={reducedMotion ? "#fff1d6" : "#3a2c1c"} toneMapped={false} />
        </mesh>
      </group>
      <primitive object={target} position={aim.toArray()} />
      <spotLight
        ref={light}
        position={new THREE.Vector3(...head).addScaledVector(dir, 0.08)}
        target={target}
        color="#ffd29a"
        intensity={reducedMotion ? LAMP_INTENSITY : 0}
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
export function Monitor({ screenshot }: { screenshot?: string }) {
  const placeholder = usePainted(prepnovaScreen);
  const tex = useScreenshot(screenshot, placeholder);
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
export function Phone({ screenshot }: { screenshot?: string }) {
  const placeholder = usePainted(rejaScreen);
  const tex = useScreenshot(screenshot, placeholder);
  return (
    <group rotation-y={-0.15}>
      <mesh position={[0, 0.03, -0.02]} rotation-x={-0.5} castShadow>
        <boxGeometry args={[0.14, 0.012, 0.12]} />
        <meshStandardMaterial color="#c9d2dc" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.012, -0.045]} castShadow>
        <boxGeometry args={[0.16, 0.024, 0.09]} />
        <meshStandardMaterial color="#c9d2dc" metalness={0.6} roughness={0.35} />
      </mesh>
      <group position={[0, 0.18, -0.01]} rotation-x={-0.25}>
        <mesh castShadow>
          <boxGeometry args={[0.165, 0.33, 0.014]} />
          <meshStandardMaterial color="#111821" roughness={0.4} />
        </mesh>
        <group position={[0, 0, 0.0075]}>
          <Screen tex={tex} w={0.15} h={0.28} />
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
