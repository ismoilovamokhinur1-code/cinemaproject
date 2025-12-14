import React, { useState } from "react";
import { Line } from "../assets";

export const Accordion = ({
  title,
  number,
  num,
  content,
  isExpanded,
  isTrue,
  toggleAccordion,
  toggleAccordion_2,
}) => {
  return (
    <>
      <div className="md:flex block relative top-6">
        <div className="mt-7">
          {/* 1 */}
          <div className="space-y-10">
            <div className="flex space-x-5">
              <div>
                <button className="text-white bg-[#1F1F1F] hover:bg-zinc-700 w-[46px] h-[46px] rounded-lg">
                  {number}
                </button>
              </div>

              <div>
                <h3 className="text-white text-xl">What is StreamVibe?</h3>
                <div
                  className={`accordion-content ${isExpanded ? "show" : "hide"}`}
                >
                  <p className="text-[#999999] w-9/12 pt-4">{content}</p>
                </div>
              </div>

              <div>
                <button
                  onClick={toggleAccordion}
                  className="text-5xl relative bottom-4 text-white"
                >
                  {/* {isExpanded ? "-" : "+"} */}
                  {isExpanded ? (
                    <p className="relative right-36">-</p>
                  ) : (
                    <p className="relative left-40">+</p>
                  )}
                </button>
              </div>
            </div>
            <div className="mt-5">
              <Line />
            </div>
          </div>

          {/* 1 */}
        </div>

        <div className="mt-7">
          {/* 2 */}
          <div className="space-y-10">
            <div className="flex space-x-5">
              <div>
                <button className="text-white bg-[#1F1F1F] hover:bg-zinc-700 w-[46px] h-[46px] rounded-lg">
                  {num}
                </button>
              </div>

              <div>
                <h3 className="text-white text-xl">What is StreamVibe?</h3>
                <div
                  className={`accordion-content ${isTrue ? "show" : "hide"}`}
                >
                  <p className="text-[#999999] w-9/12 pt-4">{content}</p>
                </div>
              </div>

              <div>
                <button
                  onClick={toggleAccordion_2}
                  className="text-5xl relative bottom-4 text-white"
                >
                  {/* {isTrue ? "-" : "+"} */}
                  {isTrue ? (
                    <p className="relative right-36">-</p>
                  ) : (
                    <p className="relative left-40">+</p>
                  )}
                </button>
              </div>
            </div>
            <div className="mt-5">
              <Line />
            </div>
          </div>

          {/* 2 */}
        </div>
      </div>
    </>
  );
};
