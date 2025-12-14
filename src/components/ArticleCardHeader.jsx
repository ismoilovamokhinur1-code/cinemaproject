import React from "react";

export const ArticleCardHeader = ({name, price, title}) => {
  return (
    <>
        <div className="mt-16 relative right-[20px]">
          <div className="w-[390px] h-[390px] bg-[#1A1A1A] p-10 rounded-lg">
           <div>
             <h2 className="text-white text-2xl">{name}</h2>
            <p className="text-xl text-[#999999] mt-5 text-justify w-11/12">
             {title}
            </p>
           </div>
            <div className="flex mt-8">
              <h1 className="text-3xl text-white">{price}</h1>
              <p className="text-[#999999] text-2xl mt-1">/month</p>
            </div>

           <div className="space-x-8 mt-12 flex">
             <button className="rounded-lg text-xl text-white w-[400px] h-[53px] bg-[#141414]">
                Start Free Trial
            </button>
              <button className="rounded-lg text-xl text-white w-[400px] h-[53px] bg-[#E60000]">
               Choose Plan
            </button>
           </div>
          </div>
        </div>
    </>
  );
};
