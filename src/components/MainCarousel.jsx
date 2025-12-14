import axios from "axios";
import React, { useState, useEffect } from "react";
import { BASE_URL } from "../constants/constants";
import { Strelka, StrelkaLeft } from "../assets";
import { NavLink } from "react-router-dom";

export const MainCarousel = () => {
  const [search, setSearch] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const fetchMovie = async () => {
    try {
      const response = await axios.get(
        `${BASE_URL}/trending/all/day`,
        {
          params: {
            api_key: "4b7feb4a7688c3c46324165839ad0ffd",
          },
        },
      );
      setSearch(response.data.results);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchMovie();
  }, []);

  const handleNext = () => {
    setActiveIndex((prevIndex) =>
      prevIndex < search.length - 4 ? prevIndex + 1 : prevIndex,
    );
  };

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : 0));
  };

  return (
    <>
      <div className="p-6 relative bottom-7">
        <div className="md:flex block">
          <div className="pt-12">
            <h2 className="text-white md:text-4xl text-2xl font-semibold hover:text-[#BFBFBF]">
              Popular Top 10 In Genres
            </h2>
          </div>

          <div className="w-[257px] h-[88px] bg-[#0F0F0F] rounded-lg pt-3 pl-8 relative mt-8 md:left-[500px]">
            <div className="flex space-x-20">
              <div className="w-[56px] h-[56px] bg-[#1F1F1F] rounded-lg pt-4 pl-4">
                <button onClick={handlePrev}>
                  <StrelkaLeft />
                </button>
              </div>
              <div className="w-[56px] h-[56px] bg-[#1F1F1F] rounded-lg pt-4 pl-4">
                <button onClick={handleNext}>
                  <Strelka />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-5 pt-12">
          {search.slice(activeIndex, activeIndex + 4).map((item) => (
            <NavLink key={item.id} to={`/movie/${item.id}`}>
              <div className="w-[276px] h-[342px] bg-[#262626] rounded-lg">
                <div className="rounded-lg">
                  <img
                    src={`https://media.themoviedb.org/t/p/w220_and_h330_face/${item.poster_path}`}
                    alt={item.original_title}
                    className="h-[252px] w-[215px] object-cover rounded-lg ml-[25px] pt-6"
                  />
                </div>

                <div className="ml-6">
                  <button className="bg-[#E60000] w-[86px] h-[32px] rounded-sm text-white relative bottom-1">
                    Top 10 In
                  </button>
                </div>
                <div className="flex">
                  <div>
                    <p className="text-white mt-4 w-[300%] pl-6">
                      {item.original_title}
                    </p>
                  </div>
                  <div className="ml-52 relative right-16">
                    <Strelka />
                  </div>
                </div>
              </div>
            </NavLink>
          ))}
        </div>
      </div>
    </>
  );
};
