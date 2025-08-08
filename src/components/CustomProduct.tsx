"use client"

import React from 'react'

const CustomProduct = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="">
        <h4 className="font-medium mb-4">Choose a color</h4>

        <ul className="flex items-center  gap-3">
          <li className=" relative w-8 h-8 rounded-full ring-1 ring-gray-300 cursor-pointer bg-red-500">
            <div className="absolute w-10 h-10 rounded-full ring-2 ring-blue-500 top-1/2 left-1/2 transform -translate-x-1/2  -translate-y-1/2" />
          </li>

          <li className=" relative w-8 h-8 rounded-full ring-1 ring-gray-300 cursor-pointer bg-blue-500"></li>

          <li className=" relative w-8 h-8 rounded-full ring-1 ring-gray-600 cursor-not-allowed ">
            <div className="absolute w-12 h-[2px] bg-red-400 rotate-45 top-1/2 left-1/2 transform -translate-x-1/2  -translate-y-1/2" />
          </li>
        </ul>
      </div>

      <div className="">
        <h4 className="font-medium">Choose a size</h4>
        <ul className="flex items-center gap-3">
          <li className=" ring-1 ring-[#F35c7A] text-[#F35c7A] rounded-md py-1 px-4 text-sm cursor-pointer ">
            Small
          </li>

          <li className=" ring-1 ring-[#F35c7A] text-white bg-[#F35c7A] rounded-md py-1 px-4 text-sm cursor-pointer ">
            Medium
          </li>

          <li className=" ring-1 ring-pink-200 text-white bg-pink-200 rounded-md py-1 px-4 text-sm cursor-not-allowed">
            Large
          </li>
        </ul>
      </div>
    </div>
  );
}

export default CustomProduct
