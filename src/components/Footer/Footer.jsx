import React from 'react'
import { Instagram, Facebook, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <div className='container mx-auto px-9 py-8  bg-amber-500'>
            <div className='grid grid-cols-3 gap-4'>
                {/* Coders Cafe area */}
                <div className='grid grid-cols-1 gap-3'>
                    <h1 className='text-white font-bold font-serif text-2xl'>Coders Tumbler</h1>
                    <p className='w-100 text-white'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ea hic iste, voluptate culpa provident esse odio libero facilis assumenda maiores exercitationem corrupti inventore et consectetur atque ex temporibus minima dolorem!</p>
                    <h3 className='text-white text-xl'> 📞 19+ 101918 </h3>
                    <h3 className='text-white text-xl'> 📍 Lucknow,Up</h3>
                </div>
                {/* Quick links */}
                <div >
                    <h1 className='text-white font-bold font-serif text-2xl'>Quick Search</h1>
                    <ul className="space-y-2 text-lg text-white p-1">
                        <li className='hover:text-blue-700 cursor-pointer'><Link to="/">Home</Link></li>
                        <li className='hover:text-blue-700 cursor-pointer' > <Link to="/about">About Us</Link></li>
                        <li className='hover:text-blue-700 cursor-pointer' >Contact</li>
                        <li className='hover:text-blue-700 cursor-pointer' >Search Cofee</li>
                        <li className='hover:text-blue-700 cursor-pointer' >Privacy Policy</li>
                    </ul>
                </div>

                {/* Follow Us */}
                <div className='flex flex-col gap-3'>
                    <h1 className='text-white font-bold font-serif text-2xl'>Follow Us</h1>
                    <div className="flex gap-5 text-white">
                        <Instagram size={34} className="cursor-pointer hover:text-pink-500" />
                        <Facebook size={34} className="cursor-pointer hover:text-blue-500" />
                        <Twitter size={34} className="cursor-pointer hover:text-sky-400" />
                    </div>
                </div>
                <div>

                </div>
            </div>
            <hr className="mt-8 border-t-2 border-white" />
            <p className='text-white text-xl mt-4 text-center'>@ 2026 copyright Ayushi Prajapati.All rights reserved</p>
        </div>
    )
}

export default Footer
