"use client";

import Link from "next/link";
import { useState } from "react";
import { IoMdSearch } from "react-icons/io";
import { FaMapMarkerAlt } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import FilterPopup from "./FilterPopup";
import Image from "next/image";
interface HeaderProps {
  selectedTab: string;
  setSelectedTab: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ selectedTab, setSelectedTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const togglePopup = () => setIsOpen(!isOpen);
  return (
    <>
      <header className="bg-white z-10 w-full">
        <div className="py-4 px-6 flex items-center justify-between flex-wrap">
          <Link href="#">
            <Image
              src="/images/logo.png"
              width={100}
              height={50}
              alt="Logo"
              className="max-w-full"
            />
          </Link>
          <div className="hidden lg:block w-[498px]">
            <form className="flex items-center py-1 px-2 border border-gray-400 rounded-full bg-white">
              <FaMapMarkerAlt className="text-2xl ml-4" />
              <input
                type="text"
                placeholder="Find Your Home"
                className="text-lg font-semibold outline-none text-gray-600 bg-white pl-4 pr-3 w-full"
              />
              <button type="submit" className="p-2 rounded-full bg-[#47bad7]">
                <IoMdSearch className="text-2xl text-white" />
              </button>
            </form>
          </div>
          <div className="lg:hidden">
            <GiHamburgerMenu
              className="text-3xl cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
            />
          </div>
          <nav className={`lg:flex items-center gap-6 hidden`}>
            <Link
              href="#"
              className="text-lg font-semibold text-[#001629] hover:text-[#2aa3c2]"
            >
              About
            </Link>
            <Link
              href="#"
              className="text-lg font-semibold text-[#001629] hover:text-[#2aa3c2]"
            >
              Where we build
            </Link>
          </nav>
        </div>
        {menuOpen && (
          <div className="lg:hidden flex flex-col items-center bg-white p-4 space-y-3">
            <Link
              href="#"
              className="text-lg font-semibold text-[#001629] hover:text-[#2aa3c2]"
            >
              About
            </Link>
            <Link
              href="#"
              className="text-lg font-semibold text-[#001629] hover:text-[#2aa3c2]"
            >
              Where we build
            </Link>
          </div>
        )}
        <div className="hidden md:hidden xs:hidden lg:block xl:block 2xl:block py-[10px] px-[36px]">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-[4px]">
              <ul className="flex items-center p-[3px] rounded-[8px] border border-[#aab1b7]">
                <li>
                  <a
                    href="#tabs-1"
                    onClick={() => setSelectedTab("#tabs-1")}
                    className={`text-[14px] font-normal px-[16px] py-[8px] rounded-[8px] flex items-center justify-center ${
                      selectedTab === "#tabs-1"
                        ? "bg-[#011b47] text-white"
                        : "text-[#003666] hover:bg-[#edf5fa]"
                    }`}
                  >
                    Quick Move-In
                    <span className="ml-[6px] text-[10px] font-medium text-[#011b47] bg-[#edf5fa] px-[6px] py-[4px] rounded-[8px]">
                      2
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href="#tabs-2"
                    onClick={() => setSelectedTab("#tabs-2")}
                    className={`text-[14px] font-normal px-[16px] py-[8px] rounded-[8px] flex items-center justify-center ${
                      selectedTab === "#tabs-2"
                        ? "bg-[#011b47] text-white"
                        : "text-[#003666] hover:bg-[#edf5fa]"
                    }`}
                  >
                    Floor Plans
                    <span className="ml-[6px] text-[10px] font-medium text-[#011b47] bg-[#edf5fa] px-[6px] py-[4px] rounded-[8px]">
                      4
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <ul className="flex items-center">
                <li>
                  <a className="text-[14px] font-normal text-[#003666] py-[8px] px-[12px] rounded-[8px] cursor-pointer border border-[#aab1b7] mr-[12px] hover:bg-[#011b47] hover:text-white transition-all duration-500">
                    Price Range
                  </a>
                </li>
                <li>
                  <a className="text-[14px] font-normal text-[#003666] py-[8px] px-[12px] rounded-[8px] cursor-pointer border border-[#aab1b7] mr-[12px] hover:bg-[#011b47] hover:text-white transition-all duration-500">
                    Beds & Baths
                  </a>
                </li>
                <li>
                  <a className="text-[14px] font-normal text-[#003666] py-[8px] px-[12px] rounded-[8px] cursor-pointer border border-[#aab1b7] mr-[12px] hover:bg-[#011b47] hover:text-white transition-all duration-500">
                    Home Type
                  </a>
                </li>
                <li>
                  <a className="text-[14px] font-normal text-[#003666] py-[8px] px-[12px] rounded-[8px] cursor-pointer border border-[#aab1b7] mr-[12px] hover:bg-[#011b47] hover:text-white transition-all duration-500">
                    Square Feet
                  </a>
                </li>
                <li>
                  <a className="text-[14px] font-normal text-[#003666] py-[8px] px-[12px] rounded-[8px] cursor-pointer border border-[#aab1b7] mr-[12px] hover:bg-[#011b47] hover:text-white transition-all duration-500">
                    Availability
                  </a>
                </li>
                <li>
                  <a
                    onClick={togglePopup}
                    className="text-[14px] font-normal text-[#003666] py-[8px] px-[12px] rounded-[8px] cursor-pointer border border-[#aab1b7] mr-[12px] hover:bg-[#011b47] hover:text-white transition-all duration-500"
                  >
                    More Filters
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <button className="bg-[#2aa3c2] text-white text-xl font-normal px-3 py-1 rounded-full hover:bg-[#011b47] hover:text-white transition-all duration-500">
                Contact our Team
              </button>
            </div>
          </div>
        </div>
      </header>
      {isOpen && <FilterPopup togglePopup={togglePopup} />}
    </>
  );
};

export default Header;
