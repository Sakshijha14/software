import Image from 'next/image';
import React from 'react';

const About = () => {
  return (
    <div className="pt-16 pb-16">
      <div className="w-[90%] md:w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Image Section */}
        <div>
          <Image src="/images/about.png" alt="About Us" width={700} height={700} />
        </div>

        {/* Text + Services Section */}
        <div>
          <p className="text-sm sm:text-base md:text-xl font-bold text-blue-700 dark:text-pink-500 uppercase">
            About Us
          </p>
          <h1 className="text-2xl md:text-3xl lg:text-5xl mt-3 font-bold leading-snug md:leading-[3rem]">
            Innovation. Excellence. Building Future Together.
          </h1>
          <p className="mt-4 text-gray-700 dark:text-gray-300 text-sm sm:text-base">
            We are committed to driving innovation and delivering excellence in everything we do, empowering businesses with forward-thinking solutions.
            By collaborating closely with our clients and partners, we build a smarter, more sustainable future—together.
          </p>

          {/* First Row of Services */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-center gap-4">
              <Image src="/images/a1.png" alt="icon" width={50} height={50} />
              <h2 className="text-base sm:text-lg font-semibold leading-5">
                IT Infrastructure<br />Management
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <Image src="/images/a2.png" alt="icon" width={50} height={50} />
              <h2 className="text-base sm:text-lg font-semibold leading-5">
                Cloud Integration<br />Service Provider
              </h2>
            </div>
          </div>

          {/* Second Row of Services */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-center gap-4">
              <Image src="/images/a3.png" alt="icon" width={50} height={50} />
              <h2 className="text-base sm:text-lg font-semibold leading-5">
                Customer Software<br />Management
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <Image src="/images/a4.png" alt="icon" width={50} height={50} />
              <h2 className="text-base sm:text-lg font-semibold leading-5">
                Customer Software<br />Service Provider
              </h2>
            </div>
          </div>
          <div className="mt-12">
            <a href="#_" className="w-full py-4 text-base text-center text-white transition-colors fon-semibold duration-300 bg-blue-800 rounded-full uppercase hover:bg-blue-900 ease px-9 md:w-auto">About</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
