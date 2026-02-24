"use client"

import {  useState } from 'react'
import { Pivot as Hamburger } from 'hamburger-react'
import Image from 'next/image'
import { motion } from 'motion/react'


function Header() {
    const [isOpen, setOpen] = useState(false)
    
  return (
    <header>

        <div> <Image alt='logo' height={100} width={80} src={"/Assets/logo.png"}/> </div>
        
        <div className='headerMenu'>

        <div className='hamburger'> <Hamburger toggled={isOpen} toggle={setOpen} color='#228B22' label="Show menu" size={36} distance='sm' direction='left'  /> </div>

        {isOpen && <nav className='navBarNav'>

        <motion.ul className='navBarUl'
        layout
        initial={{scale:0, y:-100}}
        animate={{scale:1, y:0, transition:{duration:0.3, ease:"easeInOut"}}}
        >

          <li>Home</li>

          <li>About</li>

          <li>Experiences</li>

          <li>Projects</li>

          <li>Contact</li>

        </motion.ul>

        </nav>}

        </div>

        

    </header>
   
  )
}

export default Header
