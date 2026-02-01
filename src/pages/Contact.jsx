import React from 'react';

const Contact = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
        
        <h2 className="text-3xl sm:text-4xl font-bold text-green-600 mb-8 text-center">
          Contact Us
        </h2>

        <form className="bg-white p-6 sm:p-8 rounded-lg shadow-lg space-y-6">

          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-2" htmlFor="name">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              className="input input-bordered w-full text-base sm:text-lg"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Your Email"
              className="input input-bordered w-full text-base sm:text-lg"
            />
          </div>

          {/* Subject */}
          <div>
            <label className="block text-gray-700 font-medium mb-2" htmlFor="subject">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              placeholder="Subject"
              className="input input-bordered w-full text-base sm:text-lg"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-gray-700 font-medium mb-2" htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              placeholder="Write your message..."
              className="textarea textarea-bordered w-full h-28 sm:h-32 text-base sm:text-lg"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button type="submit" className="btn btn-primary w-full sm:w-auto px-6 py-3">
              Send Message
            </button>
          </div>

        </form>
      </div>
    </section>
  );
};

export default Contact;