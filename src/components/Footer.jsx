import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
function Footer() {
  return (
    <>
    <div className='bg-gray-950 text-white pb-6 pt-12'>
        <div className='mx-auto  px-4'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-around gap-8 mb-8'>
                <div>
                    <h3 className='text-xl font-bold text-white mb-4'>Scent heaven</h3>
                    <p className='mb-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                    <div className='flex space-x-4'>
                        <a href="" className='p-2 rounded-full flex justify-center items-center'><FaFacebookF/> </a>
                        <a href="" className='p-2 rounded-full flex justify-center items-center'><FaInstagram/> </a>
                        <a href="" className='p-2 rounded-full flex justify-center items-center'><CiTwitter/> </a>
                    </div>
                </div>
                <div className='flex flex-col gap-8'>
                    <h3 className='font-bold mb-2 text-white text-xl md:text-3xl'>News letter</h3>
                    <p className=' mx-w-80'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab quam </p>
                    <div className='flex flex-row gap-2 md:gap-4'>
                        <input type="text" placeholder='Your e-mail address' className='w-1/2 rounded-xl border border-gray-300 md:w-full lg:w-full p-2 px-5 focus:border-gray-500' />
                        <button className='flex justify-center items-center px-9 py-2 border border-pink-500 bg-pink-500 rounded-xl text-white'>Subscribe</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Footer