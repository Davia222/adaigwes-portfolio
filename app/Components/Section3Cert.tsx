"use client"

import { motion } from 'motion/react'



function Section3Cert() {

  return (

    <>

    <motion.section className='experienceSec'>


        <motion.div 
        initial={{x:-200, opacity:0}}
        whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
        className='expFirstDiv'

        >


            <div className='expDetails'>
                <h1 className='expTitle'>2021</h1>

                <p className='expDate'></p>

            </div>

            <nav className='expDetails2'>

               <p className='expMaintxt'> <b> BSc. Environmental Management </b> </p>

               <p className='expMaintxt'> <b> Outstanding Academic Performance As The Best Graduating Student  </b> </p>

               <p className='expMaintxt'> <b> Nnamdi Azikiwe University, Nigeria   </b> </p>


            </nav>

        </motion.div>


       


       

        <motion.div className='expFirstDiv'
        initial={{x:-200, opacity:0}}
        whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
        >

         <div className='expDetails'>
                <h1 className='expTitle'>2024</h1>

                <p className='expDate'></p>

            </div>

            <nav className='expDetails2'>

               <p className='expMaintxt'> <b> Nature-based Solutions for Disaster and Climate Resilience, UN </b> </p>

            </nav>

        </motion.div>


        <motion.div className='expFirstDiv'
        initial={{x:-200, opacity:0}}
        whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
        >

        <div className='expDetails'>
                <h1 className='expTitle'>2025</h1>

                <p className='expDate'></p>

            </div>

            <nav className='expDetails2'>

               <p className='expMaintxt'> <b> Occupational Health And Safety
               Management (HSE LEVEL 1 -3) </b> </p>

            </nav>

        </motion.div>





    </motion.section>

    </>
  )
}

export default Section3Cert
