"use client"

import { motion } from 'motion/react'



function Section3Exp() {

  return (

    <>

    <motion.section className='experienceSec'>


        <motion.div 
        initial={{x:-200, opacity:0}}
        whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
        className='expFirstDiv'>

            <div className='expDetails'>
                <h1 className='expTitle'>Oilserv Limited | Health, Safety & Environmental Officer</h1>

                <p className='expDate'>March 2025 - Present</p>

            </div>

            <nav className='expDetails2'>

                <li className='expMaintxt'> Ensuring adherence to environmental regulations, policies, and standards set by local, national, or international bodies.</li>

                <li className='expMaintxt'> Overseeing waste management, air and water quality, and noise pollution control to minimize environmental impact.</li>

                <li className='expMaintxt'> Championing the ESG Committee.</li>

            </nav>

        </motion.div>


        <motion.div className='expFirstDiv'
        initial={{x:-200, opacity:0}}
        whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
        >

        <div className='expDetails'>
                <h1 className='expTitle'>Ministry of Environment, Delta State, Nigeria | Sanitation and Waste Management Officer </h1>

                <p className='expDate'>March 2023 - April 2024</p>

            </div>

            <nav className='expDetails2'>

                <li className='expMaintxt'> Collaborated with NGOs and government agencies, ensuring policy development and environmental compliance.</li>

                <li className='expMaintxt'> Conducted assessments of infrastructure projects to verify adherence to
                environmental standards and regulations.</li>

                <li className='expMaintxt'> Maintaining a focus on protecting natural resources and ensuring sustainable development.</li>

            </nav>

        </motion.div>


        <motion.div className='expFirstDiv'
        initial={{x:-200, opacity:0}}
        whileInView={{x:0, opacity:1, transition:{duration:0.5, ease:"backInOut"} } }
        >

        <div className='expDetails'>
                <h1 className='expTitle'>Awka Capital Territory Development Authority | Environmental Monitoring and Compliance Officer </h1>

                <p className='expDate'>Jan 2020 - Nov 2020</p>

            </div>

            <nav className='expDetails2'>

                <li className='expMaintxt'> Developed and utilized GIS skills to support land disturbance monitoring and compliance.
                </li>

                <li className='expMaintxt'> Conducted inspections of land development projects to ensure adherence to environmental regulations and standards.</li>

                <li className='expMaintxt'> Maintained comprehensive records of inspections and prepared reports on environmental
                conditions and compliance.</li>

            </nav>

        </motion.div>



    </motion.section>

    </>
  )
}

export default Section3Exp
