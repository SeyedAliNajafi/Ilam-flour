import React from "react";

function PicGallery() {
  return (
    <div id="2">
      <svg
        className="w-full h-[100px]"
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
      <div className="bg-secondary pb-10">
        <div className="flex gap-x-4 items-center mb-1">
          <hr className="bg-white h-1 w-19 md:w-40 " />
          <h3 className="text-white text-2xl font-semibold mt-1 md:mt-0">
            گالری تصاویر
          </h3>
        </div>
        <p className="text-white mt-1 mr-10 mb-4">
          کارخانه آرد ایلام را در یک نگاه مشاهده کنید.
        </p>
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full  bg-secondary">
          <img
            src="/slideshow.jpg"
            alt=""
            className=" h-full object-cover rounded-xl hover:brightness-50 transition-all"
          />
          <img
            src="/slideshow.jpg"
            alt=""
            className=" h-full object-cover rounded-xl hover:brightness-50 transition-all"
          />
          <img
            src="/slideshow.jpg"
            alt=""
            className=" h-full object-cover rounded-xl hover:brightness-50 transition-all"
          />
          <img
            src="/slideshow.jpg"
            alt=""
            className=" h-full object-cover rounded-xl hover:brightness-50 transition-all"
          />
        </div> */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full bg-secondary">
          {[...Array(4)].map((_, i) => (
            <img
              key={i}
              src="/slideshow.jpg"
              alt=""
              className="w-full h-auto object-cover rounded-xl hover:brightness-50 transition-all"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PicGallery;
