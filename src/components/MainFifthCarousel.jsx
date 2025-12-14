import axios from "axios";
import React, { useState, useEffect } from "react";
import { BASE_URL } from "../constants/constants";
import { Strelka, StrelkaLeft, Watch } from "../assets";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import StarIcon from "@mui/icons-material/Star";
import { NavLink } from "react-router-dom";

export const MainFifthCarousel = () => {
  const [movies, setMovies] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const fetchMovie = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/tv/on_the_air`, {
        params: {
          api_key: "4b7feb4a7688c3c46324165839ad0ffd",
        },
      });
      setMovies(response.data.results);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchMovie();
  }, []);

  const handleNext = () => {
    setActiveIndex((prevIndex) =>
      prevIndex < movies.length - 4 ? prevIndex + 1 : prevIndex,
    );
  };

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : 0));
  };

  return (
    <div className="p-6">
      <div className="md:flex block mt-4">
        <div className="pt-12">
          <h2 className="text-white md:text-4xl text-2xl font-semibold hover:text-[#BFBFBF]">
            Must - Watch Movies
          </h2>
        </div>

        <div className="w-[257px] h-[88px] bg-[#0F0F0F] rounded-lg pt-3 pl-8 relative mt-8 md:left-[560px]">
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

      <div className="flex gap-3 pt-12 relative right-3 h-[440px]">
        {movies.slice(activeIndex, activeIndex + 4).map((movie) => (
          <NavLink key={movie.id} to={`/movie/${movie.id}`}>
            <div className="w-[290px] h-[352px] bg-[#262626] rounded-lg">
              <div className="rounded-lg">
                <img
                  src={`https://media.themoviedb.org/t/p/w220_and_h330_face/${movie.poster_path}`}
                  alt={movie.original_title}
                  className="h-[252px] w-[215px] object-cover rounded-lg ml-[45px] pt-6"
                />
              </div>
              <div className="flex mt-6 space-x-6 p-2">
                <div className="w-[98px] h-[36px] bg-[#141414] rounded-lg pt-1 pl-1 flex">
                  <div>
                    <Watch />
                  </div>
                  <div>
                    <p className="text-[#999999] pl-1 w-[125%] text-[13px] mt-1">
                      {movie.popularity}
                    </p>
                  </div>
                </div>

                <div className="w-[160px] h-[33px] bg-[#141414] rounded-2xl p-1">
                  <div className="flex">
                    <Stack spacing={1}>
                      <Rating
                        name="half-rating"
                        defaultValue={2.5}
                        precision={0.5}
                        icon={<StarIcon style={{ color: "red" }} />} // Set the color of the star icons to red
                      />
                    </Stack>
                    <p className="text-[#999999] text-[13px] mt-[2px]">
                      {movie.vote_average}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
};
