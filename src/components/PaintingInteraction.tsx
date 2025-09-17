import { useEffect, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import type { Painting } from './PaintingCollection'
import * as THREE from 'three'

interface PaintingInteractionProps {
  paintings: Painting[]
  inventory: Painting[]
  onPaintingFound: (painting: Painting) => void
  onPaintingHang: (paintingId: string, framePosition: [number, number, number]) => void
}

export function PaintingInteraction({ 
  paintings, 
  inventory, 
  onPaintingFound, 
  onPaintingHang 
}: PaintingInteractionProps) {
  const { camera, raycaster, mouse } = useThree()
  const [hoveredPainting, setHoveredPainting] = useState<string | null>(null)
  const [hoveredFrame, setHoveredFrame] = useState<string | null>(null)

  // Handle X key press for interactions
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'KeyX') {
        if (hoveredPainting) {
          const painting = paintings.find(p => p.id === hoveredPainting)
          if (painting && !painting.found) {
            onPaintingFound(painting)
          }
        } else if (hoveredFrame && inventory.length > 0) {
          // Hang the first painting in inventory
          const paintingToHang = inventory[0]
          const framePosition = getFramePosition(hoveredFrame)
          if (framePosition) {
            onPaintingHang(paintingToHang.id, framePosition)
          }
        }
      }
    }

    document.addEventListener('keydown', handleKeyPress)
    return () => document.removeEventListener('keydown', handleKeyPress)
  }, [hoveredPainting, hoveredFrame, inventory, paintings, onPaintingFound, onPaintingHang])

  useFrame(() => {
    // Check if raycaster is ready and has ray property
    if (!raycaster || !raycaster.ray) return
    
    // Raycast from camera to detect paintings and frames
    raycaster.setFromCamera(mouse, camera)
    
    // Double check raycaster.ray is still available after setFromCamera
    if (!raycaster.ray) return
    
    // Check for painting interactions
    let foundHoveredPainting = false
    paintings.forEach(painting => {
      if (!painting.found && raycaster.ray) {
        // Create a simple bounding box for raycasting
        const box = new THREE.Box3()
        const size = new THREE.Vector3(painting.size[0], painting.size[1], 0.1)
        const center = new THREE.Vector3(...painting.position)
        box.setFromCenterAndSize(center, size)
        
        // Check if ray intersects with the bounding box
        const intersects = raycaster.ray.intersectBox(box, new THREE.Vector3())
        if (intersects) {
          setHoveredPainting(painting.id)
          foundHoveredPainting = true
        }
      }
    })

    if (!foundHoveredPainting && hoveredPainting) {
      setHoveredPainting(null)
    }

    // Check for frame interactions (for hanging paintings)
    const framePositions = [
      { id: 'frame-1', position: [-6, 1.5, -4.99] },
      { id: 'frame-2', position: [-2, 1.5, -4.99] },
      { id: 'frame-3', position: [2, 1.5, -4.99] },
      { id: 'frame-4', position: [6, 1.5, -4.99] },
      { id: 'frame-5', position: [-9.99, 1.5, -2] },
      { id: 'frame-6', position: [-9.99, 1.5, 2] },
      { id: 'frame-7', position: [9.99, 1.5, -2] },
      { id: 'frame-8', position: [9.99, 1.5, 2] },
      { id: 'frame-9', position: [-4, 1.5, 4.99] },
      { id: 'frame-10', position: [0, 1.5, 4.99] },
      { id: 'frame-11', position: [4, 1.5, 4.99] }
    ]

    let foundHoveredFrame = false
    framePositions.forEach(frame => {
      if (raycaster.ray) {
        const box = new THREE.Box3()
        const size = new THREE.Vector3(2, 2.5, 0.1)
        const center = new THREE.Vector3(...frame.position)
        box.setFromCenterAndSize(center, size)
        
        const intersects = raycaster.ray.intersectBox(box, new THREE.Vector3())
        if (intersects) {
          setHoveredFrame(frame.id)
          foundHoveredFrame = true
        }
      }
    })

    if (!foundHoveredFrame && hoveredFrame) {
      setHoveredFrame(null)
    }
  })

  const getFramePosition = (frameId: string): [number, number, number] | null => {
    const framePositions: { [key: string]: [number, number, number] } = {
      'frame-1': [-6, 1.5, -4.99],
      'frame-2': [-2, 1.5, -4.99],
      'frame-3': [2, 1.5, -4.99],
      'frame-4': [6, 1.5, -4.99],
      'frame-5': [-9.99, 1.5, -2],
      'frame-6': [-9.99, 1.5, 2],
      'frame-7': [9.99, 1.5, -2],
      'frame-8': [9.99, 1.5, 2],
      'frame-9': [-4, 1.5, 4.99],
      'frame-10': [0, 1.5, 4.99],
      'frame-11': [4, 1.5, 4.99]
    }
    return framePositions[frameId] || null
  }

  return (
    <group>
      {/* Visual feedback for hovered items */}
      {hoveredPainting && (
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[0.5, 0.5]} />
          <meshBasicMaterial color="#00ff00" transparent opacity={0.5} />
        </mesh>
      )}

      {hoveredFrame && inventory.length > 0 && (
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[0.5, 0.5]} />
          <meshBasicMaterial color="#ffff00" transparent opacity={0.5} />
        </mesh>
      )}
    </group>
  )
}
