"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Edges,
  Line,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import * as THREE from "three";

// Textura técnica de retícula arquitectónica (mullions + losas + brillos de cristal)
function useCadFacadeTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext("2d")!;

    // Vidrio arquitectónico gris-azulado oscuro con profundidad
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#0c1829");
    grad.addColorStop(0.5, "#11223a");
    grad.addColorStop(1, "#091220");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Reflejos diagonales sutiles de cristal tipo render arquitectónico
    ctx.save();
    ctx.fillStyle = "rgba(186, 230, 253, 0.05)";
    ctx.beginPath();
    ctx.moveTo(0, 120);
    ctx.lineTo(512, 0);
    ctx.lineTo(512, 160);
    ctx.lineTo(0, 280);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, 560);
    ctx.lineTo(512, 420);
    ctx.lineTo(512, 540);
    ctx.lineTo(0, 680);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    const floors = 16;
    const bays = 8;
    const floorH = canvas.height / floors;
    const bayW = canvas.width / bays;

    // Variación sutil de iluminación interior por oficina (realismo arquitectónico)
    for (let f = 0; f < floors; f++) {
      for (let b = 0; b < bays; b++) {
        const seed = Math.sin(f * 31.7 + b * 17.3) * 10000;
        const r = seed - Math.floor(seed);

        if (r > 0.72) {
          ctx.fillStyle = "rgba(224, 242, 254, 0.14)";
          ctx.fillRect(b * bayW + 2, f * floorH + 6, bayW - 4, floorH - 10);
        } else if (r < 0.16) {
          ctx.fillStyle = "rgba(56, 189, 248, 0.09)";
          ctx.fillRect(b * bayW + 2, f * floorH + 6, bayW - 4, floorH - 10);
        }
      }
    }

    // Forjados horizontales (líneas de piso tipo plano técnico)
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    for (let f = 0; f <= floors; f++) {
      const y = f * floorH;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Montantes verticales (mullions de carpintería metálica)
    ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
    ctx.lineWidth = 1.5;
    for (let b = 0; b <= bays; b++) {
      const x = b * bayW;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 8;
    return tex;
  }, []);
}

// Líneas de cota y ejes constructivos estilo AutoCAD en el espacio 3D
function CadAnnotations() {
  const baseY = -2.1;

  // Ejes constructivos en planta (X y Z)
  const xAxes = [-1.4, -0.7, 0, 0.7, 1.4];
  const zAxes = [-1.4, -0.7, 0, 0.7, 1.4];

  return (
    <group>
      {/* Grilla de implantación CAD en el plano base */}
      <gridHelper
        args={[6.4, 16, "#38bdf8", "#1e293b"]}
        position={[0, baseY - 0.01, 0]}
      />

      {/* Ejes estructurales prolongados */}
      {xAxes.map((x) => (
        <Line
          key={`ax-x-${x}`}
          points={[
            [x, baseY + 0.02, -2.2],
            [x, baseY + 0.02, 2.2],
          ]}
          color="#38bdf8"
          lineWidth={1}
          dashed
          dashSize={0.14}
          gapSize={0.08}
          transparent
          opacity={0.35}
        />
      ))}

      {zAxes.map((z) => (
        <Line
          key={`ax-z-${z}`}
          points={[
            [-2.2, baseY + 0.02, z],
            [2.2, baseY + 0.02, z],
          ]}
          color="#38bdf8"
          lineWidth={1}
          dashed
          dashSize={0.14}
          gapSize={0.08}
          transparent
          opacity={0.35}
        />
      ))}

      {/* Línea de cota vertical lateral (altura total del edificio) */}
      <Line
        points={[
          [1.85, baseY, 1.4],
          [1.85, 2.35, 1.4],
        ]}
        color="#7dd3fc"
        lineWidth={1.2}
        transparent
        opacity={0.75}
      />
      {/* Líneas de referencia horizontales de cota */}
      <Line
        points={[
          [1.2, baseY, 1.4],
          [2.0, baseY, 1.4],
        ]}
        color="#7dd3fc"
        lineWidth={1}
        transparent
        opacity={0.6}
      />
      <Line
        points={[
          [0.55, 2.35, 1.4],
          [2.0, 2.35, 1.4],
        ]}
        color="#7dd3fc"
        lineWidth={1}
        transparent
        opacity={0.6}
      />

      {/* Línea de cota en planta (ancho de fachada) */}
      <Line
        points={[
          [-1.3, baseY, 1.95],
          [1.3, baseY, 1.95],
        ]}
        color="#7dd3fc"
        lineWidth={1.2}
        transparent
        opacity={0.75}
      />
      <Line
        points={[
          [-1.3, baseY, 1.3],
          [-1.3, baseY, 2.1],
        ]}
        color="#7dd3fc"
        lineWidth={1}
        transparent
        opacity={0.6}
      />
      <Line
        points={[
          [1.3, baseY, 1.3],
          [1.3, baseY, 2.1],
        ]}
        color="#7dd3fc"
        lineWidth={1}
        transparent
        opacity={0.6}
      />
    </group>
  );
}

function ArchitecturalTower() {
  const modelRef = useRef<THREE.Group>(null);
  const facadeTex = useCadFacadeTexture();

  // Posiciones de columnas estructurales perimetrales y losas intermedias
  const slabHeights = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i <= 14; i++) {
      arr.push(-1.55 + i * 0.25);
    }
    return arr;
  }, []);

  const columnCoords = useMemo(
    () => [
      [-1.15, -1.15],
      [0, -1.15],
      [1.15, -1.15],
      [-1.15, 0],
      [1.15, 0],
      [-1.15, 1.15],
      [0, 1.15],
      [1.15, 1.15],
    ],
    [],
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (modelRef.current) {
      // Rotación arquitectónica suave + respuesta sutil al cursor
      modelRef.current.rotation.y = THREE.MathUtils.lerp(
        modelRef.current.rotation.y,
        state.pointer.x * 0.55 + t * 0.14,
        0.04,
      );
    }
  });

  return (
    <Float speed={1.1} rotationIntensity={0.04} floatIntensity={0.25}>
      <group ref={modelRef} position={[0, -0.1, 0]}>
        {/* Anotaciones y cotas tipo AutoCAD */}
        <CadAnnotations />

        {/* Losa de cimentación / plataforma técnica */}
        <mesh position={[0, -1.95, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.8, 0.28, 2.8]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.65}
            roughness={0.35}
          />
          <Edges color="#94a3b8" threshold={15} />
        </mesh>

        {/* Podio inferior de doble altura (acceso / lobby) */}
        <mesh position={[0, -1.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.35, 0.92, 2.35]} />
          <meshPhysicalMaterial
            map={facadeTex}
            color="#93c5fd"
            metalness={0.35}
            roughness={0.18}
            clearcoat={0.85}
            clearcoatRoughness={0.12}
          />
          <Edges color="#38bdf8" threshold={20} />
        </mesh>

        {/* Cuerpo principal de la torre (fachada acristalada con perfilería) */}
        <mesh position={[0, 0.15, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.85, 2.1, 1.85]} />
          <meshPhysicalMaterial
            map={facadeTex}
            color="#bae6fd"
            metalness={0.4}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.1}
            reflectivity={0.9}
          />
          <Edges color="#7dd3fc" threshold={25} />
        </mesh>

        {/* Volumen retranqueado superior (penthouse / nivel técnico) */}
        <mesh position={[0, 1.48, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 0.58, 1.38]} />
          <meshPhysicalMaterial
            map={facadeTex}
            color="#e0f2fe"
            metalness={0.45}
            roughness={0.15}
            clearcoat={0.9}
          />
          <Edges color="#38bdf8" threshold={20} />
        </mesh>

        {/* Losa de cubierta / coronamiento arquitectónico */}
        <mesh position={[0, 1.82, 0]} castShadow>
          <boxGeometry args={[1.52, 0.1, 1.52]} />
          <meshStandardMaterial
            color="#334155"
            metalness={0.75}
            roughness={0.25}
          />
          <Edges color="#cbd5e1" threshold={15} />
        </mesh>

        {/* Núcleo central estructural y de circulaciones verticales */}
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[0.65, 3.4, 0.65]} />
          <meshStandardMaterial
            color="#475569"
            metalness={0.7}
            roughness={0.3}
            transparent
            opacity={0.45}
          />
          <Edges color="#38bdf8" threshold={15} />
        </mesh>

        {/* Columnas estructurales perimetrales */}
        {columnCoords.map(([x, z], idx) => (
          <mesh key={idx} position={[x, -0.35, z]}>
            <boxGeometry args={[0.06, 2.95, 0.06]} />
            <meshStandardMaterial
              color="#cbd5e1"
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        ))}

        {/* Forjados / losas horizontales marcadas */}
        {slabHeights.map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]}>
            <boxGeometry args={[1.88, 0.02, 1.88]} />
            <meshStandardMaterial
              color="#7dd3fc"
              metalness={0.8}
              roughness={0.2}
              transparent
              opacity={0.35}
            />
          </mesh>
        ))}

        {/* Mástil / torre de telecomunicaciones y pararrayos */}
        <mesh position={[0, 2.25, 0]} castShadow>
          <cylinderGeometry args={[0.018, 0.045, 0.85, 16]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
        <mesh position={[0, 2.55, 0]}>
          <octahedronGeometry args={[0.07, 0]} />
          <meshStandardMaterial
            color="#f8fafc"
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </group>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div className="w-full h-full min-h-[460px] lg:min-h-[600px] cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        camera={{ position: [4.2, 2.4, 5.2], fov: 38 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
        }}
      >
        {/* Entorno de iluminación para reflejos realistas en vidrio y acero */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.2}
            position={[0, 8, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 10, 1]}
            color="#e0f2fe"
          />
          <Lightformer
            form="rect"
            intensity={1.8}
            position={[8, 4, 6]}
            rotation={[0, -Math.PI / 4, 0]}
            scale={[6, 8, 1]}
            color="#bae6fd"
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            position={[-8, 3, -5]}
            rotation={[0, (3 * Math.PI) / 4, 0]}
            scale={[6, 8, 1]}
            color="#38bdf8"
          />
        </Environment>
        <ambientLight intensity={0.45} />
        <directionalLight
          position={[7, 10, 7]}
          intensity={2.4}
          color="#f8fafc"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight
          position={[-6, 5, -5]}
          intensity={1.1}
          color="#7dd3fc"
        />

        <ArchitecturalTower />

        {/* Permite rotar libremente la maqueta arquitectónica con el mouse */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.25}
        />
      </Canvas>
    </div>
  );
}
