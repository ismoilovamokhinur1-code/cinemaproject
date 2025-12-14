import React from "react";
import { NavLink } from "react-router-dom";
// import "./main.css";
import { Img1, Search, Zvonok, Icon } from "../../assets";
import img1 from "../../assets/images/MenuBar.svg";
// import { HeaderBacground } from "./HeaderBacground";

export const Header = () => {
  return (
    <>
      {/* <div className="container"> */}
        {/* header first side of the project started */}

      <div className="container">
          <div className="bg-[#141414] pt-10 p-5 flex justify-between">
          <div className="flex space-x-2 relative bottom-1">
            <div>
              <NavLink to="/">
                <Img1 />
              </NavLink>
            </div>

            <h2 className="text-2xl text-white ml-1">StreamVibe</h2>
          </div>

          {/* button home page */}

          <div className="hidden md:block hover:border-zinc-700 p-4 border-[3px] rounded-lg border-zinc-800 w-[586px] h-[60px] bg-[#0F0F0F] relative bottom-4">
            <ul className="flex space-x-9 ml-4">
              <li>
                <NavLink
                  className="text-white p-3 hover:bg-[#1A1A1A] hover:text-zinc-400"
                  to="/"
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  className="text-white p-3 hover:bg-[#1A1A1A] hover:text-zinc-400"
                  to="/movie"
                >
                  Movies & Shows
                </NavLink>
              </li>
              <li>
                <NavLink
                  className="text-white p-3 hover:bg-[#1A1A1A] hover:text-zinc-400"
                  to="/support"
                >
                  Support
                </NavLink>
              </li>
              <li>
                <NavLink
                  className="text-white p-3 hover:bg-[#1A1A1A] hover:text-zinc-400"
                  to="/subscriptions"
                >
                  Subscriptions
                </NavLink>
              </li>
            </ul>
          </div>

          <div className="block md:hidden left-20 relative">
            <img src={img1} alt="img1" />
          </div>

          {/* button home page */}

          <div className="flex space-x-5">
            <div className="hidden md:block">
              <Search />
            </div>
            <div className="hidden md:block">
              <Zvonok />
            </div>
          </div>
        </div>
      </div>

        {/* header first side of the project end */}

        {/* <div className="header-img text-center pt-64 pl-12">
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
        </div> */}

        {/* <HeaderBacground/> */}
      {/* </div> */}
    </>
  );
};
