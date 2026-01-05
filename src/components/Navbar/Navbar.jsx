import React from 'react'
import Image from '../../assets/cofee.png'
import {motion} from "framer-motion"
import {GiHamburgerMenu} from "react-icons/gi"

const Navbar = ({sidebar ,setSidebar}) => {
  return (
    <nav className='absolute top-0 left-0 w-full p-5 pl-9 text-black z-20'>
        <div className="container p-4">
            <div className='flex  justify-between '>
                {/* logo section */}
                <div className='flex gap-4'>
                <motion.h1 
                initial={{opacity:0,y:-100}}
                animate={{opacity:1,y:0}}
                transition={{
                  type:"spring",
                  stiffness:100,
                  damping:10,
                  delay:0.2,

                }}
                className='text-2xl font-semibold uppercase'><span className='text-orange-400'>Coders</span> Tumbler</motion.h1>
              <motion.img 
              initial={{opacity:0,scale:0}}
                animate={{opacity:1,scale:1}}
                transition={{
                  type:"spring",
                  stiffness:100,
                  damping:10,
                  delay:0.45

                }}
              src={Image} alt="image"  className='w-10 h-20 rounded-full pb-11 '/>
              </div>
              {/* HamburgerMenu section */}
            <motion.div
            initial={{opacity:0,y:-100}}
                animate={{opacity:1,y:0}}
                transition={{
                  type:"spring",
                  stiffness:100,
                  damping:10,
                  delay:0.2,

                }}
                onClick={()=>setSidebar(!sidebar)}>
                <GiHamburgerMenu className="text-3xl cursor-pointer text-white"/>
            </motion.div>
            </div>
            
        </div>
    </nav>
  )
}

export default Navbar
