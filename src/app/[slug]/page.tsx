import Add from '@/components/Add';
import CustomProduct from '@/components/CustomProduct';
import ProductImages from '@/components/ProductImages';
import React from 'react'

const SinglePage = () => {
  return (
    <div className="relative px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 flex flex-col lg:flex-row gap-16 ">
      {/* IMG */}
      <div className="w-full lg:w-1/2 lg:sticky top-20 h-max">
        <ProductImages />
      </div>

      {/* TEXTS */}
      <div className="w-full lg:w-1/2 flex flex-col gap-6">
        <h1 className="text-4xl font-medium ">Product Name</h1>
        <p className="text-gray-500">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex, velit
          quaerat reiciendis impedit magnam unde deleniti illum exercitationem
          modi incidunt.
        </p>
        <div className="h-[2px] bg-gray-200 " />
        <div className="flex items-center gap-4">
          <h3 className="text-xl text-gray-500 line-through">$46</h3>
          <h2 className="font-medium text-2xl">$56</h2>
        </div>
        <div className="h-[2px] bg-gray-200 " />
        <CustomProduct />
        <Add />
        <div className="h-[2px] bg-gray-200 " />
        <div className="text-sm">
            <h4 className="font-medium mb-4">Title</h4>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim voluptates magnam cupiditate possimus rem officiis inventore vel ipsa. Delectus repellendus aperiam eum nisi consectetur veniam hic labore porro velit molestiae.</p>
        </div>
        <div className="text-sm">
            <h4 className="font-medium mb-4">Title</h4>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim voluptates magnam cupiditate possimus rem officiis inventore vel ipsa. Delectus repellendus aperiam eum nisi consectetur veniam hic labore porro velit molestiae.</p>
        </div>
        <div className="text-sm">
            <h4 className="font-medium mb-4">Title</h4>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim voluptates magnam cupiditate possimus rem officiis inventore vel ipsa. Delectus repellendus aperiam eum nisi consectetur veniam hic labore porro velit molestiae.</p>
        </div>
        <div className="text-sm">
            <h4 className="font-medium mb-4">Title</h4>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim voluptates magnam cupiditate possimus rem officiis inventore vel ipsa. Delectus repellendus aperiam eum nisi consectetur veniam hic labore porro velit molestiae.</p>
        </div>
      </div>
    </div>
  );
}

export default SinglePage;
