
import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import Logo from "../assets/logo.png";
import { courses } from "../data/courses";
import { ContactDetails } from "../data/Contactdetails";

const About = () => {
  return (
    <main className="bg-background text-text transition-colors duration-300">

      {/* Banner Section */}
      <section className="min-h-[299px] w-full bg-linear-to-r from-gradient-black to-accent dark:to-primary flex flex-col gap-4 justify-center px-4 sm:px-6 md:px-10 lg:px-20 py-10">

        <Breadcrumb />

        <h1 className="font-heading font-extrabold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white">
          About Digi Learn Info Tech
        </h1>

        <p className="text-white font-light text-sm md:text-base leading-relaxed">
          An IT training institute in Kathmandu helping learners build
          practical, job-ready skills.
        </p>

      </section>

      {/* Who We Are Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12 px-4 sm:px-6 md:px-10 lg:px-20 xl:px-30 py-10 md:py-16">

        {/* Content */}
        <div className="min-w-0">

          <p className="text-body font-medium text-sm">
            WHO WE ARE
          </p>

          <h2 className="text-heading font-heading font-extrabold text-2xl md:text-3xl lg:text-4xl leading-tight mt-3">
            Learn today, lead tomorrow
          </h2>

          <p className="text-text font-normal text-sm md:text-base leading-relaxed mt-4">
            Digi Learn Info Tech offers practical courses in Digital Marketing,
            Graphic Design, Website Development, Cybersecurity + App
            Development, Video Editing and UI/UX Design - all taught with the
            help of AI tools.

            <br />
            <br />

            Our students learn by doing: real projects, expert mentors, a
            certificate on completion and job support to help start their
            career.
          </p>

        </div>

        {/* Logo */}
        <div className="flex justify-center items-center min-w-0">

          <img
            src={Logo}
            alt="Digi Learn Info Tech Logo"
            className="h-48 sm:h-60 lg:h-70 w-auto max-w-full object-contain rounded-[20px] border border-accent"
          />

        </div>

      </section>

      {/* Mission and Vision Section */}
      <section className="bg-background-light py-10 md:py-16 lg:py-20 transition-colors duration-300">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 px-4 sm:px-6 md:px-10 lg:px-20">

          {/* Our Mission */}
          <div className="bg-card border border-border space-y-3 p-5 md:p-8 rounded-[20px] shadow-md transition-colors duration-300">

            <span className="bg-subheading text-brand-dark h-10 w-10 flex justify-center items-center rounded-full font-bold">
              1
            </span>

            <h2 className="text-body font-medium text-sm uppercase">
              Our Mission
            </h2>

            <p className="text-heading font-bold text-lg md:text-xl leading-relaxed">
              To give every learner practical IT skills they can use to start
              and grow a career.
            </p>

          </div>

          {/* Our Vision */}
          <div className="bg-card border border-border space-y-3 p-5 md:p-8 rounded-[20px] shadow-md transition-colors duration-300">

            <span className="bg-subheading text-brand-dark h-10 w-10 flex justify-center items-center rounded-full font-bold">
              2
            </span>

            <h2 className="text-body font-medium text-sm uppercase">
              Our Vision
            </h2>

            <p className="text-heading font-bold text-lg md:text-xl leading-relaxed">
              To be a trusted place where students learn today and lead
              tomorrow.
            </p>

          </div>

        </div>

      </section>

      {/* Statistics Section */}
      <section className="bg-primary dark:bg-brand-dark py-10 md:py-14 transition-colors duration-300">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-6 md:px-10 lg:px-20">

          {/* Total Courses */}
          <div className="text-center">

            <p className="text-subheading font-extrabold text-3xl md:text-4xl lg:text-5xl">
              {courses.length}
            </p>

            <p className="text-white font-medium text-sm md:text-base mt-2">
              Industry courses
            </p>

          </div>

          {/* Total Offices */}
          <div className="text-center">

            <p className="text-subheading font-extrabold text-3xl md:text-4xl lg:text-5xl">
              {ContactDetails.length}
            </p>

            <p className="text-white font-medium text-sm md:text-base mt-2">
              Our Offices
            </p>

          </div>

          {/* Job Support */}
          <div className="text-center">

            <p className="text-subheading font-extrabold text-3xl md:text-4xl lg:text-5xl">
              100%
            </p>

            <p className="text-white font-medium text-sm md:text-base mt-2">
              Job support
            </p>

          </div>

          {/* Certified Training */}
          <div className="text-center">

            <p className="text-subheading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
              Certified
            </p>

            <p className="text-white font-medium text-sm md:text-base mt-2">
              Training
            </p>

          </div>

        </div>

      </section>

      {/* How We Teach Section */}
      <section className="bg-background py-10 md:py-16 lg:py-20 transition-colors duration-300">

        <div className="text-center px-4">

          <p className="text-body font-medium text-sm">
            HOW WE TEACH
          </p>

          <h2 className="text-heading font-heading font-extrabold text-2xl md:text-3xl lg:text-4xl leading-tight mt-3">
            Learn. Practice. Get job-ready.
          </h2>

        </div>

        {/* Teaching Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mt-8 md:mt-10 px-4 sm:px-6 md:px-10 lg:px-20">

          {/* Learn Card */}
          <div className="bg-section border border-border space-y-3 p-5 md:p-6 rounded-[20px] shadow-md transition-colors duration-300">

            <span className="bg-linear-to-l from-gradient-black to-secondary h-10 w-10 flex justify-center items-center rounded-full font-bold text-white">
              1
            </span>

            <h3 className="text-heading font-bold text-lg md:text-xl">
              Learn
            </h3>

            <p className="text-text font-normal text-sm md:text-base leading-relaxed">
              Clear lessons from expert mentors, supported by AI tools.
            </p>

          </div>

          {/* Practice Card */}
          <div className="bg-section border border-border space-y-3 p-5 md:p-6 rounded-[20px] shadow-md transition-colors duration-300">

            <span className="bg-linear-to-l from-gradient-black to-secondary h-10 w-10 flex justify-center items-center rounded-full font-bold text-white">
              2
            </span>

            <h3 className="text-heading font-bold text-lg md:text-xl">
              Practice
            </h3>

            <p className="text-text font-normal text-sm md:text-base leading-relaxed">
              Hands-on, practical projects in every course.
            </p>

          </div>

          {/* Get Job Ready Card */}
          <div className="bg-section border border-border space-y-3 p-5 md:p-6 rounded-[20px] shadow-md transition-colors duration-300">

            <span className="bg-linear-to-l from-gradient-black to-secondary h-10 w-10 flex justify-center items-center rounded-full font-bold text-white">
              3
            </span>

            <h3 className="text-heading font-bold text-lg md:text-xl">
              Get job-ready
            </h3>

            <p className="text-text font-normal text-sm md:text-base leading-relaxed">
              Certificate on completion and job support.
            </p>

          </div>

        </div>

      </section>

      {/* Our Offices Section */}
      <section className="bg-section py-10 md:py-16 lg:py-20 transition-colors duration-300">

        <div className="px-4 sm:px-6 md:px-10 lg:px-20">

          {/* Section Heading */}
          <div className="text-center">

            <p className="text-body font-medium text-sm">
              OUR OFFICES
            </p>

            <h2 className="text-heading font-heading font-extrabold text-2xl md:text-3xl lg:text-4xl leading-tight mt-3">
              We have multiple branches across Nepal
            </h2>

          </div>

          {/* Office Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-10">

            {ContactDetails.map((item) => (
              <div
                key={item.location}
                className="bg-card border border-border rounded-[10px] shadow-md w-full min-w-0 p-5 text-center transition-colors duration-300"
              >

                <p className="text-body font-medium text-sm">
                  {item.office} Office
                </p>

                <h3 className="text-heading font-bold text-lg mt-2">
                  {item.location}
                </h3>

                <a
                  href={`tel:${item.contactnbr}`}
                  className="text-body hover:text-accent font-bold text-base md:text-lg inline-block mt-2 wrap-break-word transition-colors duration-300"
                >
                  {item.contactnbr}
                </a>

              </div>
            ))}

          </div>

        </div>

      </section>

    </main>
  );
};

export default About;
