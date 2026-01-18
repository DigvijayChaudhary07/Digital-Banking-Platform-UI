import React from "react";

const RightContent3 = () => {
  return (
    <div className="w-full max-w-xl aspect-square grid grid-cols-2 grid-rows-2 gap-4">
      <div className="row-span-1 col-span-1 rounded-3xl overflow-hidden bg-gray-200">
        <img
          src="https://media.istockphoto.com/id/1157353769/photo/shopping-cart-with-cardboard-boxes-with-a-pattern-of-trading-carts-and-a-green-up-arrow.webp?a=1&b=1&s=612x612&w=0&k=20&c=tcXmxU2AdePSwI_Lv8g83G1_I-mbFIFfqc9eVmZIbWQ="
          alt=""
          className="object-cover object-right w-full h-full"
        />
      </div>

      <div className="row-span-1 col-span-1 rounded-3xl bg-lime-300 flex flex-col items-center justify-center text-center p-6">
        <div className="mb-3 text-5xl">
          <div className="w-10 h-10  rounded-full " />
          <i class="ri-shopping-cart-2-line"></i>
        </div>
        <p className="text-2xl font-medium text-gray-800 ">
          Trends of moving from retail to e-Tail
        </p>
      </div>

      <div className="row-span-1 col-span-1 rounded-3xl bg-blue-400 flex flex-col items-center justify-center text-center p-6">
        <div className="mb-3 text-6xl text-white">
          <div className="w-10 h-10  rounded-full" />{" "}
          <i class="ri-bar-chart-2-line"></i>
        </div>
        <p className="text-2xl font-medium  text-white">
          Fast-growing market segment
        </p>
      </div>

      <div className="row-span-1 col-span-1 rounded-3xl overflow-hidden bg-gray-300">
        <img
          src="https://i.pinimg.com/736x/6b/d6/96/6bd6964de7983de01585223608f8acfd.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default RightContent3;
