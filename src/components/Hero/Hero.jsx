import React, { useState } from 'react';
import BgImage from "../../assets/bgimage.avif";
import Image from "../../assets/imagecofee.png";
import Navbar from '../Navbar/Navbar';
import {motion} from "framer-motion";
import {FaFacebookF,FaTwitter,FaInstagram} from "react-icons/fa"



const bgImage={
    backgroundImage:`url(${BgImage})`,
    backgroundSize:"cover",
    backgroundPosition:"center",
    backgroundRepeat:"no-repeat",
    filter:"brightness(75%)"
}


const Hero = () => {
 const [sidebar,setSidebar]=React.useState(false);
  return (
    <>
    <main style={bgImage} className='w-full lg:min-h-screen relative overflow-x-hidden'>
   
        <section className="relative min-h-[50px] w-full">
        <div className="container p-8 flex flex-col">
{/* Nvbar */}
<Navbar sidebar={sidebar} setSidebar={setSidebar}/>

{/* Hero section */}
    <div className=" grid grid-rows-1 md:grid-cols-1 lg:grid-cols-3 place-items-center min-h-[500px] p-6">
               {/* text content section */}
               <div className="text-gray-900  p-4 space-y-10  md:items-start md:text-left md:mt-0">
                <motion.h1 initial={{opacity:0,y:-100}}
                animate={{opacity:1,y:0}}
                transition={{
                  type:"spring",
                  stiffness:100,
                  damping:10,
                  delay:0.45

                }} className='text-7xl font-extrabold leading-tight md:p-4 '>Coders Tumbler
                </motion.h1>
                <motion.div 
                initial={{opacity:0,y:100}}
                animate={{opacity:1,y:0}}
                transition={{
                  type:"spring",
                  stiffness:100,
                  damping:10,
                  delay:1.2,

                }}
                className='relative '>
                  <div className='relative z-10 space-y-4'>
                    <h1 className='text-2xl text-amber-500'>
                      Coffee with Coders
                    </h1>
                    <h1 className='text-sm opacity-55 leading-loose'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Est quibusdam sapiente blanditiis a ratione dolorem ex ipsa, nam iure non minima quisquam vitae! Incidunt eaque dolore inventore nostrum, dolores saepe.
                    </h1>
                  </div>
                  <div className="absolute -top-6 -left-8 w-[300px] h-[190px]  bg-gray-800/24 rounded-xl z-0">

                  </div>
                  </motion.div>
                  </div>
                  <div className="relative">
                       <div
      className="w-fit mx-auto mt-10"
  
    >
      <motion.img
      initial={{opacity:0,scale:0}}
                animate={{opacity:1,scale:1}}
                transition={{
                  type:"spring",
                  stiffness:100,
                  damping:10,
                  delay:0.4,

                }}
        src={Image}
        alt="coffee cup"
        className="h-[350px] md:h-[500px] "
       
      />
    </div>

                  <motion.div 
                  initial={{opacity:0,x:-100}}
                animate={{opacity:1,x:0}}
                transition={{
                  type:"spring",
                  stiffness:100,
                  damping:10,
                  delay:0.8,

                }}
                  className='absolute lg:top-8 lg:left-[28rem] -translate-x-1/2 sm:top-20 sm:left-[20rem] sm:translate-x-0 z-[1]'>
                  <h1 className="sm:text-[60px] md:text-[80px] lg:text-[100px] scale-150 font-bold text-gray-400/10 leading-none">Coders Tumbler</h1>
                  </motion.div>
              </div>
              {/* third div section */}
              <motion.div 
              initial={{opacity:0,y:100}}
                animate={{opacity:1,y:0}}
                transition={{
                  type:"spring",
                  stiffness:100,
                  damping:10,
                  delay:1.2,

                }}
              className="sm:text-gray-900 lg:text-gray-800  relative lg:top-53 lg:right-[6rem] p-4 space-y-10  md:items-start md:text-left md:mt-0">
                <div className='relative '>
                  <div className='relative z-10 space-y-4'>
                    <h1 className='text-2xl text-yellow-600'>
                      Coffee with Coders
                    </h1>
                    <h1 className=' opacity-55 leading-loose text-gray-200'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Est quibusdam sapiente blanditiis a ratione dolorem ex ipsa, nam iure non minima quisquam vitae! Incidunt eaque dolore inventore nostrum, dolores saepe.
                    </h1>
                  </div>
                  <div className="absolute -top-6 -left-8 w-[300px] h-[190px]  sm:bg-gray-800/24 lg:bg-gray-600/24 rounded-xl z-0">

                  </div>
                  </div>
                  </motion.div>
    
            </div>
        </div>

        {/* sidebar Menu section */}
        {
          sidebar&&(<motion.div
           initial={{x:"100%"}}
                whileInView={{x:0}}
           className='absolute top-0 right-0 w-[130px] lg:h-full sm:h-150  bg-gradient-to-b from-orange-400/80 to-orange-500/80 backdrop-blur-sm z-[10] overflow-hidden'>
        <div className='w-full h-full flex justify-center items-center'>
          <div className=' flex flex-col justify-center items-center gap-6 text-white'>
        {/* line */}
        <div className='w-[1px] h-[70px] bg-white'></div>
            {/* social Icons */}
           <div className=' inline-block p-2 rounded-full cursor-pointer border border-white'>
             <FaFacebookF className='text-2xl'/>
           </div>
           
           <div className='inline-block  p-2 rounded-full cursor-pointer border border-white'>
             <FaTwitter className='text-2xl'/>
           </div>
           <div className=' inline-block p-2 rounded-full cursor-pointer border border-white'>
             <FaInstagram className='text-2xl'/>
           </div>
           
             <div className='w-[1px] h-[70px] bg-white'></div>

          </div>

        </div>
        </motion.div>)
        }
        
      </section>
    </main>
    
    </>
    
  )
}

export default Hero
