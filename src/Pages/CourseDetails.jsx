
import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import { courses } from "../data/courses";
import { ArrowRight, Phone, CheckCircle } from "lucide-react";

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const Course = courses.find(
    (item) => item.id.toString() === id
  );

  // Course Not Found
  if (!Course) {
    return (
      <div className="min-h-[60vh] bg-background flex flex-col items-center justify-center gap-5 px-4">

        <h1 className="text-xl md:text-2xl font-bold text-danger dark:text-red-400 text-center">
          Oops! Course not found.
        </h1>

        <button
          onClick={() => navigate("/course")}
          className="bg-button hover:bg-button-hover text-white px-6 py-3 rounded-full font-semibold cursor-pointer transition-colors duration-300"
        >
          View All Courses
        </button>

      </div>
    );
  }

  // Apply Now
  const handleApplyNow = () => {
    navigate("/Apply", {
      state: { course: Course },
    });
  };

  // Common Card Styles
  const cardClass =
    "bg-card border border-border p-5 sm:p-6 md:p-8 rounded-[20px] shadow-sm transition-colors duration-300";

  const headingClass =
    "text-heading font-heading font-extrabold text-xl md:text-2xl mb-4";

  const paragraphClass =
    "text-text font-normal text-sm md:text-base leading-relaxed";

  return (
    <main className="bg-background text-text transition-colors duration-300">

      {/* Course Banner */}
      <section className="relative min-h-[299px] w-full flex flex-col justify-center px-4 sm:px-6 md:px-10 lg:px-20 py-10 overflow-hidden bg-gradient-black">

        {/* Background Image */}
        <img
          src={Course.image}
          alt={Course.name}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-gradient-black via-gradient-black/80 to-gradient-black/40 dark:to-gradient-black/70" />

        {/* Banner Content */}
        <div className="relative z-10 flex flex-col gap-4">

          <Breadcrumb />

          <h1 className="font-heading font-extrabold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white">
            {Course.name}
          </h1>

          <p className="text-white font-light text-sm md:text-base leading-relaxed max-w-3xl">
            {Course.description}
          </p>

        </div>

      </section>

      {/* Course Details Section */}
      <section className="bg-background-light py-8 md:py-12 lg:py-16 px-4 sm:px-6 md:px-10 lg:px-20 transition-colors duration-300">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">

          {/* Left Side - Course Information */}
          <div className="lg:col-span-2 flex flex-col gap-5 md:gap-6 min-w-0">

            {/* Course Overview */}
            <div className={cardClass}>

              <h2 className={headingClass}>
                Course overview
              </h2>

              <p className={paragraphClass}>
                {Course.overview}
              </p>

            </div>

            {/* What You Will Learn */}
            <div className={cardClass}>

              <h2 className={headingClass}>
                What you will learn
              </h2>

              <ul className="flex flex-col gap-3">

                {Course.whatYouLearn.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3"
                  >

                    <CheckCircle
                      size={18}
                      className="text-body shrink-0 mt-1"
                    />

                    <p className={paragraphClass}>
                      {item}
                    </p>

                  </li>
                ))}

              </ul>

            </div>

            {/* Who Is This Course For */}
            <div className={cardClass}>

              <h2 className={headingClass}>
                Who is this course for?
              </h2>

              <p className={paragraphClass}>
                {Course.whoIsThisFor}
              </p>

            </div>

            {/* Course Features */}
            <div className={cardClass}>

              <h2 className={headingClass}>
                Course features
              </h2>

              <div className="flex flex-wrap gap-3">

                {Course.features.map((item, index) => (
                  <span
                    key={index}
                    className="bg-section text-body border border-border px-4 py-2 md:px-5 md:py-3 rounded-full font-semibold text-xs sm:text-sm md:text-base"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </div>

          </div>

          {/* Right Side - Course Summary */}
          <aside className="bg-card border border-border p-5 sm:p-6 md:p-8 rounded-[20px] shadow-md h-fit min-w-0 lg:sticky lg:top-6 transition-colors duration-300">

            <h2 className="text-body font-heading font-extrabold text-xl md:text-2xl leading-tight mb-5">
              {Course.name}
            </h2>

            {/* Duration */}
            <div className="flex justify-between items-start gap-4 py-3">

              <p className="text-muted font-normal text-sm md:text-base">
                Duration
              </p>

              <p className="text-heading font-semibold text-sm md:text-base text-right">
                {Course.duration}
              </p>

            </div>

            {/* Certificate */}
            <div className="flex justify-between items-start gap-4 py-3">

              <p className="text-muted font-normal text-sm md:text-base">
                Certificate
              </p>

              <p className="text-heading font-semibold text-sm md:text-base">
                Provided
              </p>

            </div>

            {/* Job Support */}
            <div className="flex justify-between items-start gap-4 py-3">

              <p className="text-muted font-normal text-sm md:text-base">
                Job support
              </p>

              <p className="text-heading font-semibold text-sm md:text-base">
                100%
              </p>

            </div>

            <hr className="border-border mt-3" />

            {/* Apply Now Button */}
            <button
              type="button"
              onClick={handleApplyNow}
              className="mt-5 w-full flex justify-center items-center gap-3 bg-button hover:bg-button-hover text-white font-bold text-sm md:text-base py-3 md:py-4 px-4 rounded-[10px] cursor-pointer transition-all duration-300"
            >
              Apply Now
              <ArrowRight size={20} />
            </button>

            {/* Call Button */}
            <a
              href="tel:+9779747540037"
              className="mt-4 w-full flex justify-center items-center gap-2 text-body font-semibold text-sm md:text-base py-3 md:py-4 px-4 border border-body rounded-[10px] hover:bg-section transition-all duration-300"
            >
              <Phone size={18} />
              Call 9747540037
            </a>

          </aside>

        </div>

      </section>

    </main>
  );
};

export default CourseDetails;
