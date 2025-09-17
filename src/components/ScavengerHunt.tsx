import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Painting, usePaintingCollection } from './PaintingCollection'
import * as THREE from 'three'

interface ScavengerHuntProps {
  onPaintingFound: (painting: Painting) => void
  onPaintingHang: (paintingId: string, framePosition: [number, number, number]) => void
}

export function ScavengerHunt({ onPaintingFound, onPaintingHang }: ScavengerHuntProps) {
  const { paintings, inventory } = usePaintingCollection()
  const { camera, raycaster, mouse } = useThree()
  const [hoveredPainting, setHoveredPainting] = useState<string | null>(null)
  const [hoveredFrame, setHoveredFrame] = useState<string | null>(null)

  useFrame(() => {
    // Raycast from camera to detect paintings and frames
    raycaster.setFromCamera(mouse, camera)
    
    // Check for painting interactions
    paintings.forEach(painting => {
      if (!painting.found) {
        const paintingMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(painting.size[0], painting.size[1]),
          new THREE.MeshBasicMaterial({ color: painting.color, transparent: true, opacity: 0.8 })
        )
        paintingMesh.position.set(...painting.position)
        paintingMesh.rotation.set(...painting.rotation)
        
        const intersects = raycaster.intersectObject(paintingMesh)
        if (intersects.length > 0) {
          setHoveredPainting(painting.id)
        } else if (hoveredPainting === painting.id) {
          setHoveredPainting(null)
        }
      }
    })

    // Check for frame interactions (for hanging paintings)
    const framePositions: Array<{ id: string, position: [number, number, number] }> = [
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

    framePositions.forEach(frame => {
      const frameMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2.5),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.1 })
      )
      frameMesh.position.set(...frame.position)
      
      const intersects = raycaster.intersectObject(frameMesh)
      if (intersects.length > 0) {
        setHoveredFrame(frame.id)
      } else if (hoveredFrame === frame.id) {
        setHoveredFrame(null)
      }
    })
  })

  const handleClick = () => {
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
      {/* Hidden interaction meshes for paintings */}
      {paintings.map(painting => (
        !painting.found && (
          <mesh
            key={painting.id}
            position={painting.position}
            rotation={painting.rotation}
            onClick={handleClick}
            onPointerOver={() => setHoveredPainting(painting.id)}
            onPointerOut={() => setHoveredPainting(null)}
          >
            <planeGeometry args={painting.size} />
            <meshBasicMaterial 
              color={painting.color} 
              transparent 
              opacity={0.6}
              visible={false}
            />
          </mesh>
        )
      ))}

      {/* Hidden interaction meshes for frames */}
      {framePositions.map(frame => (
        <mesh
          key={frame.id}
          position={frame.position}
          onClick={handleClick}
          onPointerOver={() => setHoveredFrame(frame.id)}
          onPointerOut={() => setHoveredFrame(null)}
        >
          <planeGeometry args={[2, 2.5]} />
          <meshBasicMaterial 
            transparent 
            opacity={0.1}
            visible={false}
          />
        </mesh>
      ))}
    </group>
  )
}
