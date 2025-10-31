import React from "react";

function AboutUs() {
  return (
    <div className=" flex justify-center mt-10" id="4">
      <div className="flex flex-col md:flex-row gap-x-4 items-center max-w-[1200px] px-4 gap-y-4">
        <video
          className="md:w-1/2 rounded-2xl"
          playsInline
          controls
          src="/video.mp4"
        ></video>
        <div className="flex flex-col gap-y-3 md:w-1/2">
          <div className="flex gap-x-2.5 items-center">
            <hr className="w-20 h-1 bg-amber-300 text-amber-300" />
            <h3 className="font-extrabold text-2xl">تولیدی آرد ایلام</h3>
          </div>
          <p>با ما بیشتر آشنا شوید</p>
          <p className="font-semibold leading-[1.856]">
            تولیدی ارد ایلام در تاریخ ۱۳۶۴/۰۷/۱۴ با شماره ثبت ۳۷۵ در استان ایلام
            به ثبت رسیده است . در حال حاضر با پروانه بهره برداري صنايع شماره
            425670-60580 صادره به تاريخ 1370/08/11 و پروانه بهره برداري بهداشت
            شماره 4/5/8287/3د صادره به تاريخ 1370/08/22 مشغول فعاليت توليدي و با
            كارت بازرگاني صادره به تاريخ 26/05/1381 شماره 387985 مشغول به فعاليت
            بازرگاني مي باشند
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
