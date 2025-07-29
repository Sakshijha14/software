import Image from 'next/image';
import React from 'react'
import { GoArrowLeft, GoArrowUpRight } from 'react-icons/go';


type Props={
    image:string;
    title:string; 
};
const ServicesCart = ({image,title}:Props) => {
  return (
    <div className="p-6 cursor-pointer hover:bg-blue-800 transition-all duratiom-500 group relative bg-gray-100 dark:bg-blue-950 shadow rounded-xl">
      <Image src={image} alt={title} width={60} height={60} className="object-contain"/>
      <h1 className="text-xl mt-5 font-semibold group-hover:text-white transition-all duration-500">{title}</h1>
      <p className="mt-4 font-medium text-gray-500 dark:text-gray-200 group-hover:text-gray-300 transition-all duration-500">
        Custom software development involves creating software specifically designed to meet the unique requirements of a business or organization.
         Unlike off-the-shelf solutions, custom software is tailored to fit specific workflows, improve efficiency, and provide a competitive advantage. It
          ensures scalability, flexibility, and better integration with existing systems, making it an ideal choice for businesses aiming for long-term growth and innovation.
      </p>
      <div className="mt-6 text-xl font-medium flex items-center gap-1 group-hover:text-white transition-all duration-500">
        <span>Learn More</span>
        <span><GoArrowUpRight/></span>
      </div>
    </div>
  )
}

export default ServicesCart
