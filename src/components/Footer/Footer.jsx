import React from "react";
import logo from "../../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#0b1020] text-gray-300 pt-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* About */}
        <div>
          <img src={logo} alt="Logo" className="h-12 mb-4" />
          <p className="text-sm">
            We are a passionate team dedicated to providing the best
            services to our customers.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>Home</li>
            <li>Services</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="font-semibold text-white mb-3">Subscribe</h3>
          <p className="text-sm mb-3">
            Subscribe to our newsletter for the latest updates.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
            />
            <button className="btn btn-warning btn-sm">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 py-4 text-center text-sm">
        ©2024 Your Company All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
