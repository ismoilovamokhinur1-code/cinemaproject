import React from "react";
import { MainAPI, MainCarousel, ShowsFifthCarousel, ShowsFourthCarousel, ShowsThirdCarousel } from "../components";

export const ShowsSide = () => {
  return (
    <>
      <div className="mt-32 border border-[#262626] top-40 relative rounded-2xl w-[1220px]">
        <button className="ml-6 bottom-6 relative bg-[#E60000] rounded-lg w-[116px] h-[50px] text-white text-xl">
          Shows
        </button>
        <MainAPI />
        <MainCarousel />
        <ShowsThirdCarousel/>
        <ShowsFourthCarousel/>
        <ShowsFifthCarousel/>
      </div>
    </>
  );
};
