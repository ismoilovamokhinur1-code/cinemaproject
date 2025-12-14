import {
  CommentIcon,
  Games,
  Indicat,
  Rating,
  SubContainer,
  Strelka,
  StrelkaLeft,
} from "../assets";
import img1 from "../assets/images/ApiImg.png";
import img2 from "../assets/images/person.png";
import axios from "axios";
import React, { useState, useEffect } from "react";
import { BASE_URL } from "../constants/constants";
import Stack from "@mui/material/Stack";
import StarIcon from "@mui/icons-material/Star";
import { useParams } from "react-router-dom";
import { HeaderBacground } from "../components/Header/HeaderBacground";
import { FooterSide } from "../components";

export const SinglePage = () => {
  const params = useParams();
  console.log(params);
  const [movies, setMovies] = useState([]);
  console.log(movies);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeIndexText, setActiveIndexText] = useState(0);

  const fetchMovie = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/movie/popular`, {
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




   const fetchData = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/movie/${params.id}`, {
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

  const handleNextText = () => {
    setActiveIndexText((prevIndex) =>
      prevIndex < movies.length - 4 ? prevIndex + 1 : prevIndex,
    );
  };

  const handlePrevText = () => {
    setActiveIndexText((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : 0));
  };

  return (
    <>
      <div className="container">
        <div className="md:flex block space-x-6 relative pt-24 left-6">
          <div className="md:w-[757px] w-[358px]">
            <div className="p-10 bg-[#1A1A1A] rounded-lg md:w-[757px] w-[358px] right-6 md:ml-6 relative h-[185px] border border-[#262626]">
              <p className="text-[#999999]">Description</p>
              <p className="text-white pt-4">
                A fiery young man clashes with an unflinching forest officer in
                a south Indian village where spirituality, fate and folklore
                rule the lands.
              </p>
            </div>

            {/* carousel */}

            <div className="h-[261px] md:w-[757px] w-[358px] right-6 md:ml-6 relative bg-[#1A1A1A] rounded-lg border border-[#262626] mt-7">
              <div className="flex">
                <p className="text-[#999999] mt-10 text-xl hover:text-white pl-6">
                  Cast
                </p>

                <div className="flex space-x-7 relative md:left-[530px] left-36 md:top-10 top-8">
                  <div className="w-[52px] h-[52px] bg-[#141414] rounded-[50%] pt-3 pl-3">
                    <button onClick={handlePrev}>
                      <StrelkaLeft />
                    </button>
                  </div>
                  <div className="w-[52px] h-[52px] bg-[#141414] rounded-[50%] pt-4 pl-4">
                    <button onClick={handleNext}>
                      <Strelka />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex pt-10 relative right-7 gap-4 p-7">
                {movies.slice(activeIndex, activeIndex + 8).map((movie) => (
                  <div key={movie.id}>
                    <div>
                      <img
                        src={`https://media.themoviedb.org/t/p/w220_and_h330_face/${movie.poster_path}`}
                        alt={movie.original_title}
                        className="h-[109px] w-[103px] object-cover rounded-lg ml-[25px] pt-6"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* carousel */}

            {/* 3d card */}

            <div className="pt-16 p-10 md:w-[757px] w-[358px] right-6 md:ml-6 relative h-[870px] bg-[#1A1A1A] rounded-lg border border-[#262626] mt-7">
              <div className="flex justify-between">
                <p className="text-xl text-[#999999]">Reviews</p>

                <div className="left-8 md:mr-4 relative p-3 space-x-6 flex bg-[#141414] border border-[#262626] w-[204px] h-[58px] rounded-lg">
                  <p className="left-1 relative bottom-1 text-2xl text-white hover:text-[#999999]">
                    +
                  </p>
                  <p className="relative left-2 top-1 text-white hover:text-[#999999]">
                    Add Your Review
                  </p>
                </div>
              </div>

              {/* carousel */}

              <div className="md:flex block pt-10 relative md:right-9 right-16 space-y-4 md:space-y-0 md:gap-4 p-7">
                {movies
                  .slice(activeIndexText, activeIndexText + 2)
                  .map((movie) => (
                    <div key={movie.id}>
                      <div>
                        <div className="p-10 w-[340px] h-[585px] rounded-lg bg-[#0F0F0F]">
                          <div className="flex justify-between">
                            <div>
                              <p className="text-white font-semibold">
                                {movie.original_title}
                              </p>
                              <p className="text-[#999999] font-semibold mt-2">
                                {movie.release_date}
                              </p>
                            </div>

                            <div>
                            
                              <div className="w-[160px] h-[33px] bg-[#141414] rounded-2xl p-1">
                                <div className="flex">
                                  <Stack spacing={1}>
                                    <Rating
                                      name="half-rating"
                                      defaultValue={2.5}
                                      precision={0.5}
                                      icon={
                                        <StarIcon style={{ color: "red" }} />
                                      } // Set the color of the star icons to red
                                    />
                                  </Stack>
                                  <p className="text-[#999999] text-[13px] mt-[2px]">
                                    {movie.vote_average}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <p className="text-[#999999] font-semibold mt-6">
                            {movie.overview}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

              <div className="flex space-x-7 relative md:left-56 ml-5">
                <div className="w-[52px] h-[52px] bg-[#141414] rounded-[50%] pt-3 pl-3">
                  <button onClick={handlePrevText}>
                    <StrelkaLeft />
                  </button>
                </div>
                <div className="mt-6 relative right-2">
                  <Indicat />
                </div>
                <div className="w-[52px] h-[52px] bg-[#141414] rounded-[50%] pt-4 pl-4 right-3 relative">
                  <button onClick={handleNextText}>
                    <Strelka />
                  </button>
                </div>
              </div>

              {/* carousel */}
            </div>

            {/* 3d card */}
          </div>

          {/* //   second card */}
          <div className="md:w-[436px] mt-[600px] md:bottom-[600px] relative h-[892px] bg-[#1A1A1A] rounded-lg p-8 border border-[#262626]">
            <div className="flex">
              <CommentIcon />
              <p className="text-[#999999] relative bottom-[1px] ml-1 hover:text-white">
                Released Year
              </p>
            </div>
            <p className="text-white font-semibold text-xl mt-4 hover:text-[#999999]">
              2022
            </p>
            <div className="flex mt-9">
              <SubContainer />
              <p className="text-xl text-[#999999] relative bottom-1 ml-1 hover:text-white">
                Available Languages
              </p>
            </div>
            <div className="md:grid md:grid-cols-4 mt-3 hidden">
              <button className="text-white bg-[#141414] block hover:text-[#999999] border border-[#999999] w-[69px] h-[33px] rounded-lg mt-2">
                English
              </button>
              <button className="text-white bg-[#141414] block hover:text-[#999999] border border-[#999999] w-[69px] h-[33px] rounded-lg mt-2">
                Hindi
              </button>
              <button className="text-white bg-[#141414] block hover:text-[#999999] border border-[#999999] w-[69px] h-[33px] rounded-lg mt-2">
                Tamil
              </button>
              <button className="text-white bg-[#141414] block hover:text-[#999999] border border-[#999999] w-[69px] h-[33px] rounded-lg mt-2">
                Telegu
              </button>
              <button className="text-white bg-[#141414] block hover:text-[#999999] border border-[#999999] w-[69px] h-[33px] rounded-lg mt-4">
                Kannada
              </button>
            </div>

            <div className="flex mt-8">
              <Rating />
              <p className="text-xl text-[#999999] relative bottom-1 ml-1 hover:text-white">
                Rating
              </p>
            </div>

            <div className="flex mt-5 space-x-5 md:ml-5 right-8 relative">
              <div className="p-4 md:w-[180px] w-[137px] h-[88px] md:h-[90px] border border-[#262626] rounded-lg bg-[#141414]">
                <h2 className="text-white text-xl hover:text-[#999999]">
                  IMDb
                </h2>
                <div className="flex mt-2 relative right-2">
                  <Rating />
                  <p className="text-white ml-1">4.5</p>
                </div>
              </div>
              <div className="p-4 md:w-[180px] w-[137px] h-[88px] md:h-[90px] border border-[#262626] rounded-lg bg-[#141414]">
                <h2 className="text-white text-xl hover:text-[#999999]">
                  Streamvibe
                </h2>
                <div className="flex mt-2 relative right-2">
                  <Rating />
                  <p className="text-white ml-1">4</p>
                </div>
              </div>
            </div>

            <div className="flex mt-8">
              <Games />
              <p className="text-xl text-[#999999] relative bottom-1 ml-1 hover:text-white">
                Gernes
              </p>
            </div>

            <div className="flex mt-5 space-x-4">
              <button className="text-white bg-[#141414] block hover:text-[#999999] border border-[#999999] w-[69px] h-[33px] rounded-lg mt-2">
                Action
              </button>
              <button className="text-white bg-[#141414] block hover:text-[#999999] border border-[#999999] w-[90px] h-[33px] rounded-lg mt-2">
                Adventure
              </button>
            </div>

            <p className="text-xl text-[#999999] relative ml-1 hover:text-white mt-5">
              Director
            </p>

            {/* mapping side */}

            <div className="mt-3 flex md:w-[370px] w-[250px] h-[88px] bg-[#141414] rounded-lg border border-[#262626]">
              <img src={img1} alt="img" className="ml-5 h-[62px] mt-3" />

              <div className="ml-3 mt-4">
                <p className="text-white text-xl hover:text-[#999999]">
                  Rishab Shetty
                </p>
                <p className="text-[#999999] hover:text-white">From India</p>
              </div>
            </div>

            <p className="text-xl text-[#999999] relative ml-1 hover:text-white mt-5">
              Music
            </p>

            <div className="mt-3 flex md:w-[370px] w-[250px] h-[88px] bg-[#141414] rounded-lg border border-[#262626]">
              <img src={img2} alt="img" className="ml-5 h-[62px] mt-3" />

              <div className="ml-3 mt-4">
                <p className="text-white md:text-xl text-[15px] hover:text-[#999999]">
                  B. Ajaneesh Loknath
                </p>
                <p className="text-[#999999] hover:text-white">From India</p>
              </div>
            </div>

            {/* mapping side */}
          </div>
        </div>

        <div className="ml-4 mt-10 relative md:bottom-8">
        <HeaderBacground/>
        </div>

        <FooterSide/>
      </div>
    </>
  );
};
