import React from "react";
import { MappingArticleHeader } from "../components";

export const Header_Article = () => {
  return (
    <>
      <div className="container">
        <div className="mt-72 md:flex block space-x-20 relative right-3">
          <div className="relative right-2">
            <h2 className="text-white md:text-3xl text-2xl md:w-full w-[28%]">
              Choose the plan that's right for you
            </h2>
            <p className="text-[#999999] text-[14px] pt-2 hover:text-white md:w-full w-[30%]">
              Join StreamVibe and select from our flexible subscription options
              tailored to suit your viewing preferences. Get ready for non-stop
              entertainment!
            </p>
          </div>
          <div className="md:left-16 right-24 mt-4 relative rounded-lg border-1 border-zinc-700 w-[172px] h-[55px] bg-[#0F0F0F] flex p-2">
            <p className="rounded-lg text-zinc-400 ml-2  p-2 hover:bg-[#1A1A1A] hover:text-white">
              Monthly
            </p>

            <p className="rounded-lg text-zinc-400 p-2 ml-2 hover:bg-[#1A1A1A] hover:text-white">
              Yearly
            </p>
          </div>
        </div>

        <MappingArticleHeader />
      </div>
    </>
  );
};
