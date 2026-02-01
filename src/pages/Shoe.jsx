import React from 'react';

const Shoe = () => {
  return (
    <section className='bg-black py-16'>
         <h1 className='text-center font-bold text-white text-2xl pb-10'>Our Exclusive Shoe's</h1>
      <div className="container">
        <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center'>
          {[...Array(12)].map((_, idx) => (
            <div key={idx} className="card bg-base-100 w-full sm:w-80 shadow-sm">
              <figure>
                <img
                  src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                  alt={`Shoes ${idx + 1}`}
                  className="w-full h-64 object-cover rounded-t-lg"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title text-lg sm:text-xl font-semibold">Card Title {idx + 1}</h2>
                <p className="text-gray-700 text-sm sm:text-base">
                  A card component has a figure, a body part, and inside body there are title and actions parts.
                </p>
                <div className="card-actions justify-end">
                  <button className="btn btn-primary btn-sm sm:btn-md">Buy Now</button>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
      </div>
    </section>
  );
};

export default Shoe;