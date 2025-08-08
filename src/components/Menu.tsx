"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const Menu = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="">
      <Image
        className="cursor-pointer"
        src="/menus.png"
        alt=""
        width={28}
        height={28}
        onClick={() => setOpen((prev) => !prev)}
      />
      {open && (
        <div className="absolute top-20 left-0 text-white bg-black  w-full  h-[calc(100vh-80px)]  flex flex-col items-center justify-center gap-8 text-xl z-100">
          <Link href="/">Homepage</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/deals">Deals</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/">Logout</Link>
          <Link href="/login">Cart(1)</Link>
        
        </div>
      )}
    </div>
  );
};

export default Menu;
