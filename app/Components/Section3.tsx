"use client"

import { motion } from 'motion/react'
import  { useState } from 'react'
import Image from 'next/image'
import Section3Exp from './Section3Exp'
import Section3Cert from './Section3Cert'
import Section3Skills from './Section3Skills'




function Section3() {

    const [switchLine1, setSwitchLine1] = useState(true)
    const [switchLine2, setSwitchLine2] = useState(false)
    const [switchLine3, setSwitchLine3] = useState(false)

    const handleSwitch1 =()=>{
        if(switchLine1 === false){
            setSwitchLine1(true)
            setSwitchLine2(false)
            setSwitchLine3(false)

    }
  }

  const handleSwitch2 =()=>{
        if(switchLine2 === false){
            setSwitchLine2(true)
            setSwitchLine1(false)
            setSwitchLine3(false)

    }
  }

  const handleSwitch3 =()=>{
    if(switchLine3 === false){
        setSwitchLine3(true)
        setSwitchLine1(false)
        setSwitchLine2(false)

    }
  }

  return (
    <>
    <section className='section3'>

      <div className='birdAnim'><Image src={"/bird.gif"} alt='birdAnim' unoptimized height={100} width={150}/></div>

    <div className='grassAnim'><Image src={"/openFlower.gif"} alt='flowerAnim' unoptimized height={100} width={150}/></div>

    

        <nav className='section3Navs'>

            <h1 className='experienceH1' onClick={handleSwitch1} > Experience
                 {switchLine1 && <motion.span initial={{x:-100 , opacity:0}} animate={{x:0, opacity:1}} className='underLine'></motion.span>}
            </h1>
            |
            <h1 className='experienceH1' onClick={handleSwitch2} > Certifications 
                {switchLine2 && <motion.span initial={{x:-100 , opacity:0}} animate={{x:0, opacity:1}}className='underLine'></motion.span>} </h1>
            |
            <h1 className='experienceH1' onClick={handleSwitch3} > Skills
                 {switchLine3 && <motion.span initial={{x:-100 , opacity:0}} animate={{x:0, opacity:1}} className='underLine'></motion.span>} </h1>

        </nav>

       {switchLine1 && <Section3Exp/>}
       {switchLine2 && <Section3Cert/>}
       {switchLine3 && <Section3Skills/>}
    


    </section>

    </>
  )
}

export default Section3
