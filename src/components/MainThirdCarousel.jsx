import axios from "axios";
import React, { useState, useEffect } from "react";
import { BASE_URL } from "../constants/constants";
import { Strelka, StrelkaLeft, Watch, Eye } from "../assets";
import { NavLink } from "react-router-dom";

export const MainThirdCarousel = () => {
  const [trending, setTrending] = useState([]);
  console.log(trending);
  const [activeIndexTrend, setActiveIndexTrend] = useState(0);

  const fetchMovie = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/trending/tv/day`, {
        params: {
          api_key: "4b7feb4a7688c3c46324165839ad0ffd",
        },
      });
      setTrending(response.data.results);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchMovie();
  }, []);

  const handleNextTrend = () => {
    setActiveIndexTrend((prevIndex) => (prevIndex < trending.length - 4 ? prevIndex + 1 : prevIndex));
  };

  const handlePrevTrend = () => {
    setActiveIndexTrend((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : 0));
  };

  return (
  <>
 
    <div className="p-6 relative bottom-3">
    <div className="md:flex block">
          <div className="pt-12">
        <h2 className="text-white md:text-4xl text-2xl font-semibold hover:text-[#BFBFBF]">Trending Now</h2>
      </div>
      
      <div className="w-[257px] h-[88px] bg-[#0F0F0F] rounded-lg pt-3 pl-8 relative mt-8 md:left-[675px]">
        <div className="flex space-x-20">
          <div className="w-[56px] h-[56px] bg-[#1F1F1F] rounded-lg pt-4 pl-4">
            <button onClick={handlePrevTrend}><StrelkaLeft/></button>
          </div>
          <div className="w-[56px] h-[56px] bg-[#1F1F1F] rounded-lg pt-4 pl-4">
            <button onClick={handleNextTrend}><Strelka/></button>
          </div>
        </div>
      </div>
    </div>

      <div className="flex gap-5 pt-12">
        {trending.slice(activeIndexTrend, activeIndexTrend + 4).map((trend) => (
          <NavLink key={trend.id} to={`/movie/${trend.id}`}>
            <div className="w-[276px] h-[342px] bg-[#262626] rounded-lg">
            <div className="rounded-lg">
              <img
                src={`https://media.themoviedb.org/t/p/w220_and_h330_face/${trend.poster_path}`}
                alt={trend.original_title}
                className="h-[252px] w-[215px] object-cover rounded-lg ml-[25px] pt-6"
              />
            </div>


            <div className="flex space-x-12 mt-6 ml-5">
              <div className="w-[78px] h-[36px] bg-[#141414] rounded-lg pt-1 pl-1 flex">
               <div>
                 <Watch/>
               </div>
               <div>
                <p className="text-[#999999] pl-1">{trend.vote_count}</p>
               </div>
              </div>
              <div className="w-[80px] h-[36px] relative left-6 bg-[#141414] rounded-lg pt-1 pl-1 flex">
                <div>
                <Eye/>
                </div>
                <div>
                <p className="text-[#999999] pl-1">{trend.vote_average}</p>
                </div>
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
