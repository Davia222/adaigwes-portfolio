"use client"


import Link from 'next/link'
import Image from 'next/image'


function Footer() {
  return (

   <footer>

    <div className='treeAnim'> <Image src={"/tree.gif"} alt='treeAnim' unoptimized height={100} width={100}/></div>

    <div className='treeAnim2'> <Image src={"/tree2.gif"} alt='treeAnim' unoptimized height={100} width={100}/></div>

    <div className='boatAnim'> <Image src={"/butterfly.gif"} alt='treeAnim' unoptimized height={120} width={120}/></div>






    <section className='footerSection'> 

      <div className='footerDiv1'>

        <div className='footerLogo'><Image src={"/Assets/logo.png"} height={150} width={150} alt='footerLogo'/></div>

        <div className='footerDetails'>
          <p>Portharcourt, Nigeria</p>
          
         <Link  href={"tel:+2348104872726"}> +2348104872726  </Link>
          

          <Link href={"mailto:igwezeada01@gmail.com"}>igwezeada01@gmail.com</Link>
        </div>

      </div>

      <div className='footerDiv2'> <p>© 2025 Designed by coDave.space</p> </div>

    </section>

   
{/* 
    <h1 className='footerAddress'>Address</h1>

    <p className=''><b>Portharcourt, Nigeria </b></p>

    <h1>Phone</h1>

    <Link className='footerPhone' href={"tel:+2348104872726"}> +2348104872726  </Link>

    <h1>Email</h1>

    <Link href={"mailto:igwezeada01@gmail.com"}>igwezeada01@gmail.com</Link> */}


   </footer>
  )
}

export default Footer
