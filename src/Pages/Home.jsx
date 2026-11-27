
import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { courses } from "../data/courses";
import { Choose } from "../data/choose";
import { ContactDetails } from "../data/Contactdetails";

const Home = () => {
  const navigate = useNavigate();

  const handlePress = () => {
    navigate("/course");
  };

  const handleDetails = (courseid) => {
    navigate(`/course/${courseid}`);
  };

  const handleApplyNow = () => {
    navigate("/Apply");
  };

  return (
    <main className="bg-background text-text transition-colors duration-300">

      {/* Hero Section */}
      <section className="lg:min-h-[627px] w-full bg-linear-to-r from-gradient-black to-accent dark:to-primary flex items-center justify-center py-12 lg:py-16">

        <div className="w-full flex flex-col lg:flex-row gap-8 items-center justify-between px-4 sm:px-6 md:px-10 lg:px-20">

          {/* Hero Content */}
          <div className="flex flex-col gap-4 w-full lg:w-1/2 min-w-0">

            <p className="bg-secondary text-subheading px-4 py-1 w-fit rounded-lg text-xs sm:text-sm md:text-base">
              IT Training Institute | Kathmandu
            </p>

            <h1 className="font-heading font-extrabold leading-[1.2] text-4xl sm:text-5xl lg:text-6xl text-white">
              Learn today,
              <br />
              <span className="text-subheading">
                lead tomorrow
              </span>
            </h1>

            <p className="text-white text-sm md:text-base leading-relaxed">
              Practical IT courses in Digital Marketing, Design, Web,
              Cybersecurity, Video Editing and UI/UX - with expert mentors,
              certificate and job support.
            </p>

            {/* Hero Buttons */}
            <div className="flex flex-wrap gap-3 sm:gap-4">

              <button
                type="button"
                onClick={handleApplyNow}
                className="bg-subheading text-brand-dark px-4 py-2 rounded-lg cursor-pointer text-sm md:text-base font-semibold hover:scale-105 transition-transform duration-300"
              >
                Apply Now
              </button>

              <button
                type="button"
                onClick={handlePress}
                className="bg-transparent border border-white text-white px-4 py-2 rounded-lg cursor-pointer text-sm md:text-base font-medium hover:bg-white/10 transition-colors duration-300"
              >
                View Courses
              </button>

            </div>
          </div>

          {/* Hero Logo */}
          <div className="bg-primary rounded-3xl flex items-center justify-center border border-accent p-4 w-full lg:w-1/2 min-w-0">

            <img
              src={logo}
              alt="Digi Learn Info Tech - IT Training Institute in Kathmandu"
              className="w-full max-w-[500px] h-48 sm:h-64 md:h-80 lg:h-90 object-contain"
            />

          </div>
        </div>
      </section>

      {/* Course Section */}
      <section className="bg-section pt-10 md:pt-16 lg:pt-20 transition-colors duration-300">

        <div className="text-center px-4">

          <p className="text-primary dark:text-subheading font-medium text-sm">
            OUR COURSES
          </p>

          <h2 className="text-heading font-extrabold text-2xl md:text-3xl lg:text-4xl mt-2">
            Choose your career path
          </h2>

          <p className="text-muted font-normal text-sm md:text-base mt-2">
            Hands-on programs built to make you job-ready.
          </p>

        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 pt-8 md:pt-12 lg:pt-20 px-4 sm:px-6 md:px-10 lg:px-20">

          {courses.slice(0, 6).map((course) => (
            <div
              key={course.id}
              className="bg-background-light border border-border p-4 rounded-lg shadow-lg flex flex-col min-w-0 transition-colors duration-300"
            >

              {/* Course Image */}
              <div className="relative overflow-hidden rounded-[10px]">

                <img
                  src={course.image}
                  alt={course.name}
                  loading="lazy"
                  className="w-full h-48 md:h-52 object-cover"
                />

                <div className="absolute inset-0 bg-linear-to-t from-primary/80 to-transparent">

                  <span className="text-brand-dark bg-subheading px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm absolute top-2 right-2">
                    {course.duration}
                  </span>

                </div>
              </div>

              {/* Course Content */}
              <div className="flex-1">

                <h3 className="text-lg md:text-xl font-bold text-primary dark:text-subheading mt-3 text-center">
                  {course.name}
                </h3>

                <div className="h-0.5 bg-border my-2 mx-5"></div>

                <p className="font-normal text-muted text-sm md:text-base leading-relaxed wrap-break-word">
                  {course.description}
                </p>

              </div>

              {/* Course Button */}
              <div className="mt-4">

                <hr className="border-border mb-3" />

                <div className="flex justify-end">

                  <button
                    type="button"
                    onClick={() => handleDetails(course.id)}
                    className="bg-accent hover:bg-secondary rounded-[10px] text-brand-dark hover:text-white px-3 py-2 text-sm font-medium cursor-pointer transition-colors duration-300"
                  >
                    More details
                  </button>

                </div>
              </div>
            </div>
          ))}

        </div>

        {/* View All Courses */}
        <div className="py-10 text-center">

          <button
            type="button"
            onClick={handlePress}
            className="bg-button hover:bg-button-hover text-white rounded-full py-2.5 px-5 text-sm md:text-base font-semibold cursor-pointer hover:scale-105 transition-all duration-300"
          >
            View All Courses
          </button>

        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-brand-dark py-12 md:py-16 lg:py-20">

        <div className="text-center px-4">

          <p className="text-subheading text-sm font-bold uppercase">
            Why Choose Us
          </p>

          <h2 className="text-white font-bold text-3xl sm:text-4xl lg:text-5xl mt-4">
            Learn with confidence
          </h2>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-10 px-4 sm:px-6 md:px-10 lg:px-20">

          {Choose.map((item, index) => (
            <div
              key={item.id ?? index}
              className="bg-primary p-5 flex flex-col gap-3 rounded-[10px] w-full min-w-0"
            >

              <span className="bg-subheading h-10 w-10 flex justify-center items-center rounded-full font-bold text-primary">
                {item.id}
              </span>

              <h3 className="text-white font-bold text-lg md:text-xl">
                {item.title}
              </h3>

              <p className="font-normal text-[#CFE9D8] text-sm md:text-base leading-relaxed">
                {item.description}
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* About Section */}
      <section className="bg-background mb-10 transition-colors duration-300">

        <div className="flex flex-col lg:flex-row justify-around items-center gap-8 lg:gap-12 py-12 md:py-16 lg:py-20 px-4 sm:px-6 md:px-10 lg:px-20">

          {/* About Image Placeholder */}
          <div className="bg-primary h-56 sm:h-64 md:h-80 w-full lg:w-[45%] rounded-[20px]"></div>

          {/* About Content */}
          <div className="w-full lg:w-1/2 min-w-0">

            <p className="font-medium text-sm text-body">
              ABOUT US
            </p>

            <h2 className="text-heading font-bold text-3xl sm:text-4xl lg:text-5xl mt-4">
              Digi Learn Info Tech
            </h2>

            <p className="text-muted font-normal text-base md:text-lg leading-relaxed mt-4">
              We are an IT training institute in Kathmandu helping students
              build practical skills in digital marketing, design, web,
              security, video editing and UI/UX using AI tools, expert mentors
              and real projects.
            </p>

          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-section py-12 md:py-16 lg:py-20 mb-10 transition-colors duration-300">

        <div className="text-center px-4">

          <p className="font-medium text-sm text-body">
            CONTACT
          </p>

          <h2 className="text-heading font-bold text-3xl sm:text-4xl lg:text-5xl mt-4">
            Visit us or call to enroll
          </h2>

        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-10 px-4 sm:px-6 md:px-10 lg:px-20">

          {ContactDetails.map((item) => (
            <div
              key={item.location}
              className="bg-card border border-border shadow-md p-5 rounded-[20px] w-full min-w-0 text-center transition-colors duration-300"
            >

              <p className="text-body font-medium text-sm">
                {item.office} Office
              </p>

              <h3 className="text-heading font-bold text-base mt-2">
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
      </section>

    </main>
  );
};

export default Home;
