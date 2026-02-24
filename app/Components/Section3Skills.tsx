"use client"

import { motion } from 'motion/react'
import Image from 'next/image'



function Section3Skills() {

  return (

    <>

    <motion.section className='experienceSec'>


        <motion.div 
        initial={{x:-200, opacity:0}}
        whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
        className='expFirstDiv'>

            <div className='expDetails'>
                <h1 className='expTitle'> <span><Image src={"/about/aboutShield.svg"} alt='aboutshield' height={30} width={30}/></span>Health, Safety & Environmental Management</h1>

                <p className='expDate'></p>

            </div>

            <nav className='expDetails2'>

                <li className='expMaintxt'> Hazard Identification & Risk Assessment</li>

                <li className='expMaintxt'> Incident Reporting & Investigation</li>

                <li className='expMaintxt'> Environmental Monitoring and Evaluation</li>

                <li className='expMaintxt'> Strong Decision-Making Skills</li>

            </nav>

        </motion.div>


        <motion.div className='expFirstDiv'
        initial={{x:-200, opacity:0}}
        whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
        >

        <div className='expDetails'>
                <h1 className='expTitle'> <span><Image src={"/about/chart.svg"} alt='aboutshield' height={30} width={30}/></span>  Data, Tools & Operational Support </h1>

                <p className='expDate'></p>

            </div>

            <nav className='expDetails2'>

                <li className='expMaintxt'> Data Management (Excel, Google Sheets)</li>

                <li className='expMaintxt'> Data Analysis and GIS Proficiency</li>

                <li className='expMaintxt'> Project Management Tools (Trello, Asana)</li>

                <li className='expMaintxt'> Meeting Scheduling (Zoom, Slack, Microsoft Teams)</li>

            </nav>

        </motion.div>


        <motion.div className='expFirstDiv'
        initial={{x:-200, opacity:0}}
        whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
        >

        <div className='expDetails'>
                <h1 className='expTitle'> <span><Image src={"/about/handshake.svg"} alt='aboutshield' height={30} width={30}/></span> Communication & Professional Conduct </h1>

                <p className='expDate'></p>

            </div>

            <nav className='expDetails2'>

                <li className='expMaintxt'> Effective Communication and Presentations </li>

                <li className='expMaintxt'> Interpersonal Communication</li>

                <li className='expMaintxt'> Team Building and Relationship Management</li>

                <li className='expMaintxt'> Attention to Detail</li>

            </nav>

        </motion.div>



    </motion.section>

    </>
  )
}

export default Section3Skills
