import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'
import { GrTechnology } from 'react-icons/gr'

const Footer = () => {
  return (
    <div className="pt-16 pb-8 bg-blue-950 text-white">
      {/* Main Footer Section */}
      <div className="w-[80%] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
              <GrTechnology className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl sm:block md:text-2xl font-bold text-white">DevTech</h1>
          </div>
          <p className="mt-4 text-gray-300 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Itaque ullam
            consequuntur voluptate eligendi, blanditiis ab quae maiores!
          </p>
          <div className="mt-6 flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full cursor-pointer hover:bg-blue-700 transition">
              <FaFacebook />
            </div>
            <div className="flex items-center justify-center w-8 h-8 bg-pink-500 text-white rounded-full cursor-pointer hover:bg-pink-600 transition">
              <FaInstagram />
            </div>
            <div className="flex items-center justify-center w-8 h-8 bg-sky-400 text-white rounded-full cursor-pointer hover:bg-sky-500 transition">
              <FaTwitter />
            </div>
            <div className="flex items-center justify-center w-8 h-8 bg-red-600 text-white rounded-full cursor-pointer hover:bg-red-700 transition">
              <FaYoutube />
            </div>
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Company</h2>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>About Us</li>
            <li>News & Press</li>
            <li>Our Customer</li>
            <li>Leadership</li>
            <li>Careers</li>
          </ul>
        </div>

        {/* Resources Links */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Resources</h2>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>Blog</li>
            <li>Webinar & Events</li>
            <li>Podcast</li>
            <li>E-book & Guides</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Contact Us</h2>
          <p className="text-sm text-gray-300">Our Mobile Phone</p>
          <p className="text-yellow-400 font-semibold mb-4">+019838 98234732</p>
          <p className="text-sm text-gray-300">Our Email</p>
          <p className="text-yellow-400 font-semibold">example@gmail.com</p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-[80%] mx-auto mt-10 pt-4 border-t border-gray-600 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
        <p>Copyright © 2024 Webdev. All rights reserved</p>
        <div className="flex items-center space-x-3 mt-2 sm:mt-0">
          <span>Social :</span>
          <FaFacebook className="cursor-pointer hover:text-white" />
          <FaTwitter className="cursor-pointer hover:text-white" />
          <FaYoutube className="cursor-pointer hover:text-white" />
        </div>
      </div>
    </div>
  )
}

export default Footer
