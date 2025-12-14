import React from "react";
import { FooterSide, MovieSide, ShowsSide } from "../components";
import { HeaderBacground } from "../components/Header/HeaderBacground";

export const Movies = () => {
  return (
    <>
      <div className="container bg-[#141414] h-full relative w-[1250px]">
        <HeaderBacground />
        <div className="relative bottom-80">
          <MovieSide />
          <ShowsSide />
        </div>
        <HeaderBacground />
        <div className="right-6 relative">
        <FooterSide />

        </div>
      </div>
    </>
  );
};
