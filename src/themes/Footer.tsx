import { toPersianNumbers } from "@/utils/toPersianNumbers";
import Link from "next/link";
import React from "react";

function Footer() {
  return (
    <div className="bg-black flex justify-center relative" id="5">
      <img
        className=" absolute top-0 right-0 w-full h-full object-cover brightness-[25%]"
        src="/TAK.png"
        alt=""
      />
      <div className="max-w-[1200px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10   gap-x-4 mt-8 mb-12 z-50">
        <div className="flex flex-col w-full px-4 lg:px-0">
          <p className="text-white mb-2.5">دسترسی سریع</p>
          <hr className="w-full h-[1px] text-white bg-white mb-4 " />
          <ul className="list-disc text-white space-y-3.5 mr-5">
            <li className="text-primary font-semibold">
              <Link
                target="_blank"
                href="https://gtcilam.ir"
                className="text-primary font-semibold"
              >
                اداره کل غله و خدمات بازرگانی استان ایلام
              </Link>
            </li>
            <li className="text-primary font-semibold">
              <Link
                target="_blank"
                href="https://gtc-apg.bki.ir/Access/Login.aspx"
                className="text-primary font-semibold"
              >
                سامانه خرید تضمینی گندم
              </Link>
            </li>
            <li className="text-primary font-semibold">
              <Link
                target="_blank"
                href="https://academi.gtc.ir"
                className="text-primary font-semibold"
              >
                آکادمی ملی نان
              </Link>
            </li>
          </ul>
        </div>
        <div className="flex flex-col w-full px-4 lg:px-0">
          <p className="text-white mb-2.5">اطلاعات تماس</p>
          <hr className="w-full h-[1px] text-white bg-white mb-4 " />
          <div className="space-y-6">
            <div className="flex gap-x-2.5 items-center text-white hover:text-primary transition-all duration-300 ">
              <svg
                className="size-6 fill-current "
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 384 512"
              >
                <path d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z" />
              </svg>
              <p>ایلام جاده كمربندی نرسیده به میدان امام حسین</p>
            </div>
            <div className="flex gap-x-2.5 items-center text-white hover:text-primary transition-all duration-300 ">
              <svg
                className="size-6 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z" />
              </svg>
              <p>{toPersianNumbers("08412221716")}</p>
            </div>
            <div className="flex gap-x-2.5 items-center text-white hover:text-primary transition-all duration-300 ">
              <svg
                className="size-6 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <path d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48L48 64zM0 176L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-208L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z" />
              </svg>
              <p>info@ilamflour.ir</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col w-full px-4 lg:px-0">
          <p className="text-white mb-2.5">ساعات کاری</p>
          <hr className="w-full h-[1px] text-white bg-white mb-4 " />
          <div className="flex flex-col text-white space-y-3">
            {[
              { day: "شنبه", time: "14 تا 16" },
              { day: "یک‌شنبه", time: "10 تا 12" },
              { day: "دوشنبه", time: "16 تا 18" },
              { day: "سه‌شنبه", time: "12 تا 14" },
              { day: "چهارشنبه", time: "9 تا 11" },
              { day: "پنج‌شنبه", time: "13 تا 15" },
              { day: "جمعه", time: "تعطیل" },
            ].map(({ day, time }, i) => (
              <div key={i} className="flex items-center justify-between w-full">
                <span className="whitespace-nowrap">{day}</span>
                <hr className="flex-grow border-t border-white mx-2" />
                <span className="whitespace-nowrap">
                  {toPersianNumbers(time)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
