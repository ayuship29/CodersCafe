import React from 'react'
import {motion} from 'framer-motion'
 import world from "../../assets/world.png"
const buy = () => {
  return (
    <div className='container my-35 px-15'>
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-8 place-items-center'>
          {/* form section */}
          <div className='space-y-5 ml-15'>
            <motion.h1 
            initial={{opacity:0,y:100}}
            whileInView={{opacity:1,y:0}}
            transition={{
                dealy:0.3,
            }
            }
             className='text-4xl mb-2 font-bold text-gray-900 font-serif'>Buy Our Products from anywhere</motion.h1>
            <motion.div
            intial={{opacity:0,y:100}}
            whileInView={{opacity:1,y:0}}
            transition={{
                delay:0.5
            }}
             className='flex items-center gap-5'>
                <input type="text" placeholder='Name' className='input-style w-full lg:w-[500px]' />
                <input type="email" placeholder='Email' className='input-style w-full' />
            </motion.div>
            <motion.div
            intial={{opacity:0,y:100}}
            whileInView={{opacity:1,y:0}}
            transition={{
                delay:0.7}}
             className='flex items-center gap-5'>
                <input type="text" placeholder='Country' className='input-style w-full' />
                <input type="text" placeholder='ZipCode' className='input-style w-full lg-w-[500px]' />
            </motion.div>

            <motion.button
             intial={{opacity:0,y:100}}
            whileInView={{opacity:1,y:0}}
            transition={{
                delay:0.9}} className='primary-btn w-full'>Order Now </motion.button>
          </div>
        {/* worldmap */}
        <div className='col-span-2'>
            <motion.img
            intial={{opacity:0 ,scale:0.5}}
            whileInView={{opacity:1 ,scale:1}}
             src={world} alt=""  className='w-full sm:w-[500px] mx-auto'/>
        </div>
        </div>
      
    </div>
  )
}

export default buy
