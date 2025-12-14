import React from "react";
import {
  Header_Aside,
  Main,
  Header_Article,
  CarouselCard,
  FooterSide,
} from "../components";
import { HeaderBacground } from "../components/Header/HeaderBacground";
// import { Header } from "../components/Header/Header";
import { NavLink } from "react-router-dom";
// import "./main.css";
import { Img1, Search, Zvonok } from "../assets";
import img1 from "../assets/images/MenuBar.svg";

export const Home = () => {
  return (
    <>
      <div className="container bg-[#141414] h-full relative w-[1250px]">
        <HeaderBacground />
        <div className="relative bottom-[300px]">
          <CarouselCard />
        </div>

        <div className="relative bottom-40 left-6">
          <Header_Aside />
        </div>
        <Main />
        <div className="relative left-10 bottom-40">
          <Header_Article />
        </div>

        <div className="relative left-8">
          <HeaderBacground />
        </div>
        <FooterSide />
      </div>
    </>
  );
};
