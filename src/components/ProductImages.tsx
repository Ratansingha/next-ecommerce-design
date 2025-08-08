"use client"

import Image from 'next/image'
import React, { useState } from 'react'

const images=[
    {
    id:1,
    url:"/product/product3.jpg"
    },
    
    {
    id:2,
    url:"/product/product4.jpg"
    },
    {
    id:3,
    url:"/product/product5.jpg"
    },
    {
    id:4,
    url:"/product/product6.jpg"
    },

]

const ProductImages = () => {
    const [index,setIndex]= useState(0);
  return (
    <div className=" ">
      <div className="relative h-[500px]">
        <Image
          className="object-contain rounded-md"
          src={images[index].url}
          alt=""
          fill
          sizes="50vw"
        />
      </div>
      <div className="flex justify-between gap-4 mt-8">
        {images.map((img,i) => (
          <div className=" relative w-1/4 h-32 gap-4 mt-8 cursor-pointer" key={img.id} onClick={()=>setIndex(i)}>
            <Image
              className="object-contain rounded-md"
              src={img.url}
              alt=""
              fill
              sizes="50vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductImages
