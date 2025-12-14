import React from "react";
import { MappingAside } from "../components";


export const Header_Aside = () => {
  return (
    <>
      <div className="container">
        <div className="relative right-3">
          <h2 className="text-white md:text-3xl text-xl w-[28%] md:w-full">
            We Provide you streaming experience across various devices.
          </h2>
          <p className="text-[#999999] pt-3 w-11/12 md:w-full w-[30%]">
            With StreamVibe, you can enjoy your favorite movies and TV shows
            anytime, anywhere. Our platform is designed to be compatible with a
            wide range of devices, ensuring that you never miss a moment of
            entertainment.
          </p>
        </div>
        <MappingAside/>
      </div>
    </>
  );
};
