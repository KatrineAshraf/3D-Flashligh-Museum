import { useRef, useState, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface GalleryRoomProps {
  onDoorToggle?: (isOpen: boolean) => void
}

export function GalleryRoom({ onDoorToggle }: GalleryRoomProps) {
  const roomWidth = 20
  const roomDepth = 10
  const roomHeight = 5
  const [doorOpen, setDoorOpen] = useState(false)
  const [hoveredDoor, setHoveredDoor] = useState(false)
  const doorRef = useRef<THREE.Group>(null)
  const { camera, raycaster, mouse } = useThree()

  // Handle X key for door interaction
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'KeyX' && hoveredDoor) {
        setDoorOpen(!doorOpen)
        if (onDoorToggle) {
          onDoorToggle(!doorOpen)
        }
      }
    }

    document.addEventListener('keydown', handleKeyPress)
    return () => document.removeEventListener('keydown', handleKeyPress)
  }, [hoveredDoor, doorOpen, onDoorToggle])

  useFrame(() => {
    if (!doorRef.current || !raycaster || !raycaster.ray) return

    // Raycast to check if looking at door
    raycaster.setFromCamera(mouse, camera)
    
    // Double check raycaster.ray is still available after setFromCamera
    if (!raycaster.ray) return
    
    const doorBox = new THREE.Box3()
    doorBox.setFromCenterAndSize(new THREE.Vector3(0, 2.5, 5), new THREE.Vector3(3, 5, 0.2))
    
    const intersects = raycaster.ray.intersectBox(doorBox, new THREE.Vector3())
    if (intersects) {
      setHoveredDoor(true)
      document.body.style.cursor = 'pointer'
    } else {
      setHoveredDoor(false)
      document.body.style.cursor = 'auto'
    }
  })

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[roomWidth, roomDepth]} />
        <meshStandardMaterial 
          color="#4a4a4a" 
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Ceiling */}
      <mesh position={[0, roomHeight - 1, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[roomWidth, roomDepth]} />
        <meshStandardMaterial 
          color="#ffffff" 
          roughness={0.1}
          metalness={0.05}
        />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, roomHeight / 2 - 1, -roomDepth / 2]} castShadow receiveShadow>
        <planeGeometry args={[roomWidth, roomHeight]} />
        <meshStandardMaterial 
          color="#ffffff" 
          roughness={0.3}
          metalness={0.05}
        />
      </mesh>

      {/* Front Wall with Door */}
      <group>
        {/* Left wall section */}
        <mesh position={[-3, roomHeight / 2 - 1, roomDepth / 2]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
          <planeGeometry args={[7, roomHeight]} />
          <meshStandardMaterial 
            color="#ffffff" 
            roughness={0.3}
            metalness={0.05}
          />
        </mesh>
        
        {/* Right wall section */}
        <mesh position={[3, roomHeight / 2 - 1, roomDepth / 2]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
          <planeGeometry args={[7, roomHeight]} />
          <meshStandardMaterial 
            color="#ffffff" 
            roughness={0.3}
            metalness={0.05}
          />
        </mesh>
        
        {/* Door frame and door */}
        <group ref={doorRef}>
          {/* Door frame - positioned at the wall */}
          <mesh position={[0, roomHeight / 2 - 1, roomDepth / 2]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
            <planeGeometry args={[6, roomHeight]} />
            <meshStandardMaterial 
              color="#8B4513" 
              roughness={0.8}
              metalness={0.1}
            />
          </mesh>
          
          {/* Door - positioned at the wall with proper opening animation */}
          <group position={[0, 0, 0]} rotation={[0, doorOpen ? -Math.PI / 2 : 0, 0]}>
            <mesh position={[0, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[2.8, 4.8, 0.1]} />
              <meshStandardMaterial 
                color={hoveredDoor ? "#8B4513" : "#654321"}
                roughness={0.9}
                metalness={0.1}
              />
            </mesh>
            
            {/* Door handle */}
            <mesh position={[1.2, 0, 0.06]} castShadow>
              <sphereGeometry args={[0.05, 8, 6]} />
              <meshStandardMaterial 
                color="#FFD700" 
                roughness={0.2}
                metalness={0.8}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* Left Wall */}
      <mesh position={[-roomWidth / 2, roomHeight / 2 - 1, 0]} rotation={[0, Math.PI / 2, 0]} castShadow receiveShadow>
        <planeGeometry args={[roomDepth, roomHeight]} />
        <meshStandardMaterial 
          color="#ffffff" 
          roughness={0.3}
          metalness={0.05}
        />
      </mesh>

      {/* Right Wall */}
      <mesh position={[roomWidth / 2, roomHeight / 2 - 1, 0]} rotation={[0, -Math.PI / 2, 0]} castShadow receiveShadow>
        <planeGeometry args={[roomDepth, roomHeight]} />
        <meshStandardMaterial 
          color="#ffffff" 
          roughness={0.3}
          metalness={0.05}
        />
      </mesh>
    </group>
  )
}