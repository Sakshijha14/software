/* eslint-disable react/no-unescaped-entities */
// components/SoftwareCard.tsx
import Image from 'next/image';
import React from 'react';

type Props = {
  icon: string;
  title: string;
};

const SoftwareCard = ({ icon, title }: Props) => {
  return (
    <div className="bg-green-100 dark:bg-gray-800 p-6 rounded-lg flex flex-col items-center text-center shadow-md hover:shadow-lg transition-all">
      <Image src={icon} alt={title} width={50} height={50} className="mx-auto" />
      <h3 className="mt-4 text-lg font-semibold text-black dark:text-white">{title}</h3>
      <p className="text-gray-800 dark:text-gray-300 mt-3 font-medium">
        "We deliver intelligent, scalable, and customized software solutions designed to 
        streamline operations, boost productivity, and drive digital transformation for businesses of all sizes."
      </p>
     <button className="px-6 py-2 rounded-full bg-blue-800 mt-6 font-bold text-white hover:bg-blue-900 transition duration-200 shadow-sm">
  Learn More
</button>

    </div>
  );
};

export default SoftwareCard;
