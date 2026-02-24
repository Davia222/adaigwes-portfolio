"use client"

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Section1 from "./Components/Section1";

import Lenis from "lenis";
import { useEffect } from "react";
import Section2 from "./Components/Section2";
import Section3 from "./Components/Section3";
import Section4 from "./Components/Section4";
// import MouseMoveBox from "./Components/HardJumpScrub";

  


export default function Home() {

  useEffect(()=>{
    const lenis = new Lenis();
  
  // Use requestAnimationFrame to continuously update the scroll
  function raf(time:any) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  
     requestAnimationFrame(raf);
  },[])
  

  return (

   <>
   <Header/>
   <Section1/>
   <Section2/>
   <Section3/>
   <Section4/>
   <Footer/>

     {/* <MouseMoveBox/> */}

   </>

 
   

  );
}
