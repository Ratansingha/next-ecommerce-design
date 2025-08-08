"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import CartModel from "./CartModel";


const NavIcon = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const router = useRouter();
  const isLoggedIn = false;

  const handleProfile = () => {
    if (!isLoggedIn) {
      router.push("/login");
    }
    setIsProfileOpen((prev) => !prev);
  };

  return (
    <div className="flex items-center gap-4 xl:gap-6 relative">
      <Image
        className="cursor-pointer"
        src="/profile.png"
        alt=""
        width={25}
        height={25}
        onClick={handleProfile}
      />

      {isProfileOpen && (
        <div className="absolute p-4 rounded-md top-12 left-0 text-sm shadow-[0_3px_10px_rgb(0,0,0,0.2)] z-20">
          <Link href="/profile">Profile</Link>
          <div className="mt-2 cursor-pointer">Logout</div>
        </div>
      )}
      
      <Image
        className="cursor-pointer"
        src="/notification.png"
        alt=""
        width={25}
        height={25}
      />
      <div
        className="relative cursor-pointer"
        onClick={() => setIsCartOpen((prev) => !prev)}
      >
        <Image
          className="cursor-pointer"
          src="/cart.png"
          alt=""
          width={25}
          height={25}
        />
        <div className="absolute -top-4 -right-3 w-6 h-6 bg-[#F35c7A] rounded-full text-white text-sm text-center flex items-center justify-center">
          3
        </div>
        {isCartOpen && <CartModel />}
      </div>
    </div>
  );
};

export default NavIcon;
