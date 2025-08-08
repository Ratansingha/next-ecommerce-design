import Link from 'next/link';
import React from 'react';
import Menu from './Menu';
import Image from 'next/image';
import SearchBar from './SearchBar';
import NavIcon from './NavIcon';

const NavBar = () => {
  return (
    <div className="h-20 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64">

      <div className=" h-full  flex items-center justify-between md:hidden">

        {/* MOBILE */}
        <Link href="/">
          <div className="text-2xl tracking-wide">RATAN</div>
        </Link>
        {/* MENU */}
        <Menu />
      </div>

      {/* Bigger screen */}
      <div className="hidden md:flex items-center justify-center gap-8 h-full">

        {/* LEFT */}
        <div className="w-1/3 xl:w-1/2 flex items-center gap-10">
          <Image src="/logos.png" alt="" width={35} height={35}/>
          <Link href="/">
            <div className="text-2xl tracking-wide">RATAN</div>
          </Link>
          <div className="hidden xl:flex gap-4">
          <Link href="/">HomePage</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/deals">Deals</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          </div>
        </div>


        {/* RIGHT */}
        <div className="w-2/3 xl:w-1/2 flex items-center justify-between gap-8">
        <SearchBar/>
        <NavIcon/>
        </div>

      </div>

    </div>
  );
}

export default NavBar
