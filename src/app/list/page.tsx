import Filter from '@/components/Filter';
import ProductList from '@/components/ProductList';
import Image from 'next/image';
import React from 'react'

const ListPage = () => {
  return (
    <div className=" relative px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64">
      {/* CAMPAIN */}
      <div className="hidden bg-pink-50 px-4 sm:flex justify-between h-64">
        {/* Text Container*/}
        <div className="w-2/3 flex flex-col items-center justify-center gap-8">
          <h1 className="text-4xl font-semibold leading-[48px] text-gray-700">
            Grab up to 50% off on Selected Products
          </h1>
          <button className="rounded-3xl bg-[#F35c7A] text-white w-max py-3 px-5 cursor-pointer text-sm">
            Buy Now
          </button>
        </div>

        {/* Image Container*/}
        <div className="relative w-1/3 h-full">
          <Image className="object-contain" src="/people/woman.png" alt="" fill />
        </div>
      </div>
      {/* FILTER*/}
      <Filter />
      {/* PRODUCTS*/}
      <h1 className="mt-12 mb-5 text-xl font-semibold">All Products For you !!</h1>
      <ProductList/>
    </div>
  );
}

export default ListPage
