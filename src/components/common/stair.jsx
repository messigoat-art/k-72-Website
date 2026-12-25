import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useLocation } from 'react-router-dom'

const Stairs = () => {
  const currentPath = useLocation().pathname
  const stairParentRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        window.dispatchEvent(new CustomEvent('stairs:complete'))
      }
    })
    gsap.set(stairParentRef.current, {
      display: 'block'
    })
    tl.fromTo(
      '.stair',
      { y: '0%' },
      {
        y: '100%',
        duration: 0.35,
        stagger: { amount: -0.15 },
        ease: 'power3.inOut',
      }
    )
    tl.set(stairParentRef.current, {
      display: 'none'
    })
  }, {
    dependencies:
      [currentPath],
    scope: stairParentRef
  })

  return (
    <div
      ref={stairParentRef}
      style={{ display: 'none' }}
      className="fixed top-0 left-0 z-20 h-screen w-full pointer-events-none overflow-hidden"
    >
      <div className="flex h-screen w-full">
        <div className="stair h-full w-1/5 bg-black" />
        <div className="stair h-full w-1/5 bg-black" />
        <div className="stair h-full w-1/5 bg-black" />
        <div className="stair h-full w-1/5 bg-black" />
        <div className="stair h-full w-1/5 bg-black" />
      </div>
    </div>
  )
}

export default Stairs