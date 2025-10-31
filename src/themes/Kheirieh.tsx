import React from "react";
import NavBar from "./NavBar";
import Hero from "./Hero";
import PicGallery from "./PicGallery";
import Features from "./Features";
import AboutUs from "./AboutUs";
import Founder from "./Founder";
import Footer from "./Footer";

function Kheirieh() {
  return (
    <div>
      <NavBar />
      <Hero />
      <div className="text-center">
        <p className="text-2xl md:text-4xl font-bold mb-5">
          کیفیت در تولید حرفه ای، اعتبار کار ماست
        </p>
        <p className="text-gray-500 text-sm">
          شرکت تولیدی آرد ایلام با بیش از 40 سال سابقه{" "}
        </p>
      </div>
      <PicGallery />
      <Features />
      <AboutUs />
      <Founder />
      <Footer />
    </div>
  );
}

export default Kheirieh;
