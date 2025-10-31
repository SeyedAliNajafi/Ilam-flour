import React from "react";

function Hero() {
  return (
    <div className="-translate-y-8 flex flex-col items-center bg-secondary">
      <div className="w-full relative">
        <img
          className="w-full lg:h-[64vh] aspect-square lg:aspect-auto object-cover brightness-50"
          src="/Hero.jpg"
          alt=""
        />
        <div className="absolute inset-0 flex justify-center items-center text-white">
          <div className="flex flex-col items-center lg:items-start text-center md:text-start max-w-xl">
            <h1 className="font-bold text-2xl lg:text-4xl text-center ">
              شرکت آرد تولیدی ایلام
            </h1>
            <p className="mt-2 lg:text-nowrap">
              شرکت آرد تولیدی ایلام، با بیش از ۴۰ سال سابقه اجرایی و با اتکا به
              ظرفیت بالای خود آماده خدمت به شما می‌باشد.
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-[1200px] flex flex-col md:flex-row  items-center gap-x-10 lg:mb-10 ">
        <div className="bg-[#d7ebff] w-full md:w-70 lg:w-86 px-10 py-12 rounded-xl relative -translate-y-20 font-semibold">
          <p className="text-primary text-center font-extrabold text-nowrap">
            معرفی شرکت تولیدی آرد ایلام
          </p>
          <p className="mt-4 ">
            این کارخانه پس از موفقیت‌های لازم در سال ۱۳۶۴ در استان ایلام، شهر
            ایلام با ۷۰ پرسنل، به عنوان اولین شرکت تولیدی آراد در استان ایلام
            افتتاح شد.
          </p>
          <div className="w-full h-px bg-black my-5" />
          <p className="mt-4">
            این شرکت دارای ظرفیت تولید بیش از 500 تن آرد در روز می باشد و تمامی
            ماشین آلات این شرکت از برند بولر از کشور سوییس می باشد.
          </p>
          <p className="mt-4 font-bold text-nowrap">
            کیفیت در تولید حرفه ای، اعتبار کار ماست
          </p>
        </div>
        <div className="flex flex-col gap-y-10">
          <div className="text-white hover:bg-gray-100/20 rounded-xl p-4 transition-all duration-[440ms] cursor-pointer text-center lg:text-right">
            <h3 className="text-lg font-bold">ظرفیت تولیدی</h3>
            <p>- - - - - - - -</p>
            <p className="text-[#F8F5F0] text-sm font-semibold">
              آرد ایلام به وسیله بروزترین تکنولوژی، توانایی تولید روزانه بیش از
              500 تن آرد را دارا می باشد.{" "}
            </p>
          </div>
          <div className="text-white hover:bg-gray-100/20 rounded-xl p-4 transition-all duration-[440ms] cursor-pointer text-center lg:text-right">
            <h3 className="text-lg font-bold">ظرفیت تولیدی</h3>
            <p>- - - - - - - -</p>
            <p className="text-[#F8F5F0] text-sm font-semibold">
              آرد ایلام به وسیله بروزترین تکنولوژی، توانایی تولید روزانه بیش از
              500 تن آرد را دارا می باشد.{" "}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-y-10" id="1">
          <div className="text-white hover:bg-gray-100/20 rounded-xl p-4 transition-all duration-[440ms] cursor-pointer text-center lg:text-right">
            <h3 className="text-lg font-bold">ظرفیت تولیدی</h3>
            <p>- - - - - - - -</p>
            <p className="text-[#F8F5F0] text-sm font-semibold">
              آرد ایلام به وسیله بروزترین تکنولوژی، توانایی تولید روزانه بیش از
              500 تن آرد را دارا می باشد.{" "}
            </p>
          </div>
          <div className="text-white hover:bg-gray-100/20 rounded-xl p-4 transition-all duration-[440ms] cursor-pointer text-center lg:text-right mb-5 md:mb-0">
            <h3 className="text-lg font-bold">ظرفیت تولیدی</h3>
            <p>- - - - - - - -</p>
            <p className="text-[#F8F5F0] text-sm font-semibold">
              آرد ایلام به وسیله بروزترین تکنولوژی، توانایی تولید روزانه بیش از
              500 تن آرد را دارا می باشد.{" "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
