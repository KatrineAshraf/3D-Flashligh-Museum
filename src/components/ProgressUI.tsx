import { Painting } from './PaintingCollection'

interface ProgressUIProps {
  paintings: Painting[]
  inventory: Painting[]
  foundCount: number
  hungCount: number
  totalPaintings: number
  flashlightOn: boolean
}

export function ProgressUI({ 
  paintings, 
  inventory, 
  foundCount, 
  hungCount, 
  totalPaintings, 
  flashlightOn 
}: ProgressUIProps) {
  const progressPercentage = (hungCount / totalPaintings) * 100

  return (
    <>
      {/* Progress Bar */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        color: 'white',
        fontFamily: 'Arial, sans-serif',
        fontSize: '18px',
        fontWeight: 'bold',
        zIndex: 1000,
        pointerEvents: 'none',
        textAlign: 'center'
      }}>
        <div style={{ marginBottom: '10px' }}>
          Gallery Progress: {hungCount}/{totalPaintings} Paintings Hung
        </div>
        <div style={{
          width: '300px',
          height: '20px',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          borderRadius: '10px',
          overflow: 'hidden',
          border: '2px solid #fff'
        }}>
          <div style={{
            width: `${progressPercentage}%`,
            height: '100%',
            backgroundColor: progressPercentage === 100 ? '#00ff00' : '#4ecdc4',
            transition: 'width 0.5s ease-in-out'
          }}></div>
        </div>
      </div>

      {/* Inventory Display */}
      {flashlightOn && inventory.length > 0 && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          color: 'white',
          fontFamily: 'Arial, sans-serif',
          fontSize: '14px',
          zIndex: 1000,
          pointerEvents: 'none',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          padding: '10px',
          borderRadius: '8px',
          maxWidth: '200px'
        }}>
          <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Inventory:</div>
          {inventory.map((painting, index) => (
            <div key={painting.id} style={{ 
              marginBottom: '4px',
              padding: '4px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '4px'
            }}>
              <div style={{ color: painting.color, fontWeight: 'bold' }}>
                {painting.name}
              </div>
              <div style={{ fontSize: '12px', opacity: 0.8 }}>
                {painting.description}
              </div>
            </div>
          ))}
          <div style={{ 
            fontSize: '12px', 
            marginTop: '8px', 
            fontStyle: 'italic',
            opacity: 0.7
          }}>
            Click on empty frames to hang paintings
          </div>
        </div>
      )}

      {/* Found Paintings Counter */}
      {flashlightOn && foundCount > 0 && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '20px',
          color: 'white',
          fontFamily: 'Arial, sans-serif',
          fontSize: '16px',
          zIndex: 1000,
          pointerEvents: 'none',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          padding: '10px',
          borderRadius: '8px'
        }}>
          <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
            Found: {foundCount}/{totalPaintings} Paintings
          </div>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>
            {foundCount < totalPaintings ? 'Keep exploring to find more!' : 'All paintings found!'}
          </div>
        </div>
      )}

      {/* Completion Message */}
      {progressPercentage === 100 && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'white',
          fontFamily: 'Arial, sans-serif',
          fontSize: '36px',
          fontWeight: 'bold',
          textAlign: 'center',
          zIndex: 1000,
          pointerEvents: 'none',
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          padding: '30px',
          borderRadius: '15px',
          border: '3px solid #00ff00'
        }}>
          <div style={{ color: '#00ff00', marginBottom: '15px' }}>
            🎉 GALLERY COMPLETE! 🎉
          </div>
          <div style={{ fontSize: '20px', fontWeight: 'normal' }}>
            You've successfully restored the art gallery!
          </div>
        </div>
      )}
    </>
  )
}
