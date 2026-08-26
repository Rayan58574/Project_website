import React from 'react'

function Hero() {
  return (
    <section className='bg-amber-20 scroll-mt-20 py-16 ' id='home'>
        <div className='max-w-7xl mx-auto  px-4 sm:px-6 lg:px-8 flex flex-col-reverse  md:flex-row items-center gap-10'>
            <div className='lg:text-left text-center max-x-xl'>
                <h1 className='text-amber-900 leading-tight text-4xl md:text-5xl mb-4 '>Discover the Best Deals on Top Products </h1>
                <p className='text-gray-700 text-base sm:text-lg mb-6'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nemo ut est illum assumenda, quo aperiam. Tempora, similique nam. Ullam veniam facere </p>
                <div className='flex justify-center lg:justify-start gap-4'>
                    <a href="/products" className=' px-6 py-3 bg-pink-900 text-sm text-white font-semibold rounded-lg shadow hover:bg-pink-600 transition'>Shop now </a>
                    <a href="/offers" className='px-6 py-3 border border-pink-500 text-pink-600 font-semibold text-sm rounded-lg hover:bg-pink-200 transition '>View Offers </a>
                </div>
            </div>
            <div className='w-full lg:w-1/2 flex justify-center '>
            <img src="https://images.stockcake.com/public/e/b/3/eb3d9618-4d24-4f60-bf9c-17168329eb84_large/elegant-perfume-bottle-stockcake.jpg" className='w-3/4 lg:w-full max-w-md mx-auto rounded-xl shadow-lg' alt="" /></div>
        </div>
    </section>
  )
}

export default Hero