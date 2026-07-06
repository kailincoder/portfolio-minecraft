"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Lighting from "./Lighting";
import Ground from "./Ground";
import Block from "@/components/blocks/Block";
import { blockLayout } from "@/data/worldLayout";

export default function World() {
  return (
    <Canvas
      camera={{ position: [15,0,20], fov: 50, near: 0.1, far: 1000 }}
      shadows={false}
      className="h-full w-full"
    >
      <Suspense fallback={null}>
        <Lighting />
        <Ground />
        {blockLayout.map((block) => (
          <Block key={block.id} position={block.position} color={block.color} />
        ))}
      </Suspense>
    </Canvas>
  );
}
