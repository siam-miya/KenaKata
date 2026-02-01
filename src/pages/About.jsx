import React from 'react'

const About = () => {
  return (
     <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-10 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <img
            src="/banner-img.png" 
            alt="About MyShop"
            className="rounded-lg shadow-lg w-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-4xl font-bold text-green-600 mb-6">
            About Us
          </h2>
          <p className="text-gray-700 mb-4">
            At <span className="font-semibold">MyShop</span>, we are dedicated to providing the ultimate online shopping experience. Our curated collection of products ensures that every customer finds something they love, from trendy fashion to high-quality accessories.
          </p>
          <p className="text-gray-700 mb-4">
            We pride ourselves on exceptional customer service, fast delivery, and unbeatable deals. Shopping with us is simple, safe, and rewarding.
          </p>
          <p className="text-gray-700 font-semibold">
            Join thousands of satisfied customers and discover why <span className="font-semibold">MyShop</span> is the preferred destination for online shopping enthusiasts!
          </p>
        </div>

      </div>
    </section>
  )
}

export default About
