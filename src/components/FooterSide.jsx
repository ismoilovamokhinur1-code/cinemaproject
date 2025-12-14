import React from "react";
// import img1 from "../assets/images/Button.svg";
// import img2 from "../assets/images/Button1.svg";
// import img3 from "../assets/images/Button2.svg";
import btn1 from "../assets/images/Btn1.svg";
import btn2 from "../assets/images/Btn2.svg";
import btn3 from "../assets/images/Btn3.svg";

export const FooterSide = () => {
  return (
    <>
      <div className="container">
        <div className="h-[480px] bg-[#0F0F0F] bottom-[200px] relative w-[1250px]">
          <div className="md:flex block gap-28 pt-20 ml-12">
         <div className="md:flex gap-10">
             <div>
              <p className="text-white text-xl hover:text-gray-400">Home</p>
              <ul className="leading-10 mt-4">
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Categories
                  </a>
                </li>
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Devices
                  </a>
                </li>
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Pricing
                  </a>
                </li>
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:ml-16">
              <p className="text-white text-xl hover:text-gray-400">Movies</p>
              <ul className="leading-10 mt-4">
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Gernes
                  </a>
                </li>
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Trending
                  </a>
                </li>
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    New Release
                  </a>
                </li>
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Popular
                  </a>
                </li>
              </ul>
            </div>
         </div>

          <div className="md:flex gap-10">
              <div>
              <p className="text-white text-xl hover:text-gray-400">Shows</p>
              <ul className="leading-10 mt-4">
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Gernes
                  </a>
                </li>
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Trending
                  </a>
                </li>
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    New Release
                  </a>
                </li>
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Popular
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:ml-12">
              <p className="text-white text-xl hover:text-gray-400">Support</p>
              <ul className="leading-10 mt-4">
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>

       <div className="md:flex gap-10">
             <div>
              <p className="text-white text-xl hover:text-gray-400">
                Subscription
              </p>
              <ul className="leading-10 mt-4">
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Plans
                  </a>
                </li>
                <li>
                  <a className="text-[#999999] hover:text-white" href="#">
                    Features
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:ml-16">
              <p className="text-white text-xl hover:text-gray-400">
                Connect With Us
              </p>

              <div className="flex space-x-4 mt-6">
                <div className="w-[56px] h-[56px] bg-[#1A1A1A] hover:bg-zinc-800 rounded-lg">
                  <img src={btn1} alt="img" className="mt-4 ml-4" />
                </div>
                <div className="w-[56px] h-[56px] bg-[#1A1A1A] hover:bg-zinc-800 rounded-lg">
                  <img src={btn2} alt="img" className="mt-4 ml-4" />
                </div>
                <div className="w-[56px] h-[56px] bg-[#1A1A1A] hover:bg-zinc-800 rounded-lg">
                  <img src={btn3} alt="img" className="mt-4 ml-4" />
                </div>
              </div>
            </div>
       </div>
          </div>
          <div className="bg-[#262626] w-[1200px] h-[1px] md:mt-20 relative top-10 "></div>
        </div>

        <div className="relative md:bottom-[250px] md:flex md:space-x-[520px]">
          <div>
            <ul>
              <li>
                <a href="#" className="text-[#999999] hover:text-white">
                  @2023 streamvib, All Rights Reserved
                </a>
              </li>
            </ul>
          </div>

          <div>
            <ul className="flex space-x-8">
              <li>
                <a href="#" className="text-[#999999] hover:text-white">
                  Terms of Use
                </a>
              </li>
              {/* <div className="w-[1px] h-[27px] bg-[#262626]"></div> */}
              <li>
                <a href="#" className="text-[#999999] hover:text-white">
                  Privacy Policy
                </a>
              </li>
              {/* <div className="w-[1px] h-[27px] bg-[#262626]"></div> */}
              <li>
                <a href="#" className="text-[#999999] hover:text-white">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};
