import { Painting } from './PaintingCollection'

interface OutdoorAreaProps {
  paintings: Painting[]
  onPaintingFound: (painting: Painting) => void
}

export function OutdoorArea({ paintings, onPaintingFound }: OutdoorAreaProps) {
  return (
    <group>
      {/* Ground for outdoor area */}
      <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#2d5016" />
      </mesh>

      {/* Trees and vegetation */}
      {Array.from({ length: 20 }, (_, i) => (
        <mesh
          key={`tree-${i}`}
          position={[
            (Math.random() - 0.5) * 80,
            0,
            (Math.random() - 0.5) * 80
          ]}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[0.5, 1, 4, 8]} />
          <meshStandardMaterial color="#4a5d23" />
        </mesh>
      ))}

      {/* Rocks and obstacles */}
      {Array.from({ length: 15 }, (_, i) => (
        <mesh
          key={`rock-${i}`}
          position={[
            (Math.random() - 0.5) * 60,
            Math.random() * 0.5,
            (Math.random() - 0.5) * 60
          ]}
          castShadow
          receiveShadow
        >
          <sphereGeometry args={[Math.random() * 0.8 + 0.3, 8, 6]} />
          <meshStandardMaterial color="#6b6b6b" />
        </mesh>
      ))}

      {/* Fountain in the center */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2, 2, 1, 16]} />
          <meshStandardMaterial color="#8b9dc3" />
        </mesh>
        <mesh position={[0, 1.5, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 2, 8]} />
          <meshStandardMaterial color="#a8c8ec" />
        </mesh>
      </group>

      {/* Ruins area */}
      <group position={[25, 0, 10]}>
        <mesh position={[0, 1, 0]} castShadow receiveShadow>
          <boxGeometry args={[3, 2, 0.5]} />
          <meshStandardMaterial color="#8b7355" />
        </mesh>
        <mesh position={[2, 0.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#8b7355" />
        </mesh>
      </group>

      {/* Garden area */}
      <group position={[15, 0, -8]}>
        {Array.from({ length: 10 }, (_, i) => (
          <mesh
            key={`flower-${i}`}
            position={[
              (Math.random() - 0.5) * 6,
              0.2,
              (Math.random() - 0.5) * 6
            ]}
            castShadow
          >
            <sphereGeometry args={[0.2, 8, 6]} />
            <meshStandardMaterial color={['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'][i % 4]} />
          </mesh>
        ))}
      </group>

      {/* Hidden paintings in the environment */}
      {paintings.map(painting => (
        !painting.found && (
          <group key={painting.id} position={painting.position}>
            {/* Glowing effect around hidden paintings */}
            <mesh position={[0, 0, 0.1]}>
              <planeGeometry args={[painting.size[0] + 0.5, painting.size[1] + 0.5]} />
              <meshBasicMaterial 
                color={painting.color} 
                transparent 
                opacity={0.3}
              />
            </mesh>
            
            {/* The actual painting */}
            <mesh position={[0, 0, 0.2]} castShadow receiveShadow>
              <planeGeometry args={painting.size} />
              <meshStandardMaterial 
                color={painting.color}
                emissive={painting.color}
                emissiveIntensity={0.2}
              />
            </mesh>

            {/* Floating particles around the painting */}
            {Array.from({ length: 8 }, (_, i) => (
              <mesh
                key={`particle-${i}`}
                position={[
                  Math.cos(i * Math.PI / 4) * 2,
                  Math.sin(i * Math.PI / 4) * 2,
                  0.3
                ]}
              >
                <sphereGeometry args={[0.05, 4, 4]} />
                <meshBasicMaterial 
                  color={painting.color}
                  transparent
                  opacity={0.6}
                />
              </mesh>
            ))}
          </group>
        )
      ))}

      {/* Ambient lighting for outdoor area */}
      <ambientLight intensity={0.1} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.3}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
    </group>
  )
}
