import React from 'react'

function Categaries() {

    const Items = [
        {img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqel3o1prRXcEhLsJOPoig45iT7m_agKbydrLitlZN3s1BFhOSXJmRsI8z&s=10",alt:"Men's perfume",title:"Men's Collection",description:""},
        {img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqel3o1prRXcEhLsJOPoig45iT7m_agKbydrLitlZN3s1BFhOSXJmRsI8z&s=10",alt:"Women's perfume",title:"Men's Collection",description:""},
        {img:"https://heymatefragrances.com/cdn/shop/files/office-for-men-7763537.jpg?v=1763117198",alt:"Men's perfume",title:"Men's Collection",description:""},
           {img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKQhTnLPVMlh0LBQ0z6epkUU_jM54spUWurgSBiH1V9O2bBsGzKoGfZFnz&s=10",alt:"Arabic's perfume",title:"Men's Collection",description:""},
    
        {img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwf7FXoW1LD0StiGPBYn2cGuhkAxk3dom9Q-Yd0vjMvKvsmBGRVN0HluVC&s=10",alt:"Sea perfume",title:"Men's Collection",description:""},
        {img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKQhTnLPVMlh0LBQ0z6epkUU_jM54spUWurgSBiH1V9O2bBsGzKoGfZFnz&s=10",alt:"Desert perfume",title:"Men's Collection",description:""},
    ]
  return (
   <section className='py-12 scroll-mt-20 bg-white' id='categaries'>
    <div className='mx-auto px-4 '>
        {/* text section */}
        <div className='text-center mb-12'>
            <h1 className='text-3xl font-bold text-amber-950 mb-3'>Explore Our Fragrance Collections</h1>
            <p className='text-lg text-gray-900 max-w-2xl mx-auto'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae distinctio consequuntur unde id ex itaque quam ipsam quasi debitis </p>
        </div>
        {/* images section */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 '>
            {Items.map((categary, index)=>(
                <div key={index} className='relative group transition-shadow duration-500 overflow-hidden rounded-lg shadow-md hover:shadow-lg'>
                       <div className='h-64 overflow-hidden'>
                        <img src={categary.img} alt="image" className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ' />
                       </div>
                       <div className='absolute inset-0  bg-gradient-to-t from-black/60 via-transparent to-transparent '>
                       <div className='absolute bottom-0 left-0 p-6'>
                        <h3 className='text-white text-3xl font-medium '>{categary.alt}</h3>
                        <p className='mt-1 text-gray-300'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quo quibusdam facere, sit quaerat assumenda autem, dolorum </p></div></div>
                </div>
            ))}
        </div>
    </div>
   </section>
  )
}

export default Categaries