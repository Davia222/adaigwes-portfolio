"use client"

import Image from 'next/image'
import { motion } from 'motion/react'


function Section2() {
  return (
   <section className='section2'>

    <h1 className='aboutH1'>About Me</h1>

    <div className='leaveAnim'><Image src={"/summer.gif"} alt='leaveAnim' unoptimized height={100} width={200}/></div>

    <div className='grassAnim'><Image src={"/grass.gif"} alt='leaveAnim' unoptimized height={100} width={200}/></div>

    <div className='grassAnim2'><Image src={"/grass.gif"} alt='leaveAnim' unoptimized height={100} width={200}/></div>

    <section className='aboutDetails'>

      <motion.div className='aboutTxt'
      initial={{x:-100, opacity:0}}
      whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
      >
        <p>I am a professional HSE Officer with experience in hazard identification, risk assessment, incident investigation, and safety compliance across high-risk environments. I am committed to fostering a strong safety culture and ensuring adherence to national and international HSE standards.</p>
      </motion.div>

      <div className='aboutImage'>
        <h3 className='coreComTxt'>Core Competencies</h3>

        <div className='aboutDesAlpha1'>

          <motion.div className='aboutBox'
          initial={{x:-100, opacity:0}}
          whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
          >
            <div className='aboutBoxIcon'><Image src={"/about/aboutShield.svg"} alt='aboutshield' height={30} width={30}/></div>
            <h1 className='aboutBoxH1'>Safety Compliance</h1>
            <p className='aboutBoxTxt'>Implementation of HSE policies and procedures.</p>
          </motion.div>

          <motion.div className='aboutBox'
          initial={{x:100, opacity:0}}
          whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
          >
            <div className='aboutBoxIcon'><Image src={"/about/aboutWarn.svg"} alt='aboutshield' height={30} width={30}/></div>
            <h1 className='aboutBoxH1'>Risk Assessment</h1>
            <p className='aboutBoxTxt'>HIRA, JSA, and hazard control measures.</p>
          </motion.div>

        </div>

        <div className='aboutDesAlpha2'>

           <motion.div className='aboutBox'
           initial={{x:-100, opacity:0}}
           whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
           >
            <div className='aboutBoxIcon'><Image src={"/about/aboutCheck.svg"} alt='aboutshield' height={30} width={30}/></div>
            <h1 className='aboutBoxH1'>Audits & Reporting</h1>
            <p className='aboutBoxTxt'>Safety inspections and incident reporting</p>
           </motion.div>

           <motion.div className='aboutBox'
           initial={{x:100, opacity:0}}
           whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
           >
            <div className='aboutBoxIcon'><Image src={"/about/aboutLeaf.svg"} alt='aboutshield' height={30} width={30}/></div>
            <h1 className='aboutBoxH1'>Environmental Safety</h1>
            <p className='aboutBoxTxt'>Environmental monitoring and protection</p>
           </motion.div>

        </div>

        

      </div>

    </section>

   

   </section>
  )
}

export default Section2
