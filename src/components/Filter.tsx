import React from 'react'

const Filter = () => {
  return (
    <div className="mt-12 flex justify-between">
      {/* LEFT*/}
      <div className="flex gap-6 flex-wrap ">
        <select
          className="py-2 px-4 rounded-2xl text-xs font-medium bg-[#EBEDED]"
          name="type"
          id=""
        >
          <option>Type</option>
          <option value="physical">Physical</option>
          <option value="digital">Digital</option>
        </select>

        <input
          type="text"
          name="min"
          placeholder="min price"
          className="text-xs rounded-2xl pl-2 w-24 ring-1 ring-gray-400 "
        />

        <input
          type="text"
          name="min"
          placeholder="max price"
          className="text-xs rounded-2xl pl-2 w-24 ring-1 ring-gray-400 "
        />

        <select
          className="py-2 px-4 rounded-2xl text-xs font-medium bg-[#EBEDED]"
          name="type"
          id=""
        >
          <option>Type</option>
          <option value="physical">Physical</option>
          <option value="digital">Digital</option>
        </select>

        <select
          className="py-2 px-4 rounded-2xl text-xs font-medium bg-[#EBEDED]"
          name="size"
          id=""
        >
          <option>Size</option>

          <option value="digital">Digital</option>
        </select>

        <select
          className="py-2 px-4 rounded-2xl text-xs font-medium bg-[#EBEDED]"
          name="color"
          id=""
        >
          <option>All Filter</option>

          <option value="digital">Digital</option>
        </select>
      </div>

      {/* RIGHT*/}
      <div className="">
        <select
          className="py-2 px-4 rounded-2xl text-xs font-medium bg-white  ring-1 ring-gray-400 "
          name="sortBy"
          id=""
        >
          <option>Sort By</option>
          <option value="">Price (low to high)</option>
          <option value="">Price (hight to low)</option>
          <option value="">Newest</option>
          <option value="">Oldest</option>
        </select>
      </div>
    </div>
  );
}

export default Filter
