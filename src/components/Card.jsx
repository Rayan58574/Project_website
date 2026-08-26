import React from 'react'
import { AiOutlinePercentage } from "react-icons/ai";
import { FiClock } from "react-icons/fi";
function Card() {
  return (
    <div className='hover:scale-105 -ml-6 md:ml-0 transition'>
        <div className='h-120  hover:border-3  hover:border-pink-900 px-6 w-auto rounded-2xl shadow-2xl bg-pink-200  '>
            <div className='flex items-center p-2 pt-5 justify-between'>
                <h2 className='text-amber-700 text-xl font-semibold'>hot Summer Sale</h2>
                <button className='rounded-full text-amber-500  p-3 bg-white'>
                    <AiOutlinePercentage size={25}/>
                </button>

            </div>
            <div className='mt-3 flex flex-col gap-9'>
                <p className='text-gray-600 max-w-80'>Lorem ipsum dolor Lorem ipsum dolor sit amet consectetur  </p>
                <div className='flex gap-2'>
                    <button className='rounded-full bg-yellow-200 bg-white text-gray-600'>
               < FiClock size={20}/>
               </button>
               <p className='text-sm text-gray-600'>Ends on 2026-08-31</p>
                </div>
            </div>
            <div className='mt-12   '>
                <div className='w-full flex flex-col gap-9 px-9 py-4 rounded-2xl h-30 bg-white'>
                    <p className='text-gray-600'>Use code</p>
                    <p className='font-bold text-xl'>Summer300</p>
                </div>
                <div className='w-full mt-8 flex justify-center items-center h-12 border-2 rounded-2xl border-amber-700 '>
                    <p className='text-gray-700'>Claim Offer</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Card