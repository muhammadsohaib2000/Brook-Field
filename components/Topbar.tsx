"use client";

import Link from "next/link";
import { AiOutlineClose } from "react-icons/ai";
import { useState } from "react";

// components/Topbar.tsx
const Topbar = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div
      className={`bg-[#2aa3c2] text-center relative overflow-hidden transition-all duration-500 ${
        isVisible ? "h-auto py-2.5 opacity-100" : "h-0 py-0 opacity-0"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between relative">
        <h3 className="text-white text-lg xs:text-sm sm:text-sm md:text-lg lg:text-xl font-normal mr-6 leading-snug md:leading-normal text-center">
          LIMITED TIME OFFER! Save BIG with lower interest rates on select homes*!{" "}
          <Link href="#" className="text-white underline hover:text-[#011b47]">
            Explore All Promotions
          </Link>
        </h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-white text-sm w-6 h-6 rounded-full border-2 border-white flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
        >
          <AiOutlineClose className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default Topbar;
