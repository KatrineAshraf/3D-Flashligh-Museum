// Import these when you need to load textures:
// import { useLoader } from '@react-three/fiber'
// import { TextureLoader } from 'three'

export function Frames() {
  // ========================================
  // TEXTURE LOADING INSTRUCTIONS
  // ========================================
  // 
  // To add your own painting textures:
  // 
  // 1. Import the texture loader:
  //    import { useLoader } from '@react-three/fiber'
  //    import { TextureLoader } from 'three'
  //
  // 2. Load your texture (replace 'path/to/your/painting.jpg'):
  //    const paintingTexture = useLoader(TextureLoader, 'path/to/your/painting.jpg')
  //
  // 3. Replace the placeholder material in the painting plane:
  //    <meshStandardMaterial map={paintingTexture} />
  //
  // 4. For multiple paintings, create separate texture loaders:
  //    const painting1Texture = useLoader(TextureLoader, 'path/to/painting1.jpg')
  //    const painting2Texture = useLoader(TextureLoader, 'path/to/painting2.jpg')
  //    etc.
  //
  // 5. Place your image files in the public/ folder and reference them as:
  //    '/paintings/your-painting.jpg'
  //
  // ========================================

  // Frame component for individual paintings
  const Frame = ({ position, rotation, size = [2, 2.5] }: { 
    position: [number, number, number], 
    rotation: [number, number, number], 
    size?: [number, number] 
  }) => {
    return (
      <group position={position} rotation={rotation}>
        {/* Frame border - outer frame */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[size[0] + 0.2, size[1] + 0.2, 0.1]} />
          <meshStandardMaterial color="#8B4513" />
        </mesh>
        
        {/* Frame border - inner frame */}
        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[size[0] + 0.1, size[1] + 0.1, 0.05]} />
          <meshStandardMaterial color="#D2691E" />
        </mesh>
        
        {/* Painting placeholder - THIS IS WHERE YOU ADD YOUR TEXTURE */}
        <mesh position={[0, 0, 0.11]}>
          <planeGeometry args={[size[0], size[1]]} />
          {/* REPLACE THIS LINE WITH YOUR TEXTURE: */}
          <meshStandardMaterial color="#f0f0f0" />
          {/* EXAMPLE WITH TEXTURE: */}
          {/* <meshStandardMaterial map={paintingTexture} /> */}
        </mesh>
      </group>
    )
  }

  return (
    <group>
      {/* Back Wall Paintings */}
      <Frame position={[-6, 1.5, -4.99]} rotation={[0, 0, 0]} size={[2, 2.5]} />
      <Frame position={[-2, 1.5, -4.99]} rotation={[0, 0, 0]} size={[2, 2.5]} />
      <Frame position={[2, 1.5, -4.99]} rotation={[0, 0, 0]} size={[2, 2.5]} />
      <Frame position={[6, 1.5, -4.99]} rotation={[0, 0, 0]} size={[2, 2.5]} />
      
      {/* Left Wall Paintings */}
      <Frame position={[-9.99, 1.5, -2]} rotation={[0, Math.PI / 2, 0]} size={[1.5, 2]} />
      <Frame position={[-9.99, 1.5, 2]} rotation={[0, Math.PI / 2, 0]} size={[1.5, 2]} />
      
      {/* Right Wall Paintings */}
      <Frame position={[9.99, 1.5, -2]} rotation={[0, -Math.PI / 2, 0]} size={[1.5, 2]} />
      <Frame position={[9.99, 1.5, 2]} rotation={[0, -Math.PI / 2, 0]} size={[1.5, 2]} />
      
      {/* Front Wall Paintings */}
      <Frame position={[-4, 1.5, 4.99]} rotation={[0, Math.PI, 0]} size={[2, 2.5]} />
      <Frame position={[0, 1.5, 4.99]} rotation={[0, Math.PI, 0]} size={[2, 2.5]} />
      <Frame position={[4, 1.5, 4.99]} rotation={[0, Math.PI, 0]} size={[2, 2.5]} />
    </group>
  )
}
