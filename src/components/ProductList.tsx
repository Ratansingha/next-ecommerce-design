import Image from 'next/image'
import Link from 'next/link'
import React from 'react'


const ProductList = () => {
  return (
    <div className="flex gap-x-8 gap-y-16 justify-between flex-wrap ">
      <Link
        href="/test"
        className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[23%]"
      >
        <div className="relative w-full h-80">
          <Image
            src="/product/nature2.jpg"
            alt=""
            fill
            sizes="25vw"
            className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
          />
          <Image
            src="/product/nature1.jpg"
            alt=""
            fill
            sizes="25vw"
            className="absolute object-cover rounded-md "
          />
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Product Name</span>
          <span className="font-semibold">$59</span>
        </div>
        <div className="text-sm text-gray-500">My description</div>
        <button className="w-max rounded-2xl ring-1 ring-[#F35c7A] text-[#F35c7A] py-2 px-4 text-sm hover:bg-[#F35c7A] hover:text-white ">
          Add to Cart
        </button>
      </Link>

      <Link
        href="/test"
        className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]"
      >
        <div className="relative w-full h-80">
          <Image
            src="/product/nature2.jpg"
            alt=""
            fill
            sizes="25vw"
            className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
          />
          <Image
            src="/product/nature1.jpg"
            alt=""
            fill
            sizes="25vw"
            className="absolute object-cover rounded-md "
          />
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Product Name</span>
          <span className="font-semibold">$59</span>
        </div>
        <div className="text-sm text-gray-500">My description</div>
        <button className="w-max rounded-2xl ring-1 ring-[#F35c7A] text-[#F35c7A] py-2 px-4 text-sm hover:bg-[#F35c7A] hover:text-white ">
          Add to Cart
        </button>
      </Link>

      <Link
        href="/test"
        className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]"
      >
        <div className="relative w-full h-80">
          <Image
            src="/product/nature2.jpg"
            alt=""
            fill
            sizes="25vw"
            className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
          />
          <Image
            src="/product/nature1.jpg"
            alt=""
            fill
            sizes="25vw"
            className="absolute object-cover rounded-md "
          />
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Product Name</span>
          <span className="font-semibold">$59</span>
        </div>
        <div className="text-sm text-gray-500">My description</div>
        <button className="w-max rounded-2xl ring-1 ring-[#F35c7A] text-[#F35c7A] py-2 px-4 text-sm hover:bg-[#F35c7A] hover:text-white ">
          Add to Cart
        </button>
      </Link>

      <Link
        href="/test"
        className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]"
      >
        <div className="relative w-full h-80">
          <Image
            src="/product/nature2.jpg"
            alt=""
            fill
            sizes="25vw"
            className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
          />
          <Image
            src="/product/nature1.jpg"
            alt=""
            fill
            sizes="25vw"
            className="absolute object-cover rounded-md "
          />
        </div>
        <div className="flex justify-between">
          <span className="font-medium">Product Name</span>
          <span className="font-semibold">$59</span>
        </div>
        <div className="text-sm text-gray-500">My description</div>
        <button className="w-max rounded-2xl ring-1 ring-[#F35c7A] text-[#F35c7A] py-2 px-4 text-sm hover:bg-[#F35c7A] hover:text-white ">
          Add to Cart
        </button>
      </Link>
    </div>
  );
}

export default ProductList;
 