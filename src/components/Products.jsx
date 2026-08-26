import React from 'react'

function Products() {

  const Images = [
    {id:1, image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJTa-mACSRb7zoEyTsnuJGbVvwW22VbF24NyR5KNdqSg&s=10"},
    {id:1, image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJTa-mACSRb7zoEyTsnuJGbVvwW22VbF24NyR5KNdqSg&s=10"},
    {id:1, image :"https://scentsnstories.pk/cdn/shop/files/Lady_Eve_-_Best_perfume_for_women.webp?v=1759129763&width=900"},
    {id:1, image :"https://scentsnstories.pk/cdn/shop/files/Lady_Eve_-_Best_perfume_for_women.webp?v=1759129763&width=900"},
    {id:1, image :"https://scentsnstories.pk/cdn/shop/files/Lady_Eve_-_Best_perfume_for_women.webp?v=1759129763&width=900"},
    {id:1, image :"https://scentsnstories.pk/cdn/shop/files/Lady_Eve_-_Best_perfume_for_women.webp?v=1759129763&width=900"},
    {id:1, image :"https://evoque.pk/cdn/shop/files/Spectra_Men_Long_Lasting_Perfume.jpg?v=1781521777&width=1445"},
    {id:1, image :"https://evoque.pk/cdn/shop/files/Spectra_Men_Long_Lasting_Perfume.jpg?v=1781521777&width=1445"},
    {id:1, image :"https://evoque.pk/cdn/shop/files/Spectra_Men_Long_Lasting_Perfume.jpg?v=1781521777&width=1445"},
    {id:1, image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScqOTzDX748hUhwWwp4Kena7C_bqnrHwBgMw3Gr68sEQ&s=10"},
    {id:1, image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXwTG7DAZu9lTsmaCp7k_yPB0KnKvgzzhrU3epUhmsC-DIgL3WWqljdDMu&s=10"},
    {id:1, image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk90Ew257Kvcr0PapZvnkyWLbfeHTajjUWOMn9xbht2w&s"},
    {id:1, image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk90Ew257Kvcr0PapZvnkyWLbfeHTajjUWOMn9xbht2w&s"},
    {id:1, image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk90Ew257Kvcr0PapZvnkyWLbfeHTajjUWOMn9xbht2w&s"},
  ]
  return (
  <>
  <div id='products' className='bg-pink-900 rounded-2xl flex flex-col gap-12'>
  <div className='px-4 md:px-4 h-90 flex items-center w-full lg:px-8 py-2  rounded-xl'>
    <div className='flex overflow-hidden gap-8 items-center '>
      <div className='flex carousel-track items-center gap-12'>
        {
          Images.map((item)=>(
            <div className='relative z-10 flex justify-center items-center gap-12 h-50 w-50 border-2 border-white hover:scale-105 hover:-translate-y-2 duration-300 transition-all rounded-2xl '>
            <img className='object-cover z-20 rounded-2xl' src={item.image} alt="image" />
            </div>
          ))
        }
      </div>
     
    </div>
    
  </div>
  
    </div>
  </>
  )
}

export default Products