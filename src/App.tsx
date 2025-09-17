import { Canvas } from '@react-three/fiber'
import { Flashlight } from './components/Flashlight'
import { PlayerControls } from './components/PlayerControls'
import { GalleryRoom } from './components/GalleryRoom'
import { Frames } from './components/Frames'
import { OutdoorArea } from './components/OutdoorArea'
import { PaintingInteraction } from './components/PaintingInteraction'
import { ProgressUI } from './components/ProgressUI'
import { usePaintingCollection } from './components/PaintingCollection'
import type { Painting } from './components/PaintingCollection'
import { Suspense, useState } from 'react'

function Scene({ 
  flashlightOn, 
  onFlashlightChange, 
  paintings, 
  inventory,
  onPaintingFound, 
  onPaintingHang,
  doorOpen,
  onDoorToggle
}: { 
  flashlightOn: boolean, 
  onFlashlightChange: (isOn: boolean) => void,
  paintings: Painting[],
  inventory: Painting[],
  onPaintingFound: (painting: Painting) => void,
  onPaintingHang: (paintingId: string, framePosition: [number, number, number]) => void,
  doorOpen: boolean,
  onDoorToggle: (isOpen: boolean) => void
}) {
  return (
    <>
      {/* Ambient light that responds to flashlight state */}
      <ambientLight intensity={flashlightOn ? 0.0105 : 0} />
      
      {/* Flashlight attached to camera */}
      <Flashlight onStateChange={onFlashlightChange} />
      
      {/* Player controls */}
      <PlayerControls />
      
      {/* Gallery room structure with door system */}
      <GalleryRoom onDoorToggle={onDoorToggle} />
      
      {/* Outdoor exploration area - only render when door is open */}
      {doorOpen && <OutdoorArea paintings={paintings} />}
      
      {/* Painting frames with hanging system */}
      <Frames paintings={paintings} inventory={inventory} onPaintingHang={onPaintingHang} />
      
      {/* X key interaction system */}
      <PaintingInteraction 
        paintings={paintings}
        inventory={inventory}
        onPaintingFound={onPaintingFound} 
        onPaintingHang={onPaintingHang} 
      />
    </>
  )
}

function App() {
  const [flashlightOn, setFlashlightOn] = useState(false)
  const [doorOpen, setDoorOpen] = useState(false)
  const {
    paintings,
    inventory,
    foundCount,
    hungCount,
    totalPaintings,
    findPainting,
    addToInventory,
    hangPainting
  } = usePaintingCollection()

  const handlePaintingFound = (painting: Painting) => {
    findPainting(painting.id)
    addToInventory(painting)
  }

  const handlePaintingHang = (paintingId: string, framePosition: [number, number, number]) => {
    hangPainting(paintingId, framePosition)
  }

  const handleDoorToggle = (isOpen: boolean) => {
    setDoorOpen(isOpen)
  }

  return (
    <div style={{ width: '100vw', height: '100vh', margin: 0, padding: 0, overflow: 'hidden' }}>
      <Canvas
        camera={{ position: [0, 1.6, 0], fov: 75, rotation: [0, 0, 0] }}
        shadows
        gl={{ antialias: true }}
        style={{ background: '#000000' }}
      >
        <Suspense fallback={null}>
          <Scene 
            flashlightOn={flashlightOn} 
            onFlashlightChange={setFlashlightOn}
            paintings={paintings}
            inventory={inventory}
            onPaintingFound={handlePaintingFound}
            onPaintingHang={handlePaintingHang}
            doorOpen={doorOpen}
            onDoorToggle={handleDoorToggle}
          />
        </Suspense>
      </Canvas>
      
      {/* Startup UI - shown when flashlight is off */}
      {!flashlightOn && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'white',
          fontFamily: 'Arial, sans-serif',
          fontSize: '48px',
          fontWeight: 'bold',
          textAlign: 'center',
          zIndex: 1000,
          pointerEvents: 'none'
        }}>
          <div style={{ marginBottom: '20px' }}>Art Gallery Scavenger Hunt</div>
          <div style={{ fontSize: '24px', fontWeight: 'normal', marginBottom: '15px' }}>
            Find the lost paintings and restore the gallery!
          </div>
          <div style={{ fontSize: '18px', fontWeight: 'normal' }}>
            Press click to turn on the flashlight and begin
          </div>
          <div style={{ fontSize: '16px', fontWeight: 'normal', marginTop: '10px' }}>
            Use WASD to move, X key to collect and hang paintings
          </div>
        </div>
      )}

      {/* Controls UI - shown when flashlight is on */}
      {flashlightOn && (
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          color: 'white',
          fontFamily: 'Arial, sans-serif',
          fontSize: '16px',
          zIndex: 1000,
          pointerEvents: 'none'
        }}>
          <div>Click to lock pointer</div>
          <div>WASD to move, mouse to look around</div>
          <div>Click to toggle flashlight on/off</div>
          <div>X key to collect paintings when looking at them</div>
          <div>X key to hang paintings when looking at empty frames</div>
          <div>X key to open/close gallery door</div>
        </div>
      )}

      {/* Flashlight state indicator - top right */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        fontSize: '16px',
        zIndex: 1000,
        pointerEvents: 'none'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '8px',
          padding: '8px 12px',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          borderRadius: '4px'
        }}>
          <div style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: flashlightOn ? '#00ff00' : '#ff0000'
          }}></div>
          <span>Flashlight: {flashlightOn ? 'ON' : 'OFF'}</span>
        </div>
      </div>

      {/* Progress UI */}
      <ProgressUI 
        paintings={paintings}
        inventory={inventory}
        foundCount={foundCount}
        hungCount={hungCount}
        totalPaintings={totalPaintings}
        flashlightOn={flashlightOn}
      />
    </div>
  )
}

export default App