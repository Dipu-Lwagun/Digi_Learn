
import React, { useState } from "react";
import { faqdata } from "../data/faqdata";
import { ChevronDown } from "lucide-react";

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const handleToggle = (index) => {
    setOpenId((prev) => (prev === index ? null : index));
  };

  return (
    <section className="bg-section py-10 md:py-16 lg:py-20 transition-colors duration-300">

      {/* FAQ Heading */}
      <div className="text-center px-4 mb-8 md:mb-10">

        <p className="text-body font-bold text-sm">
          FAQ
        </p>

        <h2 className="font-heading font-extrabold text-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight mt-3">
          Common questions
        </h2>

      </div>

      {/* FAQ Items */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10 flex flex-col gap-4">

        {faqdata.map((item, index) => (
          <div
            key={index}
            className={`bg-card border rounded-[20px] shadow-sm overflow-hidden transition-colors duration-300 ${
              openId === index
                ? "border-accent"
                : "border-border"
            }`}
          >

            {/* Question */}
            <button
              type="button"
              onClick={() => handleToggle(index)}
              aria-expanded={openId === index}
              aria-controls={`faq-answer-${index}`}
              className="w-full flex justify-between items-center gap-4 p-4 md:p-5 text-left cursor-pointer"
            >

              <span className="font-bold text-base md:text-lg text-heading leading-relaxed">
                {item.question}
              </span>

              {/* Arrow Icon */}
              <span
                className={`bg-primary text-white w-8 h-8 md:w-9 md:h-9 rounded-full flex justify-center items-center shrink-0 transition-all duration-300 ${
                  openId === index
                    ? "rotate-180 bg-accent text-brand-dark"
                    : ""
                }`}
              >
                <ChevronDown size={20} />
              </span>

            </button>

            {/* Answer */}
            <div
              id={`faq-answer-${index}`}
              className={`grid transition-all duration-300 ease-in-out ${
                openId === index
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
              aria-hidden={openId !== index}
            >

              <div className="overflow-hidden">

                <p className="font-normal text-sm md:text-base text-text leading-relaxed px-4 md:px-5 pb-5">
                  {item.answer}
                </p>

              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default FAQ;
