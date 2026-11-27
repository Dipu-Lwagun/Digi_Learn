
import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import Coursecard from "../components/coursecard";
import { useNavigate } from "react-router-dom";

const Course = () => {
  const navigate = useNavigate();

  const handlePress = () => {
    navigate("/Contact");
  };

  return (
    <main className="bg-background text-text transition-colors duration-300">

      {/* Banner Section */}
      <section className="min-h-[299px] w-full bg-linear-to-r from-gradient-black to-accent dark:to-primary flex flex-col gap-4 justify-center px-4 sm:px-6 md:px-10 lg:px-20 py-10">

        <Breadcrumb />

        <h1 className="font-heading font-extrabold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white">
          Our Courses
        </h1>

        <p className="text-white font-light text-sm md:text-base leading-relaxed">
          Six practical programs with AI - from 35 days to 2 months.
        </p>

      </section>

      {/* Courses Section */}
      <section className="bg-background-light pb-10 md:pb-16 transition-colors duration-300">

        {/* Course Cards */}
        <Coursecard />

        {/* Talk to Us Section */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-20 mt-6 md:mt-10">

          <div className="w-full bg-linear-to-r from-gradient-black to-secondary dark:to-primary py-6 md:py-8 px-5 sm:px-8 lg:px-10 rounded-[20px] flex flex-col md:flex-row justify-between items-center gap-6">

            {/* Content */}
            <div className="text-center md:text-left min-w-0">

              <h2 className="font-heading font-extrabold leading-tight text-xl sm:text-2xl lg:text-3xl text-white">
                Not sure which course is right for you?
              </h2>

              {/* Contact Numbers */}
              <div className="flex flex-wrap justify-center md:justify-start gap-x-3 gap-y-2 text-white/90 font-medium text-sm mt-3">

                <span>Call us:</span>

                <a
                  href="tel:9747540037"
                  className="hover:text-subheading transition-colors duration-300"
                >
                  9747540037 (Head Office)
                </a>

                <span className="hidden lg:inline">|</span>

                <a
                  href="tel:9747962585"
                  className="hover:text-subheading transition-colors duration-300"
                >
                  9747962585 (Branch Office)
                </a>

              </div>

            </div>

            {/* Talk to Us Button */}
            <button
              type="button"
              onClick={handlePress}
              className="bg-subheading text-brand-dark font-bold text-sm md:text-base px-6 py-3 rounded-full whitespace-nowrap shrink-0 cursor-pointer hover:scale-105 transition-transform duration-300"
            >
              Talk to Us
            </button>

          </div>

        </section>

      </section>

    </main>
  );
};

export default Course;
