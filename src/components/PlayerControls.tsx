import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import * as THREE from 'three'

const keys = {
  w: false,
  a: false,
  s: false,
  d: false,
}

export function PlayerControls() {
  const controlsRef = useRef<any>(null)
  const { camera } = useThree()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
          keys.w = true
          break
        case 'KeyA':
          keys.a = true
          break
        case 'KeyS':
          keys.s = true
          break
        case 'KeyD':
          keys.d = true
          break
      }
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
          keys.w = false
          break
        case 'KeyA':
          keys.a = false
          break
        case 'KeyS':
          keys.s = false
          break
        case 'KeyD':
          keys.d = false
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('keyup', handleKeyUp)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  useFrame((_, delta) => {
    if (!controlsRef.current) return

    // Use delta time for consistent movement speed
    const speed = 5.0 * delta
    const direction = new THREE.Vector3()
    const right = new THREE.Vector3()

    // Get camera direction (forward)
    camera.getWorldDirection(direction)
    direction.y = 0 // Keep movement on horizontal plane
    direction.normalize()

    // Get right vector
    right.crossVectors(direction, camera.up).normalize()

    // Calculate movement vector
    const moveVector = new THREE.Vector3()

    if (keys.w) moveVector.add(direction)
    if (keys.s) moveVector.sub(direction)
    if (keys.a) moveVector.sub(right)
    if (keys.d) moveVector.add(right)

    // Apply movement with collision detection
    if (moveVector.length() > 0) {
      moveVector.normalize().multiplyScalar(speed)
      
      // Store current position
      const currentPosition = camera.position.clone()
      
      // Calculate new position
      const newPosition = currentPosition.clone().add(moveVector)
      
      // Gallery boundaries (inside gallery)
      const galleryWidth = 20
      const galleryDepth = 10
      const wallBuffer = 0.5
      
      // Check if we're inside the gallery
      const isInsideGallery = Math.abs(currentPosition.x) < galleryWidth/2 && Math.abs(currentPosition.z) < galleryDepth/2
      
      if (isInsideGallery) {
        // Constrain to gallery boundaries
        const constrainedX = Math.max(
          -galleryWidth/2 + wallBuffer, 
          Math.min(galleryWidth/2 - wallBuffer, newPosition.x)
        )
        const constrainedZ = Math.max(
          -galleryDepth/2 + wallBuffer, 
          Math.min(galleryDepth/2 - wallBuffer, newPosition.z)
        )
        
        camera.position.set(constrainedX, currentPosition.y, constrainedZ)
      } else {
        // Outside gallery - allow free movement in larger area
        const worldWidth = 200
        const worldDepth = 200
        const constrainedX = Math.max(
          -worldWidth/2, 
          Math.min(worldWidth/2, newPosition.x)
        )
        const constrainedZ = Math.max(
          -worldDepth/2, 
          Math.min(worldDepth/2, newPosition.z)
        )
        
        camera.position.set(constrainedX, currentPosition.y, constrainedZ)
      }
    }
  })

  return <PointerLockControls ref={controlsRef} />
}
