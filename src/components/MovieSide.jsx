import React from "react";
import {
  MainAPI,
  MainCarousel,
  MainFourthCarousel,
  MainThirdCarousel,
  MainFifthCarousel,
} from "../components";

export const MovieSide = () => {
  return (
    <>
      <div className="border border-[#262626] top-40 relative rounded-2xl w-[1220px]">
        <button className="ml-6 bottom-6 relative bg-[#E60000] rounded-lg w-[116px] h-[50px] text-white text-xl">
          Movies
        </button>
        <MainAPI />
        <MainCarousel />
        <MainThirdCarousel />
        <MainFourthCarousel />
        <MainFifthCarousel />
      </div>
    </>
  );
};
