import axios from "axios";
import React, { useState, useEffect } from "react";
import { BASE_URL } from "../constants/constants";
import { useParams } from "react-router-dom";
import { SinglePage } from "./SinglePage";
import { Golos, Icon, Like } from "../assets";

export const ImgInformation = () => {
  const params = useParams();
  const [images, setImages] = useState([]);
  console.log(images);

  const fetchImgData = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/movie/${params.id}`, {
        params: {
          api_key: "4b7feb4a7688c3c46324165839ad0ffd",
        },
      });
      console.log(response);
      setImages(response.data);
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchImgData();
  }, []);
  return (
    <>
      <div className="container">
        <div className="ml-6 relative">
          <img
            className="md:w-[1589px] w-[358px] md:h-[739px] h-[468px] rounded-2xl right-2 relative"
            src={`https://media.themoviedb.org/t/p/w220_and_h330_face/${images.poster_path}`}
            alt="img"
          />
          <div className="relative bottom-10">
            <h2 className="relative bottom-60 text-white md:text-5xl text-3xl text-center">
              {images.tagline}
            </h2>
            <p className="relative bottom-48 w-[80%] ml-32 text-[#999999] text-center md:block hidden">
              {images.overview}
            </p>
          </div>

          <div className="md:flex md:space-x-6 block relative md:bottom-48 md:left-[450px] left-20 bottom-60">
            <div>
              <button className=" pl-4 w-[157px] h-[56px] bg-[#E60000] rounded-lg relative">
                <div className="mt-4">
                  <Icon />
                </div>
                <p className="w-9/12 ml-6 text-white text-xl relative bottom-7">
                  Play Now
                </p>
              </button>
            </div>

            <div className="flex gap-4 right-4 relative">
              <div>
                <button className="w-[56px] h-[56px] pb-2 bg-[#0F0F0F] text-white text-3xl rounded-lg">
                  +
                </button>
              </div>
              <div className="w-[56px] h-[56px] bg-[#0F0F0F] rounded-lg p-3">
                <Like />
              </div>

              <div className="w-[56px] h-[56px] bg-[#0F0F0F] rounded-lg pt-4 pl-3">
                <Golos />
              </div>
            </div>
          </div>
        </div>

        <div className="relative right-4 bottom-40">
          <SinglePage />
        </div>
      </div>
    </>
  );
};
