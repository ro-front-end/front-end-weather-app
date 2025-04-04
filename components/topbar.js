"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  { id: 1, name: "Weather App", href: "/" },
  { id: 2, name: "About", href: "/about" },
  { id: 3, name: "Contact", href: "/contact" },
];

function Topbar() {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  const closeMenu = () => {
    setShowMenu(false);
  };

  return (
    <nav className="bg-black py-4 px-6 items-center flex justify-between relative">
      <Link href="/">
        <Image
          src="/logo-weather.png"
          alt="Logo"
          width={40}
          height={40}
          className="rounded-xl"
        />
      </Link>

      <button className="flex flex-col" onClick={toggleMenu}>
        <span
          className={`bg-orange-50 w-8 h-[.3rem] mb-1 transition-all duration-300 ease-in-out ${
            showMenu ? "bg-orange-700 rotate-45 translate-y-[.8rem]" : ""
          }`}
        ></span>
        <span
          className={`bg-orange-50 w-8 h-[.3rem] mb-1 transition-all duration-300 ease-in-out ${
            showMenu ? "opacity-0" : ""
          }`}
        ></span>
        <span
          className={`bg-orange-50 w-8 h-[.3rem] mb-1 transition-all duration-300 ease-in-out ${
            showMenu ? "bg-orange-700 -rotate-45 -translate-y-1" : ""
          }`}
        ></span>
      </button>

      {showMenu ? (
        <ul className="absolute right-0 top-[4.5rem] z-10 bg-cyan-500 p-8 flex flex-col gap-4">
          {links.map((link) => (
            <li onClick={closeMenu} key={link.id}>
              <Link href={link.href}>{link.name}</Link>{" "}
            </li>
          ))}
        </ul>
      ) : null}
    </nav>
  );
}

export default Topbar;
