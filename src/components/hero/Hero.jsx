// import React from 'react';
// import './hero.css';
// import banner from '../../assets/banner-main.png'
// // import banner-bg from '../../assets/banner-bg.jpg'

// const Hero = () => {
//     return (
//         <div className='banner-bg max-w-7xl mx-auto my-6'>
//             <div className=''>
//                 <img className='w-100' src={banner} alt="" />
//             </div>
//         </div>
//     );
// };

// export default Hero;

import React from "react";
import logo from "../../assets/banner-main.png"; // your CRICKET logo image
import bg from "../../assets/bg-shadow.png"; // optional (if you want texture)

const Hero = ({onClaimCoin}) => {
  return (
    <section className="max-w-7xl mx-auto my-6">
      <div
        className="relative rounded-2xl overflow-hidden px-6 py-20 text-center"
        style={{
          backgroundColor: "#0b0b0b",
        }}
      >
        {/* Left radial glow */}
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-blue-500/30 rounded-full blur-[120px]"></div>

        {/* Right radial glow */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-orange-400/30 rounded-full blur-[120px]"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Logo */}
          <img
            src={logo}
            alt="Cricket"
            className="w-40 mb-6"
          />

          {/* Heading */}
          <h1 className="text-white text-3xl md:text-5xl font-bold mb-4">
            Assemble Your Ultimate Dream 11 Cricket Team
          </h1>

          {/* Subheading */}
          <p className="text-gray-300 text-lg mb-8">
            Beyond Boundaries Beyond Limits
          </p>

          {/* Button */}
          <button className="px-8 py-3 rounded-xl bg-lime-400 text-black font-semibold shadow-[0_0_25px_rgba(163,230,53,0.7)] hover:scale-105 transition"
          onClick={onClaimCoin}>
            Claim Free Credit
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

