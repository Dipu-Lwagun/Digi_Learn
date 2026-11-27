
import React from "react";
import { courses } from "../data/courses";
import { useNavigate } from "react-router-dom";

const Coursecard = () => {
  const navigate = useNavigate();

  const handleDetails = (courseid) => {
    navigate(`/course/${courseid}`);
  };

  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-16 py-6 md:py-10">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">

        {courses.map((course) => (
          <div
            key={course.id}
            className="group bg-background-light border border-border p-4 rounded-xl shadow-lg relative flex flex-col min-w-0 transition-all duration-300 lg:hover:skew-y-1 hover:z-10 hover:shadow-2xl"
          >

            {/* Course Image */}
            <div className="relative overflow-hidden rounded-[10px]">

              <img
                src={course.image}
                alt={course.name}
                loading="lazy"
                className="w-full h-48 md:h-52 object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-primary/80 to-transparent pointer-events-none" />

              {/* Duration Badge */}
              <span className="absolute top-2 right-2 bg-subheading text-brand-dark px-3 py-1.5 rounded-full font-bold text-xs sm:text-sm">
                {course.duration}
              </span>

            </div>

            {/* Course Content */}
            <div className="flex-1">

              <h3 className="text-lg md:text-xl font-heading font-bold text-primary dark:text-subheading mt-3 text-center">
                {course.name}
              </h3>

              <div className="h-0.5 bg-border my-3 mx-5"></div>

              <p className="font-normal text-muted text-sm md:text-base leading-relaxed wrap-break-word">
                {course.description}
              </p>

            </div>

            {/* Course Details Button */}
            <div className="mt-4">

              <hr className="border-border mb-3" />

              <div className="flex justify-end">

                <button
                  type="button"
                  onClick={() => handleDetails(course.id)}
                  className="bg-accent hover:bg-secondary text-brand-dark hover:text-white px-4 py-2 rounded-[10px] text-sm font-medium cursor-pointer transition-colors duration-300"
                >
                  More details
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
};

export default Coursecard;
