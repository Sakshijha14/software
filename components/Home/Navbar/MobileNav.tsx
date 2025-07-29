import { NavLinks } from "@/Constant/constant";
import React from "react";
import Link from "next/link";
import { CgClose } from "react-icons/cg";

type Props = {
  showNav: boolean;
  closeNav: () => void;
};

const MobileNav = ({ closeNav, showNav }: Props) => {
  const navOpen = showNav ? "translate-x-0" : "-translate-x-full";

  return (
    <div
      className={`fixed ${navOpen} inset-0 transition-all duration-500 z-[1002] bg-black opacity-70 w-full h-screen`}
    >
      <div
        className={`text-white ${navOpen} fixed flex flex-col justify-center h-full transition-all duration-500 delay-300 w-[80%] sm:w-[60%] bg-blue-900 space-y-6 z-[1050]`}
      >
        {/* Close Icon */}
        <CgClose
          onClick={closeNav}
          className="absolute top-[0.7rem] right-[1.4rem] sm:w-8 sm:h-8 w-6 h-6 cursor-pointer"
        />

        {/* Nav Links */}
        {NavLinks.map((link) => (
          <Link href={link.url} key={link.id}>
            <p className="text-white w-fit text-xl ml-12 border-b-[1.5px] pb-1 border-white sm:text-[30px]">
              {link.label}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MobileNav;
