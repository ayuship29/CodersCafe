import React from 'react';
import {motion} from "framer-motion"
 import Cofee1 from "../../assets/cofee2.png"
 import Cofee2 from "../../assets/cofee1.png"
import Cofee3 from "../../assets/icecofee.jpg"


const serviceData=[
  {
    id:1,
    image:Cofee1,
    title:"Cold Cofee",
    subtitle:"hello moto j hdh ghd uuye hhf jhff"
  },
  {
    id:2,
    image:Cofee2,
    title:"Chocolate Cofee",
    subtitle:"hello moto j hdh ghd uuye hhf jhff"
  },
  {
    id:3,
    image:Cofee3,
    title:"IceCofee",
    subtitle:"hello moto j hdh ghd uuye hhf jhff"
  },
]
const Services = () => {
  return (
    <div className='container my-16 space-y-4 '>
      {/* header section */}
      <div className="text-center mx-w-lg mx-auto space-y-2">
        <motion.h1 
        initial={{opacity:0,y:100}}
        whileInView={{opacity:1,y:0}}
        transition={{
          type:"spring",
          stiffness:150,
          damping:10,
          delay:0.2,
        }}
        className='text-3xl font-bold text-gray-800'>
          Fresh and <span className="text-amber-600">Tasty Coffee</span>
        </motion.h1>
        <motion.p 
        initial={{opacity:0,scale:.5}}
        whileInView={{opacity:1,scale:1}}
        transition={{
          type:"spring",
          stiffness:150,
          damping:10,
          delay:0.2,
        }}
        className='text-sm opacity-100 p-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae nejgjkscv hjd jsjs
       Lorem ipsum, dolor sit amet consectetur adipisici </motion.p>
      </div>
      {/* card section */}
      <div className='grid grid-cols-1  sm:grid-cols-2s sm:gap-3 md:grid-cols-3 gap-8 '>
        {serviceData.map((service)=>(
          // <div className=' flex flex-col items-center text-center p-10 space-y-6'>
          //   <img src={service.image} alt="" className="w-50  sm:flex sm:justify-center lg:ml-20 img-shadow2 max-w-[200px] hover:scale-105 duration-300 cursor-pointer"/>
          //   <div className='space-y-2'>
          //     <h1 className='text-lg font-bold text-amber-600'>{service.title}</h1>
          //     <p className="text-sm text-gray-600">{service.subtitle}</p>
          //   </div>
          // </div>
          <div className="p-6 flex flex-col items-center text-center space-y-4">
  
  <img
    src={service.image}
    alt={service.title}
    className="
      w-full
      max-w-[180px]
      sm:max-w-[200px]
      md:max-w-[220px]
      img-shadow2
      hover:scale-105
      duration-300
      cursor-pointer
    "
  />

  <h1 className="text-lg font-bold text-amber-600">
    {service.title}
  </h1>

  <p className="text-sm text-gray-600">
    {service.subtitle}
  </p>

</div>

           
        ))}
      </div>
    </div>
  )
}

export default Services
