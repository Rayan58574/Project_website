import React from 'react'

function Section() {
  return (
    <section className='min-h-screen scroll-mt-20 bg-linear-to-r from-gray-200 to-white px-4 md:px-6 lg:px-8 py-12' id='about'>
        <div className='mx-auto max-w-7xl '>
            <div className='flex flex-col lg:flex-row gap-12 mb-20'>
                <div className='lg:w-1/2'>
                <div className='relative rounded-2xl overflow-hidden shadow-xl h-96'>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwVj3WWH4MxJVh_fMPCvR-m6sK1vbhcsP2kHKPdIUlEbhIJA2Yt69FZHw&s=10" className='h-full w-full object-cover ' alt="" />
                    <div className='absolute inset-0 bg-linear-to-t from-black to-transparent opacity-50'></div>
                    <div className='absolute bottom-0 left-0 p-6 text-white'>
                        <h3 font-bold text-2xl>Since 2010</h3>
                        <p className='mt-2'>Lorem ipsum dolor sit, amet consectetur </p>
                    </div>
                </div>
                </div>
                <div className='lg:w-1/2 flex flex-col justify-center'>
                <h2 className='text-4xl font-bold text-amber-900 mb-6 '>About us</h2>
                <p className='text-lg text-gray-700 mb-4'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Animi totam eveniet quam mollitia magni optio deleniti architecto tempore, aliquid nihil aliquam nobis iusto reprehenderit cupiditate eligendi suscipit assumenda laboriosam quis?
                Cupiditate quas voluptate autem quos similique dignissimos nemo dolorum laborum facere dolor ipsum animi atque mollitia ut earum deserunt magni numquam, eveniet quasi. Dolorum ducimus corrupti nostrum omnis aliquid ipsum.</p>
                </div>
                <div className='grid grid-cols-2 gap-4 mt-4'>
                      <div className='bg-white p-4 rounded-lg shadow-sm border border-gray-200'>
                        <h4 className='text-pink-400 font-semibold'>50+</h4>
                        <p className='text-gray-600'>Unique Fragrance</p>
                    </div>
                    <div className='bg-white p-4 rounded-lg shadow-sm border border-gray-200'>
                        <h4 className='text-pink-400 font-semibold'>50+</h4>
                        <p className='text-gray-600'>Countries world wide</p>
                    </div>
                      <div className='bg-white p-4 rounded-lg shadow-sm border border-gray-200'>
                        <h4 className='text-pink-400 font-semibold'>50+</h4>
                        <p className='text-gray-600'>Customer's Satisfaction</p>
                    </div>
                      <div className='bg-white p-4 rounded-lg shadow-sm border border-gray-200'>
                        <h4 className='text-pink-400 font-semibold'>50+</h4>
                        <p className='text-gray-600'>Customer's Support</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Section