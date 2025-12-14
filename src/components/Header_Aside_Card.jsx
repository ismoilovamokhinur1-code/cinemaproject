import React from "react";
// import { Smartphone } from "../assets";

export const Header_Aside_Card = ({title, imageUrl}) => {
  return (
    <>
      <div className="container">
        {/* card */}
        <div className="mt-12 relative right-9">
          <div className="border-[1px] border-zinc-700 p-8 rounded-lg w-[400px] h-[260px] bg-gradient-to-r from-[#0F0F0F] via-[#262626] to-zinc-700">
            <div className="flex space-x-5">
              <div className="bg-[#141414] w-[72px] h-[72px] rounded-lg pl-4 pt-4">
                {/* <Smartphone /> */}
                {imageUrl}
              </div>
              <h2 className="text-white text-xl pt-4">{title}</h2>
            </div>

            <p className="text-[#999999] pt-6 w-11/12 text-justify">
              StreamVibe is optimized for both Android and iOS smartphones.
              Download our app from the Google Play Store or the Apple App Store
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
