import React from 'react';
import { Icon } from "../../assets";
import "./main.css";

export const HeaderBacground = () => {
  return (
    <>
    <div className="container">
          <div className="header-img text-center pt-64 pl-12 relative right-6">
          <h2 className="text-xl w-[20%] bottom-20 md:top-20 md:w-full font-medium text-white md:text-4xl relative left-4">
            The Best Streaming Experience
          </h2>
          <p className="pt-4 w-[40%] bottom-20 md:top-20 relative right-40 md:w-full text-center pl-28 text-[#999999] md:ml-20">
            StreamVibe is the best streaming experience for watching your
            favorite movies and shows on demand, anytime, anywhere. With
            StreamVibe, you can enjoy a wide variety of content, including the
            latest blockbusters, classic movies, popular TV shows, and more. You
            can also create your own watchlists, so you can easily find the
            content you want to watch.
          </p>

          <button className="pl-4 w-[251px] h-[64px] md:top-16 bottom-20 bg-[#E60000] rounded-lg mt-9 right-[450px] md:left-4 relative">
            <div className="mt-4">
              <Icon />
            </div>
            <p className="w-9/12 ml-8 text-white text-xl relative bottom-7">
              Start watching Now
            </p>
          </button>
        </div>
    </div>
    </>
  )
}
