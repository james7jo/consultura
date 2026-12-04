"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment, Float } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Building({
  position,
  height,
  color,
}: {
  position: [number, number, number];
  height: number;
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);

  // ventanas como textura procedural
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 128;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#0b1220";
    ctx.fillRect(0, 0, 64, 128);
    for (let y = 8; y < 128; y += 12) {
      for (let x = 6; x < 64; x += 14) {
        ctx.fillStyle = Math.random() > 0.4 ? "#ffd166" : "#1b2a41";
        ctx.fillRect(x, y, 8, 6);
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, Math.max(1, Math.floor(height / 2)));
    return tex;
  }, [height]);

  useFrame(({ clock }) => {
    if (ref.current) {
      // pequeño "respirar" para dar sensación viva
      ref.current.rotation.y =
        Math.sin(clock.elapsedTime * 0.3 + position[0]) * 0.05;
    }
  });

  return (
    <mesh ref={ref} position={position} castShadow receiveShadow>
      <boxGeometry args={[1.2, height, 1.2]} />
      <meshStandardMaterial
        map={texture}
        color={color}
        metalness={0.6}
        roughness={0.3}
        emissive={"#0a1a2f"}
        emissiveIntensity={0.6}
      />
    </mesh>
  );
}

function City() {
  const group = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.elapsedTime * 0.08;
    }
  });

  const buildings = useMemo(() => {
    const list: {
      pos: [number, number, number];
      h: number;
      c: string;
    }[] = [];
    const colors = ["#1e3a5f", "#2a4d69", "#3c6e91", "#1b2a41"];
    for (let i = 0; i < 40; i++) {
      const angle = (i / 40) * Math.PI * 2;
      const radius = 3 + Math.random() * 5;
      const h = 1 + Math.random() * 4;
      list.push({
        pos: [
          Math.cos(angle) * radius,
          h / 2 - 1,
          Math.sin(angle) * radius,
        ],
        h,
        c: colors[i % colors.length],
      });
    }
    return list;
  }, []);

  return (
    <group ref={group}>
      {/* piso */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <circleGeometry args={[12, 64]} />
        <meshStandardMaterial color="#050a14" metalness={0.9} roughness={0.2} />
      </mesh>

      {buildings.map((b, i) => (
        <Float key={i} speed={1} rotationIntensity={0} floatIntensity={0.1}>
          <Building position={b.pos} height={b.h} color={b.c} />
        </Float>
      ))}
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 4, 12], fov: 45 }}
        shadows
        dpr={[1, 2]}
      >
        <color attach="background" args={["#05070d"]} />
        <fog attach="fog" args={["#05070d", 10, 25]} />

        <ambientLight intensity={0.3} />
        <directionalLight
          position={[5, 10, 5]}
          intensity={1.2}
          castShadow
          color="#4cc9f0"
        />
        <pointLight position={[-5, 3, -5]} intensity={2} color="#f72585" />
        <pointLight position={[5, 3, 5]} intensity={1.5} color="#b5179e" />

        <City />
        <Environment preset="night" />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>
    </div>
  );
}