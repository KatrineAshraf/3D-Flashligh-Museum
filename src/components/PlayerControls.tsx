import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PointerLockControls } from '@react-three/drei'
import * as THREE from 'three'

const keys = {
  up: false,
  left: false,
  down: false,
  right: false,
}

export function PlayerControls() {
  const controlsRef = useRef<any>(null)
  const { camera } = useThree()

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'ArrowUp':
          keys.up = true
          break
        case 'ArrowLeft':
          keys.left = true
          break
        case 'ArrowDown':
          keys.down = true
          break
        case 'ArrowRight':
          keys.right = true
          break
      }
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'ArrowUp':
          keys.up = false
          break
        case 'ArrowLeft':
          keys.left = false
          break
        case 'ArrowDown':
          keys.down = false
          break
        case 'ArrowRight':
          keys.right = false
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

  useFrame(() => {
    if (!controlsRef.current) return

    const speed = 0.1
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

    if (keys.up) moveVector.add(direction)
    if (keys.down) moveVector.sub(direction)
    if (keys.left) moveVector.sub(right)
    if (keys.right) moveVector.add(right)

    // Apply movement with collision detection
    if (moveVector.length() > 0) {
      moveVector.normalize().multiplyScalar(speed)
      
      // Store current position
      const currentPosition = camera.position.clone()
      
      // Calculate new position
      const newPosition = currentPosition.clone().add(moveVector)
      
      // Expanded boundaries for scavenger hunt (allow exploration outside gallery)
      const worldWidth = 50
      const worldDepth = 50
      const wallBuffer = 0.5 // Distance from wall to prevent clipping
      
      // Check boundaries and constrain movement
      const constrainedX = Math.max(
        -worldWidth/2 + wallBuffer, 
        Math.min(worldWidth/2 - wallBuffer, newPosition.x)
      )
      const constrainedZ = Math.max(
        -worldDepth/2 + wallBuffer, 
        Math.min(worldDepth/2 - wallBuffer, newPosition.z)
      )
      
      // Apply constrained movement
      camera.position.set(constrainedX, currentPosition.y, constrainedZ)
    }
  })

  return <PointerLockControls ref={controlsRef} />
}
