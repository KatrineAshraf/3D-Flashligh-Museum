export function GalleryRoom() {
  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#666666" />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, 4, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#f0f0f0" />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 1.5, -5]} castShadow receiveShadow>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Front Wall */}
      <mesh position={[0, 1.5, 5]} castShadow receiveShadow>
        <planeGeometry args={[20, 5]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-10, 1.5, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Right Wall */}
      <mesh position={[10, 1.5, 0]} rotation={[0, -Math.PI / 2, 0]} castShadow receiveShadow>
        <planeGeometry args={[10, 5]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}
