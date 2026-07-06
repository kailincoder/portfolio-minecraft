interface BlockProps {
  position: [number, number, number];
  color: string;
}

export default function Block({ position, color }: BlockProps) {
  return (
    <mesh position={position}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
