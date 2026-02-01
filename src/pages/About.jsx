import React from 'react';

const About = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        
        {/* Image */}
        <div className="w-full">
          <img
            src="/banner-img.png"
            alt="About MyShop"
            className="rounded-lg shadow-lg w-full h-auto object-cover"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-green-600 mb-6">
            About Us
          </h2>

          <p className="text-gray-700 mb-4 text-base sm:text-lg leading-relaxed">
            At <span className="font-semibold">MyShop</span>, we are dedicated to providing the ultimate online shopping experience. Our curated collection of products ensures that every customer finds something they love, from trendy fashion to high-quality accessories.
          </p>

          <p className="text-gray-700 mb-4 text-base sm:text-lg leading-relaxed">
            We pride ourselves on exceptional customer service, fast delivery, and unbeatable deals. Shopping with us is simple, safe, and rewarding.
          </p>

          <p className="text-gray-700 font-semibold text-base sm:text-lg leading-relaxed">
            Join thousands of satisfied customers and discover why <span className="font-semibold">MyShop</span> is the preferred destination for online shopping enthusiasts!
          </p>
        </div>

      </div>
    </section>
  );
};

export default About;