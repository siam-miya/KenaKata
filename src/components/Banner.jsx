import React from 'react'

const Banner = () => {
  return (
<section className='bg-[url("./logo.png")] bg-no-repeat bg-cover bg-center object-cover'>
 <div className="container">
    <h1 className='pt-20 font-bolder text-4xl text-white'>MyShop</h1>
    <h1 className='font-bolder text-4xl text-white'>  Your ultimate online shopping destination</h1>
    <h1 className='font-bolder text-4xl text-white'>  Trendy products, amazing deals!</h1>
     <h1 className='font-bold text-white text-[40px] pt-20 '>Primium Headphone</h1>
  <h2 className='font-bold text-white pt-2'>Price : $20</h2>

  {/* Open the modal using document.getElementById('ID').showModal() method */}
<button className="btn mt-5 mb-20 bg-amber-400 rounded-2 border-0" onClick={()=>document.getElementById('my_modal_2').showModal()}>Buy Now</button>
<dialog id="my_modal_2" className="modal">
  <div className="modal-box bg-red-400">
    <h3 className="font-bold text-lg text-white">Sorry!</h3>
    <p className="py-4 text-white">This Product is not available right now</p>
  </div>
  <form method="dialog" className="modal-backdrop">
    <button>close</button>
  </form>
</dialog>
 </div>
</section>
  )
}

export default Banner
