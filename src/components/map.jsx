
import React from "react";
import { MapPin } from "lucide-react";

const Map = () => {
  return (
    <section className="w-full px-4 sm:px-6 md:px-10 lg:px-20">

      {/* Section Heading */}
      <div className="text-center mb-6 md:mb-10">

        <p className="text-body font-bold text-sm">
          OUR LOCATION
        </p>

        <h2 className="text-heading font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl mt-3">
          Find us on the map
        </h2>

        <p className="text-muted text-sm md:text-base mt-3">
          Visit our office and start your learning journey.
        </p>

      </div>

      {/* Map Container */}
      <div className="bg-card border border-border w-full h-[280px] sm:h-[350px] lg:h-[450px] rounded-[20px] shadow-md flex flex-col justify-center items-center gap-4 overflow-hidden transition-colors duration-300">

        <div className="bg-section w-16 h-16 rounded-full flex justify-center items-center">

          <MapPin size={32} className="text-body" />

        </div>

        <p className="text-heading font-semibold text-base md:text-lg">
          Google Map
        </p>

        <p className="text-muted text-sm">
          Map location coming soon.
        </p>

      </div>

    </section>
  );
};

export default Map;
