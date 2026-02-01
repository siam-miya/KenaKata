import React from 'react';

const SignUp = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="bg-white p-6 sm:p-8 md:p-10 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl sm:text-3xl font-bold text-green-600 mb-6 text-center">
          Create Account
        </h2>

        <form className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-2" htmlFor="name">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              className="input input-bordered w-full text-sm sm:text-base"
            />
          </div>

          {/* Email or Phone */}
          <div>
            <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
              Email or Phone
            </label>
            <input
              type="text"
              id="email"
              placeholder="Email or Phone"
              className="input input-bordered w-full text-sm sm:text-base"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-2" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Password"
              className="input input-bordered w-full text-sm sm:text-base"
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-3">
            <button type="submit" className="btn btn-primary w-full text-sm sm:text-base">
              Create Account
            </button>
            <button type="button" className="btn btn-outline w-full text-sm sm:text-base">
              Forgot Password?
            </button>
          </div>
        </form>

        {/* Footer text */}
        <p className="text-center text-gray-500 mt-4 text-sm sm:text-base">
          Already have an account?{' '}
          <a href="/login" className="text-green-600 font-medium hover:underline">
            Login
          </a>
        </p>
      </div>
    </section>
  );
};

export default SignUp;