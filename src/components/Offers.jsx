import React from 'react'
import Card from './Card'

function Offers() {
  return (
    <>
    <div id='offers' className='mt-12 scroll-mt-20 bg-white'>
    {/* text section  */}
    <div className='mx-auto flex flex-col gp-3 bg-white text-center'>
        <h2 className='font-bold text-3xl md:text-4xl text-amber-900'>Special Offers</h2>
        <p className='mx-w-2xl text-gray-700 font-semibold'>Take Advantages of these limited offers ! </p>
    </div>
    {/* cards section */}
    <div className='px-12 mt-10 grid gridcols-1 md:grid-cols-3 items-center gap-10'>
    <Card/>
    <Card/>
    <Card/>
    </div>
    </div>
    </>
  )
}

export default Offers