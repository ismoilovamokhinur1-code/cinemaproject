import React from "react";
import { FooterSide, Main, SupportSide } from "../components";
import { HeaderBacground } from "../components/Header/HeaderBacground";

export const Support = () => {
  return (
    <>
      {/* <HeaderBacground/> */}
     <div>
       <SupportSide />
      <div className="container relative left-4">
        <div className="relative md:top-32 top-60 right-16">
          <Main />
        </div>
        <div className="relative top-72 right-8">
          <HeaderBacground />
          <div className="right-5 relative">
            <FooterSide />
          </div>
        </div>
      </div>
     </div>
    </>
  );
};
