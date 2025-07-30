import Image from 'next/image';
import React from 'react'
import { FaStar } from 'react-icons/fa';


type Props={
  reviewTitle: string;
  userName: string;
  userImage: string;
  role: string;}

const ReviewCard = ({reviewTitle,userImage,userName,role}:Props) => {
  return (
    <div className="bg-gray-100 p-6 rounded-lg mr-4 shadow-md">
      <h1 className="text-2xl text-black font-bold">{reviewTitle}</h1>
      <div className="mt-2 flex items-center">
        <FaStar className="text-yellow-500 w-5 h-6"/>
        <FaStar className="text-yellow-500 w-5 h-6"/>
        <FaStar className="text-yellow-500 w-5 h-6"/>
        <FaStar className="text-yellow-500 w-5 h-6"/>
        <FaStar className="text-yellow-500 w-5 h-6"/>
      </div>
<p className="mt-5 text-base md:text-lg font-medium text-gray-800">
  &quot;This product exceeded my expectations. It&apos;s user-friendly, well-designed, and delivers exactly what it promises. The performance is smooth, and the support team was quick to assist when I had questions. I&rsquo;d highly recommend it to anyone looking for a reliable solution.&quot;
</p>
      <span className="block w-full h-[1px] bg-gray-300 mt-6 mb-6"></span>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
            <Image src={userImage} alt="image" width={60} height={60} className="rounded-full"/>
            <div>
                 <h1 className="text-base sm:text-lg text-black md:text-xl font-bold">{userName}</h1>
        <p className="text-sm text-black sm:text-base md:text-lg">{role}</p>
            </div>
        </div>
       <div>
        <Image src="/images/c4.png" alt="google" width={80} height={80}/>
       </div>
      </div>
    </div>
  )
}

export default ReviewCard
