
import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import { Choose } from "../data/choose";
import FAQ from "../components/FAQ";
import { workpath } from "../data/workpath";

const WhyChooseUs = () => {
  return (
    <main className="bg-background text-text transition-colors duration-300">

      {/* Banner Section */}
      <section className="min-h-[299px] w-full bg-linear-to-r from-gradient-black to-accent dark:to-primary flex flex-col gap-4 justify-center px-4 sm:px-6 md:px-10 lg:px-20 py-10">

        <Breadcrumb />

        <h1 className="font-heading font-extrabold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white">
          Why choose Digi Learn?
        </h1>

        <p className="text-white font-light text-sm md:text-base leading-relaxed">
          Practical learning, expert mentors, a certificate and job support -
          all in one place.
        </p>

      </section>

      {/* Why Choose Us Section */}
      <section className="bg-background py-10 md:py-16 lg:py-20 transition-colors duration-300">

        <div className="flex flex-col gap-10 md:gap-14 lg:gap-16 px-4 sm:px-6 md:px-10 lg:px-20">

          {Choose.map((item, index) => (
            <div
              key={item.id ?? index}
              className={`flex flex-col justify-between items-center gap-6 md:gap-8 lg:gap-12 ${
                index % 2 === 0
                  ? "lg:flex-row"
                  : "lg:flex-row-reverse"
              }`}
            >

              {/* Image Section */}
              <div className="bg-primary w-full lg:w-[40%] h-52 sm:h-60 md:h-70 lg:h-65 rounded-[20px] overflow-hidden flex justify-center items-center group">

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

              </div>

              {/* Content Section */}
              <div className="w-full lg:w-[50%] min-w-0">

                <span className="bg-subheading text-brand-dark h-10 w-10 flex justify-center items-center rounded-full font-bold text-base">
                  {item.id}
                </span>

                <h2 className="text-heading font-heading font-bold text-xl md:text-2xl lg:text-3xl leading-tight mt-4">
                  {item.title}
                </h2>

                <p className="text-body font-medium text-sm md:text-base leading-relaxed mt-3 uppercase">
                  {item.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* How It Works Section */}
      <section className="bg-brand-dark dark:bg-gradient-black py-10 md:py-16 lg:py-20 transition-colors duration-300">

        {/* Section Heading */}
        <div className="text-center px-4">

          <p className="text-subheading text-sm font-bold">
            HOW IT WORKS
          </p>

          <h2 className="text-white font-heading font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight mt-4">
            Your path in 4 steps
          </h2>

        </div>

        {/* Work Path Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-10 px-4 sm:px-6 md:px-10 lg:px-20">

          {workpath.map((item, index) => (
            <div
              key={item.id ?? index}
              className="bg-primary border border-accent/20 p-5 md:p-6 flex flex-col gap-3 rounded-[10px] w-full min-w-0 shadow-md hover:border-accent transition-colors duration-300"
            >

              <span className="text-subheading text-3xl md:text-4xl font-extrabold">
                {item.id}
              </span>

              <h3 className="text-white font-bold text-lg md:text-xl">
                {item.title}
              </h3>

              <p className="font-normal text-[#CFE9D8] text-sm md:text-base leading-relaxed">
                {item.discription}
              </p>

            </div>
          ))}

        </div>

      </section>

      {/* FAQ Section */}
      <section className="bg-section transition-colors duration-300">

        <FAQ />

      </section>

    </main>
  );
};

export default WhyChooseUs;
