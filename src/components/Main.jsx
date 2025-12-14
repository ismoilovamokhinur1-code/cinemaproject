import React, { useState } from "react";
import { Accordion } from "./Accordion";

export const Main = () => {
  const [expandedAccordion, setExpandedAccordion] = useState(null);
  const [expandedAccordion_2, setExpandedAccordion_2] = useState(null);

  const toggleAccordion = (index) => {
    if (index === expandedAccordion) {
      setExpandedAccordion(null);
    } else {
      setExpandedAccordion(index);
    }
  };

  const toggleAccordion_2 = (index) => {
    if (index === expandedAccordion_2) {
      setExpandedAccordion_2(null);
    } else {
      setExpandedAccordion_2(index);
    }
  };

  const accordionData = [
    {
      title: "Accordion 1",
      number: "01",
      num: "05",
      content:
        "StreamVibe is a streaming service that allows you to watch movies and shows on demand.",
    },
    {
      title: "Accordion 2",
      number: "02",
      num: "06",
      content:
        "StreamVibe is a streaming service that allows you to watch movies and shows on demand.",
    },
    {
      title: "Accordion 3",
      number: "03",
      num: "07",
      content:
        "StreamVibe is a streaming service that allows you to watch movies and shows on demand.",
    },
    {
      title: "Accordion 2",
      number: "04",
      num: "08",
      content:
        "StreamVibe is a streaming service that allows you to watch movies and shows on demand.",
    },
  ];

  return (
    <>
      <div className="container relative left-6">
        <div className="flex space-x-40">
          <div>
            <h2 className="text-white md:text-3xl text-xl font-medium">
              Frequently Asked Questions
            </h2>
            <p className="text-[#999999] mt-6 md:w-full w-[40%]">
              Got questions? We've got answers! Check out our FAQ section to
              find answers to the most common questions about StreamVibe.
            </p>
          </div>

          <div>
            <button className="relative bottom-3 text-white text-xl w-[176px] h-[63px] bg-[#E60000] rounded-lg mt-9">
              Ask a Question
            </button>
          </div>
        </div>

        {/*  first wrapper is end */}

        {/* second wrapper began */}

        <div>
          {accordionData.map((accordion, index) => (
            <Accordion
              key={index}
              title={accordion.title}
              content={accordion.content}
              number={accordion.number}
              num={accordion.num}
              isExpanded={index === expandedAccordion}
              isTrue={index === expandedAccordion_2}
              toggleAccordion={() => toggleAccordion(index)}
              toggleAccordion_2={() => toggleAccordion_2(index)}
            />
          ))}
        </div>
      </div>
    </>
  );
};
