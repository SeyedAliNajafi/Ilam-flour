import {
  toPersianNumbers,
  toPersianNumbersWithComma,
} from "@/utils/toPersianNumbers";
import React from "react";

function Features() {
  return (
    <div id="3">
      <div className="bg-secondary relative h-fit lg:h-[62vh] flex items-center justify-center">
        <svg
          className="w-full h-[100px] z-50 absolute top-0"
          viewBox="0 0 1000 100"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            className="fill-secondary"
            d="M0,0 L0,100 L500,0 L1000,100 L1000,0 Z"
          />
        </svg>
        <img
          className="absolute top-0 left-0 w-full h-full object-cover brightness-[20%]"
          src="/bg.jpg"
          alt=""
        />
        <div className=" absolute top-28 right-0 flex items-center gap-x-4 ">
          <hr className="w-20 md:w-40 bg-white h-1" />
          <h3 className="text-white text-2xl font-semibold">ویژگی های ما</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 items-center relative max-w-[1200px] place-items-center justify-items-center mt-45 lg:mt-30 mb-5 md:mb-8 lg:mb-0">
          <div className="flex flex-col gap-y-5 hover:mb-5 transition-all duration-500 items-center  md:items-start">
            <img className="w-60 h-40 rounded-2xl" src="/fea.jpg" alt="" />
            <p className="text-gray-400 font-bold">صادرات</p>
            <p className="text-white text-center md:text-right px-4 md:px-0">
              یکی از مهمترین ویژگی های شرکت تولیدی آرد ایلام صادرات به کشور های
              همسایه می باشد.{" "}
            </p>
          </div>
          <div className="flex flex-col gap-y-5 hover:mb-5 transition-all duration-500 items-center md:items-start">
            <img className="w-60 h-40 rounded-2xl" src="/fea.jpg" alt="" />
            <p className="text-gray-400 font-bold">صادرات</p>
            <p className="text-white text-center md:text-right px-4 md:px-0">
              یکی از مهمترین ویژگی های شرکت تولیدی آرد ایلام صادرات به کشور های
              همسایه می باشد.{" "}
            </p>
          </div>
          <div className="flex flex-col gap-y-5 hover:mb-5 transition-all duration-500 items-center md:items-start">
            <img className="w-60 h-40 rounded-2xl" src="/fea.jpg" alt="" />
            <p className="text-gray-400 font-bold">صادرات</p>
            <p className="text-white text-center md:text-right px-4 md:px-0">
              یکی از مهمترین ویژگی های شرکت تولیدی آرد ایلام صادرات به کشور های
              همسایه می باشد.{" "}
            </p>
          </div>
          <div className="flex flex-col gap-y-5 hover:mb-5 transition-all duration-500 items-center md:items-start">
            <img className="w-60 h-40 rounded-2xl" src="/fea.jpg" alt="" />
            <p className="text-gray-400 font-bold">صادرات</p>
            <p className="text-white text-center md:text-right px-4 md:px-0">
              یکی از مهمترین ویژگی های شرکت تولیدی آرد ایلام صادرات به کشور های
              همسایه می باشد.{" "}
            </p>
          </div>
        </div>
      </div>
      <div className="bg-secondary flex justify-center w-full  ">
        <div className="flex items-center justify-between gap-y-10 max-w-[1100px] w-full py-14 flex-col md:flex-row">
          <div className="flex flex-col items-center gap-y-4">
            <p className="text-white text-5xl font-bold">
              {toPersianNumbersWithComma(70) + "+"}
            </p>
            <p className="text-xl text-white font-semibold">نیروی انسانی</p>
          </div>
          <div className="flex flex-col items-center gap-y-4">
            <p className="text-white text-5xl font-bold">
              {toPersianNumbersWithComma(30) + "+"}
            </p>
            <p className="text-xl text-white font-semibold">تجربه کاری</p>
          </div>
          <div className="flex flex-col items-center gap-y-4">
            <p className="text-white text-5xl font-bold">
              {toPersianNumbersWithComma(100000) + "+"}
            </p>
            <p className="text-xl text-white font-semibold">تن ذخیره گندم</p>
          </div>
          <div className="flex flex-col items-center gap-y-4">
            <p className="text-white text-5xl font-bold">
              {toPersianNumbersWithComma(500) + "+"}
            </p>
            <p className="text-xl text-white font-semibold">
              تن تولید آرد در روز
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
