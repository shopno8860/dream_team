import React from "react";

const Newsletter = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 my-20">
      <div className="rounded-2xl p-10 text-center bg-gradient-to-r from-blue-100 via-white to-yellow-100">
        <h2 className="text-2xl font-bold mb-2">
          Subscribe to our Newsletter
        </h2>
        <p className="text-gray-600 mb-6">
          Get the latest updates and news right in your inbox!
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="input input-bordered w-full"
          />
          <button className="btn btn-warning">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
