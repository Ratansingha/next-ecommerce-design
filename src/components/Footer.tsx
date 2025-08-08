import Image from "next/image";
import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <div className="py-24 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 bg-gray-100 text-sm mt-24 ">
      {/* TOP */}
      <div className="flex flex-col  justify-between  gap-24  md:flex-row">
        {/* Left */}
        <div className="w-full md:w-1/2 lg:w-1/4 flex flex-col gap-8">
          <Link href="/">
            <div className="text-2xl tracking-wide">RATAN</div>
          </Link>
          <p>580 Chaksoilla road, manda naogoan, manda Rajshahi</p>
          <span className="font-semibold">ratankumar@gmail.com</span>
          <span className="font-semibold">+88 017 346 56780</span>
          <div className="flex gap-6">
            <Image
              className="cursor-pointer hover:scale-150 duration-200"
              src="/facebooks.png"
              alt=""
              width={16}
              height={16}
            />
            <Image
              className="cursor-pointer hover:scale-150 duration-200"
              src="/instagrams.png"
              alt=""
              width={16}
              height={16}
            />
            <Image
              className="cursor-pointer hover:scale-150 duration-200"
              src="/youtube.png"
              alt=""
              width={16}
              height={16}
            />
            <Image
              className="cursor-pointer hover:scale-150 duration-200"
              src="/pinterests.png"
              alt=""
              width={16}
              height={16}
            />
            <Image
              className="cursor-pointer hover:scale-150 duration-200"
              src="/x1.png"
              alt=""
              width={16}
              height={16}
            />
          </div>
        </div>

        {/* Center */}
        <div className="hidden lg:flex justify-between w-1/2">
          <div className="flex flex-col gap-6">
            <h1 className="font-medium text-lg">COMPANY</h1>
            <div className="flex flex-col justify-between gap-6">
              <Link href="">About Us</Link>
              <Link href="">Careers</Link>
              <Link href="">Affiliates</Link>
              <Link href="">Blog</Link>
              <Link href="">Contact Us</Link>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h1 className="font-medium text-lg">SHOP</h1>
            <div className="flex flex-col justify-between gap-6">
              <Link href="">New Arrivals</Link>
              <Link href="">Accessories</Link>
              <Link href="">Men</Link>
              <Link href="">Women</Link>
              <Link href="">All Products</Link>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h1 className="font-medium text-lg">HELP</h1>
            <div className="flex flex-col justify-between gap-6">
              <Link href="">Customs Service</Link>
              <Link href="">My Account</Link>
              <Link href="">Find a Store</Link>
              <Link href="">Legal & Privacy</Link>
              <Link href="">Gift Card</Link>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className=" w-full md:w-1/2 lg:w-1/4 flex flex-col gap-8">
          <h1 className="font-medium text-lg">Subscribe</h1>
          <p>
            Be the first to get the latest mews about trends promotions, and
            much more!
          </p>
          <div className="flex">
            <input
              type="text"
              placeholder="Email Address"
              className="p-4 w-3/4 outline-none ring-1 ring-gray-300 rounded mr-2"
            />
            <button className="w-1/4 bg-[#F35c7A] text-white rounded">
              JOIN
            </button>
          </div>
          <div className="flex gap-8">
            <Image
              className="cursor-pointer hover:scale-150 duration-200"
              src="/discover.png"
              alt=""
              width={40}
              height={20}
            />
            <Image
              className="cursor-pointer hover:scale-150 duration-200"
              src="/skrill.png"
              alt=""
              width={40}
              height={20}
            />
            <Image
              className="cursor-pointer hover:scale-150 duration-200"
              src="/paypal.png"
              alt=""
              width={40}
              height={20}
            />
            <Image
              className="cursor-pointer hover:scale-150 duration-200"
              src="/mastercard.png"
              alt=""
              width={40}
              height={20}
            />
            <Image
              className="cursor-pointer hover:scale-150 duration-200"
              src="/visa.png"
              alt=""
              width={40}
              height={20}
            />
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-16">
        <div className="text-lg">🏛 2025 Ratan Shop</div>
        <div className="flex flex-col gap-8 md:flex-row">
          <div className="">
            <span className="text-gray-500 mr-4 text-lg">Language</span>
            <span className="font-medium text-lg">Bangla</span>
          </div>
          <div className="">
            <span className="text-gray-500 mr-4 text-lg">Currency</span>
            <span className="font-medium text-lg">$ USD</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
