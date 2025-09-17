import { useState, useEffect } from 'react'

export interface Painting {
  id: string
  name: string
  description: string
  found: boolean
  hung: boolean
  position: [number, number, number]
  rotation: [number, number, number]
  size: [number, number]
  color: string
}

export function usePaintingCollection() {
  const [paintings, setPaintings] = useState<Painting[]>([
    {
      id: 'painting-1',
      name: 'The Lost Portrait',
      description: 'A mysterious portrait found in the garden',
      found: false,
      hung: false,
      position: [50, 1, -30],
      rotation: [0, 0, 0],
      size: [2, 2.5],
      color: '#ff6b6b'
    },
    {
      id: 'painting-2',
      name: 'Garden of Shadows',
      description: 'A landscape painting hidden among the trees',
      found: false,
      hung: false,
      position: [-60, 1, 40],
      rotation: [0, Math.PI / 2, 0],
      size: [1.5, 2],
      color: '#4ecdc4'
    },
    {
      id: 'painting-3',
      name: 'The Ancient Vase',
      description: 'A still life discovered near the fountain',
      found: false,
      hung: false,
      position: [30, 0.5, -80],
      rotation: [0, Math.PI, 0],
      size: [2, 2.5],
      color: '#45b7d1'
    },
    {
      id: 'painting-4',
      name: 'Moonlight Sonata',
      description: 'A musical composition in visual form',
      found: false,
      hung: false,
      position: [-40, 1, 70],
      rotation: [0, -Math.PI / 2, 0],
      size: [1.5, 2],
      color: '#96ceb4'
    },
    {
      id: 'painting-5',
      name: 'The Forgotten Masterpiece',
      description: 'An abstract work found in the ruins',
      found: false,
      hung: false,
      position: [80, 1, 20],
      rotation: [0, 0, 0],
      size: [2, 2.5],
      color: '#feca57'
    }
  ])

  const [inventory, setInventory] = useState<Painting[]>([])
  const [foundCount, setFoundCount] = useState(0)
  const [hungCount, setHungCount] = useState(0)

  const findPainting = (paintingId: string) => {
    setPaintings(prev => prev.map(painting => 
      painting.id === paintingId && !painting.found
        ? { ...painting, found: true }
        : painting
    ))
  }

  const addToInventory = (painting: Painting) => {
    if (!inventory.find(p => p.id === painting.id)) {
      setInventory(prev => [...prev, painting])
    }
  }

  const hangPainting = (paintingId: string, framePosition: [number, number, number]) => {
    setPaintings(prev => prev.map(painting => 
      painting.id === paintingId
        ? { ...painting, hung: true, position: framePosition }
        : painting
    ))
    setInventory(prev => prev.filter(p => p.id !== paintingId))
  }

  const removeFromInventory = (paintingId: string) => {
    setInventory(prev => prev.filter(p => p.id !== paintingId))
  }

  useEffect(() => {
    const found = paintings.filter(p => p.found).length
    const hung = paintings.filter(p => p.hung).length
    setFoundCount(found)
    setHungCount(hung)
  }, [paintings])

  return {
    paintings,
    inventory,
    foundCount,
    hungCount,
    totalPaintings: paintings.length,
    findPainting,
    addToInventory,
    hangPainting,
    removeFromInventory
  }
}
