
import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  const navigate = useNavigate();

  const handleApplyNow = () => {
    navigate("/Apply");
  };

  return (
    <section className="bg-subheading dark:bg-primary w-full min-h-[204px] py-8 md:py-10 transition-colors duration-300">

      <div className="flex flex-col md:flex-row items-center justify-around gap-6 px-4 sm:px-6 md:px-10 lg:px-20">

        {/* CTA Content */}
        <div className="text-center md:text-left">

          <h2 className="text-primary dark:text-subheading font-heading font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight max-w-[600px]">
            Ready to start your IT career?
          </h2>

          <p className="text-brand-dark dark:text-white text-sm md:text-base mt-3 leading-relaxed">
            Apply now and learn with expert mentors.
          </p>

        </div>

        {/* Apply Button */}
        <button
          type="button"
          onClick={handleApplyNow}
          className="flex items-center justify-center gap-3 bg-primary dark:bg-subheading text-white dark:text-brand-dark hover:bg-button-hover dark:hover:bg-subheading/90 font-bold text-sm md:text-base py-3 md:py-4 px-6 md:px-8 rounded-full cursor-pointer whitespace-nowrap shrink-0 hover:scale-105 transition-all duration-300"
        >
          Apply Now
          <ArrowRight size={20} />
        </button>

      </div>

    </section>
  );
};

export default CTA;
