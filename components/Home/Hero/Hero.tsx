import Image from 'next/image';
import React from 'react';

const Hero = () => {
  return (
    <div className="relative bg-blue-950 w-full min-h-screen flex justify-center flex-col px-4 py-10 sm:px-6 sm:py-14">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-2 items-center gap-10">
        <div>
          <p className="text-sm sm:text-base md:text-xl font-bold text-white">
            Multi level marketing software
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mt-6 mb-6">
            Providing software solution for your <br />
            <span className="text-yellow-300">business</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg font-medium text-gray-300">
            We provide the best software solution for your business. Our software is designed to help you manage your business efficiently and effectively.
            Tell us your requirements and we will provide you with the best solution. Happy to help you with your business.
          </p>

          <a
            href="#_"
            className="relative inline-flex mt-8 items-center justify-start px-6 py-3 overflow-hidden font-medium
              transition-all bg-white rounded hover:bg-white group"
          >
            <span className="w-48 h-48 rounded rotate-[-40deg] bg-purple-600 absolute left-0 bottom-0 
              -translate-x-full translate-y-full transition-all duration-500 ease-out 
              group-hover:translate-x-0 group-hover:translate-y-0"></span>
            <span className="relative w-full text-left font-bold text-black transition-colors duration-300
              ease-in-out group-hover:text-white">Discover More</span>
          </a>
        </div>

        {/* Show image on all screens, but adjust size for mobile */}
        <div className="mx-auto">
          <Image
            src="/images/hero.png"
            alt="hero"
            width={500}
            height={500}
            className="w-full max-w-xs sm:max-w-sm md:max-w-md xl:max-w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;

