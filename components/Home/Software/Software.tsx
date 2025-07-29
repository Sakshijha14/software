import React from 'react';
import SoftwareCard from './SoftwareCard';

const Software = () => {
  return (
    <div className="pt-16 pb-16 px-4">
      <div className="text-center">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-700 dark:text-pink-500 uppercase">
          Softwares
        </h1>
        <h2 className="text-xl sm:text-2xl md:text-4xl mt-2 font-bold text-black dark:text-white">
          Driving Changes with Innovative <br /> Successful Softwares
        </h2>
      </div>

      <div className="w-[90%] max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        <SoftwareCard icon="/images/i1.png" title="Best Marketing Software" />
        <SoftwareCard icon="/images/i2.png" title="Product Sales Software" />
        <SoftwareCard icon="/images/i3.png" title="Customer Support Software" />
      </div>
    </div>
  );
};

export default Software;
