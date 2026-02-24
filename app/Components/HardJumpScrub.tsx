'use client'
import { motion} from 'framer-motion'
import { useEffect, useRef } from 'react'

export default function MouseMoveBox() {


  const boxRef = useRef<HTMLDivElement>(null)

useEffect(()=>{
  
  const handleMouseMove = (e:any) => {

    const x = e.clientX

    const y = e.clientY

    const percentX = x / window.innerWidth * 100

    const percentY = y / window.innerHeight * 100

    console.log(`horizontal: ${percentX}% vertical: ${percentY}%`)

    if(boxRef.current){

    boxRef.current.style.transform = `translate3d(${percentX}px, ${percentY}px, 0)` ;
    
    }
   
  }


  window.addEventListener("mousemove", handleMouseMove)

  return ()=> window.removeEventListener("mousemove", handleMouseMove)

},[])
  
  return (
    
    <>
      <motion.div className="box" ref={boxRef} layout />

    </>
    
  )
}
