
import React from "react";
import { useLocation } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb";
import Applyform from "../components/Applyform";

const Apply = () => {
  const location = useLocation();

  const course = location.state?.course;

  return (
    <main className="bg-background text-text transition-colors duration-300">

      {/* Banner Section */}
      <section className="min-h-[299px] w-full bg-linear-to-r from-gradient-black to-accent dark:to-primary flex flex-col gap-4 justify-center px-4 sm:px-6 md:px-10 lg:px-20 py-10">

        <Breadcrumb />

        <h1 className="font-heading font-extrabold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white">
          Apply
        </h1>

        <p className="text-white font-light text-sm md:text-base leading-relaxed max-w-3xl">
          Fill in the form and our team will contact you to confirm your
          admission.
        </p>

        {/* Selected Course */}
        {course?.name && (
          <div className="flex flex-col gap-2 mt-2">

            <p className="text-subheading font-medium text-xs md:text-sm uppercase tracking-wider">
              Selected Course
            </p>

            <h2 className="font-heading font-bold text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-tight">
              {course.name}
            </h2>

          </div>
        )}

      </section>

      {/* Application Form Section */}
      <section className="bg-section py-10 md:py-16 lg:py-20 transition-colors duration-300">

        <Applyform />

      </section>

    </main>
  );
};

export default Apply;
