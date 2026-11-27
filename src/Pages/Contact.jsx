
import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import Contactform from "../components/Contactform";
import Map from "../components/map";

const Contact = () => {
  return (
    <main className="bg-background text-text transition-colors duration-300">

      {/* Banner Section */}
      <section className="min-h-[299px] w-full bg-linear-to-r from-gradient-black to-accent dark:to-primary flex flex-col gap-4 justify-center px-4 sm:px-6 md:px-10 lg:px-20 py-10">

        <Breadcrumb />

        <h1 className="font-heading font-extrabold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white">
          Contact
        </h1>

        <p className="text-white font-light text-sm md:text-base leading-relaxed max-w-3xl">
          Visit our office, call us, or send a message - we will help you
          choose the right course.
        </p>

      </section>

      {/* Contact Section */}
      <section className="bg-section py-10 md:py-16 lg:py-20 transition-colors duration-300">

        <div className="flex flex-col gap-8 md:gap-12">

          {/* Contact Form */}
          <Contactform />

          {/* Google Map */}
          <Map />

        </div>

      </section>

    </main>
  );
};

export default Contact;
