import { useEffect, useState } from 'react'

// Shared anchoring hook: returns { left, top } for dropdown positioning
export default function useAnchoredPosition(buttonRef, open, dropdownPx = 384){
  const [coords, setCoords] = useState(null)

  useEffect(()=>{
    if(open && buttonRef && buttonRef.current){
      const update = () => {
        const rect = buttonRef.current.getBoundingClientRect()
        const left = Math.max(8, rect.right - dropdownPx)
        const top = rect.bottom + 8
        setCoords({ left, top })
      }
      update()
      window.addEventListener('resize', update)
      window.addEventListener('scroll', update, true)
      return ()=>{
        window.removeEventListener('resize', update)
        window.removeEventListener('scroll', update, true)
      }
    }
    return undefined
  }, [buttonRef, open, dropdownPx])

  return coords
}
