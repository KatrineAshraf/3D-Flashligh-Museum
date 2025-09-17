import type { Painting } from './PaintingCollection'
import * as THREE from 'three'

interface OutdoorAreaProps {
  paintings: Painting[]
}

export function OutdoorArea({ paintings }: OutdoorAreaProps) {
  return (
    <group>
      {/* Realistic Ground with Texture Variation */}
      <mesh position={[0, -1.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial 
          color="#2d5016" 
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Realistic Terrain with Height Variation - Spread out around gallery */}
      {[...Array(25)].map((_, i) => {
        // Spread terrain around the gallery, avoiding the immediate area
        let x, z
        do {
          x = (Math.random() - 0.5) * 300
          z = (Math.random() - 0.5) * 300
        } while (Math.abs(x) < 15 && Math.abs(z) < 15) // Avoid gallery area
        
        const height = Math.random() * 3 + 1
        const width = Math.random() * 6 + 3
        
        return (
          <mesh
            key={`hill-${i}`}
            position={[x, height - 1, z]}
            castShadow
            receiveShadow
          >
            <sphereGeometry args={[width, 12, 8]} />
            <meshStandardMaterial 
              color={new THREE.Color().setHSL(0.25, 0.6, 0.3 + Math.random() * 0.2)}
              roughness={0.9}
              metalness={0.05}
            />
          </mesh>
        )
      })}

      {/* Realistic Forest with Variety - Spread out around gallery */}
      {[...Array(50)].map((_, i) => {
        // Spread trees around the gallery, avoiding the immediate area
        let x, z
        do {
          x = (Math.random() - 0.5) * 250
          z = (Math.random() - 0.5) * 250
        } while (Math.abs(x) < 20 && Math.abs(z) < 20) // Avoid gallery area
        
        const treeHeight = Math.random() * 6 + 3
        const trunkHeight = treeHeight * 0.6
        const trunkRadius = 0.1 + Math.random() * 0.15
        const canopyRadius = 1.5 + Math.random() * 2
        
        return (
          <group key={`tree-${i}`} position={[x, -1, z]}>
            {/* Trunk with realistic bark texture */}
            <mesh castShadow receiveShadow position={[0, trunkHeight / 2, 0]}>
              <cylinderGeometry args={[trunkRadius, trunkRadius * 1.2, trunkHeight, 8]} />
              <meshStandardMaterial 
                color="#654321"
                roughness={0.9}
                metalness={0.1}
              />
            </mesh>
            
            {/* Canopy with multiple layers */}
            <mesh castShadow receiveShadow position={[0, trunkHeight + canopyRadius * 0.3, 0]}>
              <sphereGeometry args={[canopyRadius, 8, 6]} />
              <meshStandardMaterial 
                color={new THREE.Color().setHSL(0.25, 0.7, 0.3 + Math.random() * 0.2)}
                roughness={0.8}
                metalness={0.05}
              />
            </mesh>
            
            {/* Secondary canopy layer for depth */}
            <mesh castShadow receiveShadow position={[0, trunkHeight + canopyRadius * 0.7, 0]}>
              <sphereGeometry args={[canopyRadius * 0.7, 6, 4]} />
              <meshStandardMaterial 
                color={new THREE.Color().setHSL(0.25, 0.8, 0.4 + Math.random() * 0.2)}
                roughness={0.7}
                metalness={0.05}
              />
            </mesh>
          </group>
        )
      })}

      {/* Realistic Rock Formations - Spread out around gallery */}
      {[...Array(30)].map((_, i) => {
        // Spread rocks around the gallery, avoiding the immediate area
        let x, z
        do {
          x = (Math.random() - 0.5) * 200
          z = (Math.random() - 0.5) * 200
        } while (Math.abs(x) < 25 && Math.abs(z) < 25) // Avoid gallery area
        
        const scale = 0.8 + Math.random() * 2
        
        return (
          <mesh
            key={`rock-${i}`}
            position={[x, scale * 0.5 - 1, z]}
            rotation={[Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI]}
            castShadow
            receiveShadow
          >
            <dodecahedronGeometry args={[scale, 0]} />
            <meshStandardMaterial 
              color="#696969"
              roughness={0.9}
              metalness={0.1}
            />
          </mesh>
        )
      })}

      {/* Realistic Water Feature */}
      <mesh position={[15, -0.8, 20]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[3, 16]} />
        <meshStandardMaterial 
          color="#4682B4"
          transparent
          opacity={0.8}
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>

      {/* Fountain in the center */}
      <group position={[15, -1, 20]}>
        <mesh castShadow receiveShadow position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.3, 0.5, 1, 12]} />
          <meshStandardMaterial 
            color="#C0C0C0"
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.1, 8, 6]} />
          <meshStandardMaterial 
            color="#FFD700"
            emissive="#FFD700"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>

      {/* Ancient Ruins */}
      <group position={[30, -1, 15]}>
        <mesh castShadow receiveShadow position={[0, 1, 0]}>
          <boxGeometry args={[4, 2, 1]} />
          <meshStandardMaterial 
            color="#8B7355"
            roughness={0.9}
            metalness={0.1}
          />
        </mesh>
        <mesh castShadow receiveShadow position={[2, 0.5, 0]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial 
            color="#A0522D"
            roughness={0.8}
            metalness={0.05}
          />
        </mesh>
        <mesh castShadow receiveShadow position={[-1, 0.3, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.6, 8]} />
          <meshStandardMaterial 
            color="#696969"
            roughness={0.9}
            metalness={0.1}
          />
        </mesh>
      </group>

      {/* Garden Area with Flowers */}
      <group position={[20, -1, -10]}>
        {[...Array(15)].map((_, i) => {
          const x = (Math.random() - 0.5) * 8
          const z = (Math.random() - 0.5) * 8
          const height = 0.3 + Math.random() * 0.4
          
          return (
            <group key={`flower-${i}`} position={[x, 0, z]}>
              <mesh castShadow position={[0, height / 2, 0]}>
                <cylinderGeometry args={[0.02, 0.02, height, 6]} />
                <meshStandardMaterial color="#228B22" />
              </mesh>
              <mesh position={[0, height, 0]}>
                <sphereGeometry args={[0.15, 6, 4]} />
                <meshStandardMaterial 
                  color={['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'][i % 5]}
                  emissive={['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'][i % 5]}
                  emissiveIntensity={0.1}
                />
              </mesh>
            </group>
          )
        })}
      </group>

      {/* Hidden paintings in realistic locations */}
      {paintings.map(painting => (
        !painting.found && (
          <group key={painting.id} position={painting.position}>
            {/* Painting with realistic frame */}
            <mesh position={[0, 0, 0.1]} castShadow receiveShadow>
              <boxGeometry args={[painting.size[0] + 0.1, painting.size[1] + 0.1, 0.05]} />
              <meshStandardMaterial 
                color="#8B4513"
                roughness={0.8}
                metalness={0.1}
              />
            </mesh>
            <mesh position={[0, 0, 0.15]} castShadow receiveShadow>
              <planeGeometry args={painting.size} />
              <meshStandardMaterial 
                color={painting.color}
                emissive={painting.color}
                emissiveIntensity={0.1}
                roughness={0.3}
                metalness={0.1}
              />
            </mesh>
          </group>
        )
      ))}

      {/* Realistic Lighting Setup */}
      <ambientLight intensity={0.05} />
      <directionalLight
        position={[20, 15, 10]}
        intensity={0.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.1}
        shadow-camera-far={150}
        shadow-camera-left={-75}
        shadow-camera-right={75}
        shadow-camera-top={75}
        shadow-camera-bottom={-75}
      />
      
      {/* Atmospheric lighting */}
      <hemisphereLight
        args={["#87CEEB", "#2d5016"]}
        intensity={0.3}
      />
    </group>
  )
}