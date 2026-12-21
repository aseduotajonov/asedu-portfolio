"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * Two original desk characters (not anyone's licensed heroes):
 * a jet-booted drafting robot that loops around the room, and a goggled
 * sketcher who hangs from the ceiling on a thread, pencil in hand.
 */

const ARMOR = "#dfe7f2";
const TRIM = "#1f5fd1";

export function JetBot({ still }: { still: boolean }) {
  const root = useRef<THREE.Group>(null);
  const flames = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const g = root.current;
    if (!g) return;
    if (still) {
      g.position.set(1.95, 1.45, -0.7);
      g.rotation.set(0, -0.6, 0);
      return;
    }
    const t = clock.elapsedTime * 0.32;
    // A lazy figure-of-eight around the desk, high enough to stay clear of the objects.
    const x = Math.sin(t) * 2.5;
    const z = Math.sin(t * 2) * 0.9 - 0.1;
    const y = 1.45 + Math.sin(t * 3) * 0.12;
    const dx = Math.cos(t) * 2.5;
    const dz = Math.cos(t * 2) * 1.8;
    g.position.set(x, y, z);
    g.rotation.set(0, Math.atan2(dx, dz), -dx * 0.08);
    if (flames.current) {
      const f = 0.8 + Math.sin(clock.elapsedTime * 40) * 0.2;
      flames.current.scale.set(1, f, 1);
    }
  });

  return (
    <group ref={root} scale={1.15}>
      {/* torso */}
      <mesh castShadow>
        <capsuleGeometry args={[0.065, 0.09, 6, 16]} />
        <meshStandardMaterial color={ARMOR} metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.01, 0.062]}>
        <circleGeometry args={[0.022, 20]} />
        <meshBasicMaterial color="#7fe3ff" toneMapped={false} />
      </mesh>
      {/* head with a visor band */}
      <mesh position={[0, 0.16, 0]} castShadow>
        <sphereGeometry args={[0.06, 20, 16]} />
        <meshStandardMaterial color={TRIM} metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.165, 0.035]}>
        <boxGeometry args={[0.085, 0.022, 0.05]} />
        <meshBasicMaterial color="#7fe3ff" toneMapped={false} />
      </mesh>
      {/* arms */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.085 * s, 0.01, 0]} rotation-z={0.35 * s} castShadow>
          <capsuleGeometry args={[0.018, 0.07, 4, 8]} />
          <meshStandardMaterial color={TRIM} metalness={0.4} roughness={0.35} />
        </mesh>
      ))}
      {/* boots and their flames */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[0.032 * s, -0.12, 0]} castShadow>
          <cylinderGeometry args={[0.024, 0.03, 0.05, 12]} />
          <meshStandardMaterial color={TRIM} metalness={0.5} roughness={0.3} />
        </mesh>
      ))}
      <group ref={flames} position={[0, -0.15, 0]}>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.032 * s, -0.035, 0]} rotation-x={Math.PI}>
            <coneGeometry args={[0.022, 0.08, 10]} />
            <meshBasicMaterial color="#ffb347" transparent opacity={0.85} toneMapped={false} />
          </mesh>
        ))}
        <pointLight position={[0, -0.04, 0]} color="#ff9a3c" intensity={0.35} distance={0.9} />
      </group>
    </group>
  );
}

export function Climber({ still }: { still: boolean }) {
  const root = useRef<THREE.Group>(null);
  const thread = useRef<THREE.Mesh>(null);
  const TOP = 4.2;

  useFrame(({ clock }) => {
    const g = root.current;
    if (!g) return;
    const t = clock.elapsedTime;
    const y = still ? 1.55 : 1.55 + Math.sin(t * 0.55) * 0.3;
    g.position.set(-0.95, y, -0.15);
    g.rotation.z = still ? 0 : Math.sin(t * 1.1) * 0.12;
    g.rotation.y = still ? 0.3 : Math.sin(t * 0.4) * 0.5;
    const th = thread.current;
    if (th) {
      const len = TOP - (y + 0.12);
      th.scale.set(1, len, 1);
      th.position.set(-0.95, y + 0.12 + len / 2, -0.15);
    }
  });

  return (
    <>
      <mesh ref={thread}>
        <cylinderGeometry args={[0.0025, 0.0025, 1, 6]} />
        <meshBasicMaterial color="#cfe0f5" transparent opacity={0.7} />
      </mesh>
      <group ref={root}>
        {/* head with goggles */}
        <mesh position={[0, 0.07, 0]} castShadow>
          <sphereGeometry args={[0.045, 18, 14]} />
          <meshStandardMaterial color="#e9c9a3" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.1, 0]} castShadow>
          <sphereGeometry args={[0.047, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2.4]} />
          <meshStandardMaterial color="#163457" roughness={0.6} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.018 * s, 0.075, 0.038]} rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.013, 0.005, 8, 16]} />
            <meshStandardMaterial color="#26303c" metalness={0.6} roughness={0.3} />
          </mesh>
        ))}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.018 * s, 0.075, 0.04]}>
            <circleGeometry args={[0.011, 14]} />
            <meshBasicMaterial color="#8cf0ff" toneMapped={false} />
          </mesh>
        ))}
        {/* body in a drafting-blue suit */}
        <mesh position={[0, -0.04, 0]} castShadow>
          <capsuleGeometry args={[0.04, 0.08, 4, 12]} />
          <meshStandardMaterial color="#1f5fd1" roughness={0.55} />
        </mesh>
        {/* one arm up on the thread, one holding a pencil out */}
        <mesh position={[0.012, 0.09, 0]} rotation-z={-0.15} castShadow>
          <capsuleGeometry args={[0.012, 0.08, 4, 8]} />
          <meshStandardMaterial color="#1f5fd1" roughness={0.55} />
        </mesh>
        <mesh position={[0.06, -0.03, 0.02]} rotation-z={1.1} castShadow>
          <capsuleGeometry args={[0.012, 0.07, 4, 8]} />
          <meshStandardMaterial color="#1f5fd1" roughness={0.55} />
        </mesh>
        <mesh position={[0.11, -0.01, 0.03]} rotation-z={0.3} castShadow>
          <cylinderGeometry args={[0.006, 0.006, 0.1, 6]} />
          <meshStandardMaterial color="#f2c14e" roughness={0.6} />
        </mesh>
        {/* legs */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[0.02 * s, -0.13, 0]} rotation-z={0.1 * s} castShadow>
            <capsuleGeometry args={[0.014, 0.07, 4, 8]} />
            <meshStandardMaterial color="#163457" roughness={0.6} />
          </mesh>
        ))}
      </group>
    </>
  );
}
