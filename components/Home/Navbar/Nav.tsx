"use client";

import ThemeToggle from "@/components/Helper/ThemeToggle";
import { NavLinks } from "@/Constant/constant";
import { ThemeProvider } from "next-themes";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { GrTechnology } from "react-icons/gr";
import { HiBars3BottomRight } from "react-icons/hi2";

type Props={
  openNav: () => void;
}

const Nav = ({openNav}:Props) => {
  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const handler = () => {
      setNavBg(window.scrollY >= 90);
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div
  className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
    navBg ? "bg-blue-900 shadow-md" :"fixed"
  } text-white p-4 h-20`}
>

      <div className="flex items-center h-full justify-between w-[90%] xl:w-[80%] mx-auto">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
            <GrTechnology className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl hidden sm:block md:text-2xl font-bold text-white">
            Sanoko
          </h1>
        </div>

        {/* Nav Links */}
        <div className="hidden lg:flex items-center space-x-10">
          {NavLinks.map((link) => (
            <Link
              key={link.id}
              href={link.url}
              className="text-white text-lg hover:text-pink-300 font-semibold transition-all duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Create Account Button */}
          <a
            href="#"
            className="px-5 py-2.5 relative rounded group font-medium text-white inline-block whitespace-nowrap transition hover:scale-105 hover:shadow-lg"
          >
            <span className="absolute top-0 left-0 w-full h-full rounded opacity-50 filter blur-sm bg-gradient-to-br from-purple-600 to-blue-500"></span>
            <span className="absolute inset-0 h-full w-full mt-0.5 ml-0.5 bg-gradient-to-br filter group-active:opacity-0 rounded opacity-50 from-purple-600 to-blue-500"></span>
            <span className="absolute inset-0 w-full h-full transition-all duration-200 ease-out rounded shadow-xl bg-gradient-to-br filter group-active:opacity-0 group-hover:blur-sm from-purple-600 to-blue-500"></span>
            <span className="absolute inset-0 w-full h-full transition duration-200 ease-out rounded bg-gradient-to-br from-purple-600 to-blue-500"></span>
            <span className="relative whitespace-nowrap">Create Account</span>
          </a>

          <ThemeToggle />
          {/* Mobile Menu Icon */}
          <HiBars3BottomRight onClick={openNav} className="w-8 h-8 cursor-pointer text-white lg:hidden" />
        </div>
      </div>
    </div>
  );
};

export default Nav;
