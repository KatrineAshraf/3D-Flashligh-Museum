import { useRef, useState, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { SpotLight } from 'three'
import * as THREE from 'three'

interface FlashlightProps {
  onStateChange?: (isOn: boolean) => void
}

export function Flashlight({ onStateChange }: FlashlightProps) {
  const lightRef = useRef<SpotLight>(null)
  const { camera } = useThree()
  const [isOn, setIsOn] = useState(true)
  const [clickSound, setClickSound] = useState<HTMLAudioElement | null>(null)
  const [clickOffSound, setClickOffSound] = useState<HTMLAudioElement | null>(null)

  // Create sound effects
  useEffect(() => {
    // Create click on sound (higher pitch)
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const clickOnBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.1, audioContext.sampleRate)
    const clickOnData = clickOnBuffer.getChannelData(0)
    for (let i = 0; i < clickOnData.length; i++) {
      clickOnData[i] = Math.sin(2 * Math.PI * 800 * i / audioContext.sampleRate) * 0.3
    }
    const clickOnSound = new Audio()
    clickOnSound.src = URL.createObjectURL(new Blob([clickOnBuffer.getChannelData(0)], { type: 'audio/wav' }))
    setClickSound(clickOnSound)

    // Create click off sound (lower pitch)
    const clickOffBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.1, audioContext.sampleRate)
    const clickOffData = clickOffBuffer.getChannelData(0)
    for (let i = 0; i < clickOffData.length; i++) {
      clickOffData[i] = Math.sin(2 * Math.PI * 400 * i / audioContext.sampleRate) * 0.3
    }
    const clickOffSound = new Audio()
    clickOffSound.src = URL.createObjectURL(new Blob([clickOffBuffer.getChannelData(0)], { type: 'audio/wav' }))
    setClickOffSound(clickOffSound)

    return () => {
      if (clickSound) URL.revokeObjectURL(clickSound.src)
      if (clickOffSound) URL.revokeObjectURL(clickOffSound.src)
    }
  }, [])

  // Handle click to toggle flashlight
  useEffect(() => {
    const handleClick = () => {
      setIsOn(prev => {
        const newState = !prev
        if (newState && clickSound) {
          clickSound.currentTime = 0
          clickSound.play().catch(() => {}) // Ignore autoplay errors
        } else if (!newState && clickOffSound) {
          clickOffSound.currentTime = 0
          clickOffSound.play().catch(() => {}) // Ignore autoplay errors
        }
        // Notify parent component of state change
        if (onStateChange) {
          onStateChange(newState)
        }
        return newState
      })
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [clickSound, clickOffSound, onStateChange])

  useFrame(() => {
    if (lightRef.current) {
      // Attach flashlight to camera position
      lightRef.current.position.copy(camera.position)
      
      // Point flashlight in camera direction
      const direction = new THREE.Vector3()
      camera.getWorldDirection(direction)
      lightRef.current.target.position.copy(camera.position)
      lightRef.current.target.position.add(direction.multiplyScalar(20))
      lightRef.current.target.updateMatrixWorld()
    }
  })

  return (
    <spotLight
      ref={lightRef}
      intensity={isOn ? 20 : 0}
      distance={25}
      angle={0.55}
      penumbra={0.7}
      decay={2.5}
      castShadow
      shadow-mapSize-width={2048}
      shadow-mapSize-height={2048}
      shadow-camera-near={0.1}
      shadow-camera-far={30}
      shadow-camera-fov={25}
    />
  )
}
