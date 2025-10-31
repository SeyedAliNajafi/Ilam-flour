import React from "react";

function Founder() {
  return (
    <div className="">
      <svg
        className="w-full h-[50px] md:h-[100px]"
        viewBox="0 0 1000 100"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          className="fill-secondary"
          d="
    M0,100 
    L0,0 
    L500,100 
    L1000,0 
    L1000,100 
    Z
  "
        />
      </svg>
      <div className="bg-secondary flex justify-center">
        <div className="max-w-[1200px] flex flex-col justify-center items-center text-white gap-y-6 my-10">
          <h3 className="text-white text-2xl font-semibold mt-1 md:mt-0">
            معرفی بنیانگذاران
          </h3>
          <img
            className="aspect-square w-38 rounded-full"
            src="/founder.jpg"
            alt=""
          />
          <h4 className="font-bold text-2xl">مرحوم نعمتی - مرحوم قوچی</h4>
          <p className="text-center leading-[2.3] lg:leading-7 px-4">
            معرفی کوتاه شخصیت‌های حاج آقا قوچی و حاج آقا نعمتی موسسان شرکت آرد
            ایلام، این دو بزرگوار با بیش از ۶۵ سال تلاش و فعالیت شبانه روزی
            بنیانگذاران این مجموعه صنعتی و بازرگانی می‌باشند که در حال حاضر در
            قالب شرکت آرد ایلام به صورت کاملا خصوصی و خانوادگی اداره می‌شود.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Founder;
