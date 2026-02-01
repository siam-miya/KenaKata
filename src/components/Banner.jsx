import React from 'react';

const Banner = () => {
  return (
    <section
      className='bg-[url("./logo.png")] bg-no-repeat bg-cover bg-center object-cover'
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <h1 className='font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-yellow-500 mb-2'>
          MyShop
        </h1>
        <h2 className='font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl text-white mb-1'>
          Your ultimate online shopping destination
        </h2>
        <h2 className='font-semibold text-lg sm:text-xl md:text-2xl lg:text-3xl text-white mb-8'>
          Trendy products, amazing deals!
        </h2>

        <h3 className='font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white mb-2'>
          Premium Headphone
        </h3>
        <p className='font-medium text-lg sm:text-xl md:text-2xl lg:text-3xl text-white mb-6'>
          Price: $20
        </p>

        {/* Buy Now Button */}
        <button
          className="btn bg-amber-400 text-black rounded-2xl border-0 px-6 py-2 text-sm sm:text-base md:text-lg"
          onClick={() => document.getElementById('my_modal_2').showModal()}
        >
          Buy Now
        </button>

        {/* Modal */}
        <dialog id="my_modal_2" className="modal">
          <div className="modal-box bg-red-400">
            <h3 className="font-bold text-lg text-white">Sorry!</h3>
            <p className="py-4 text-white">
              This Product is not available right now
            </p>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button className="btn btn-sm btn-outline">Close</button>
          </form>
        </dialog>
      </div>
    </section>
  );
};

export default Banner;