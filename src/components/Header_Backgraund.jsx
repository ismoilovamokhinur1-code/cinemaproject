import React from "react";

export const Header_Backgraund = () => {
  return (
    <>
      <div className="container"> 
        <div className="header-bg-image relative md:top-56 top-16 right-10 md:left-1 rounded-lg">
          <div className="md:flex block">
            <div className="md:pt-28 ml-16 ">
              <h2 className="text-white md:text-5xl md:right-24 relative text-xl md:w-full w-[70%] text-center font-medium">
                Start your free trial today!
              </h2>
              <p className="md:text-[17px] right-10 md:left-1 text-[12px] relative text-[#999999] md:mt-10">
                This is a clear and concise call to action that encourages users
                to sign up for a free trial of StreamVibe
              </p>
            </div>

            <div>
              <button className="md:mt-32 mt-4 md:ml-40 ml-24 w-[188px] h-[63px] bg-[#E60000] rounded-lg text-white text-xl">
                Start a Free Tail
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
