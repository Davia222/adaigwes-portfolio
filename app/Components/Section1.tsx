"use client"

import  { useRef, useState } from 'react'
import Image from 'next/image';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';

function Section1() {

  const [leafOpen, setLeafClose] = useState(true)
  const section1Ref = useRef(null)

  const {scrollYProgress:progress1}= useScroll({
    target:section1Ref,
    offset:["0%" , "100%"]
  })

  useMotionValueEvent(progress1, "change", (value)=>{
    console.log(value)
    if(value >= 0.8){
      setLeafClose(false)
    }
    else{
      setLeafClose(true)
    }
  })

  const y = useTransform(progress1, [0,1], [0,800])

  

  return (
    <>

   {leafOpen && <motion.div className='centerLeaf'
     style={{y}}
   >
    <Image src={'/Leaf.svg'} alt='centerLeaf' height={70} width={70} />
   
   </motion.div>}

    <section className='section1' ref={section1Ref}
   

      
    
    >

     

    <section className='heroTxtSec'>

      

        <p className='heroHelloTxt'>HELLO!</p>

        <p className='heroNameTxt'>{"I’m"} Adiel, Health, Safety & Environmental {"(HSE)"} Officer.</p>

        <p className='heroInfoTxt'>Committed to safeguarding lives, assets, and the environment through effective safety management systems, risk assessment, and regulatory compliance.</p>

        <Link className='downloadCVBtn' href={'https://drive.google.com/file/d/1IzjJMP4rIPBJcRQElwYif9_yZX601p0-/view?usp=drivesdk'} target='_blank' >
          Download CV
        </Link>



      <nav className='heroSocials'> <span>FaceBook</span> | <span>Instagram</span> | <span>LinkedIn</span> </nav>

    </section>

 
    <section className='heroImageSec'> 


    
      <div className='heroImageDiv'>
       
     </div>
    

      

    </section>

    </section>
    
    </>
  )
}

export default Section1
