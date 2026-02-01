import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6">
      <h1 className="text-9xl font-extrabold text-green-600">404</h1>
      <h2 className="text-3xl font-bold mt-4 text-gray-800">Page Not Found</h2>
      <p className="text-gray-600 mt-2 text-center max-w-md">
        Sorry, the page you are looking for doesn’t exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-6 btn btn-primary px-8 py-3 rounded-lg"
      >
        Go Back Home
      </Link>
    
    </div>
  );
};

export default ErrorPage;
