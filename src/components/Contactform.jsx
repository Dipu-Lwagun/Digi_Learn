
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { ContactDetails } from "../data/Contactdetails";
import { supabase } from "../lib/supabase";
import { LoaderCircle, Send, CheckCircle } from "lucide-react";

const Contactform = () => {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  // Submit Contact Form
  const onSubmit = async (data) => {
    try {
      setSuccess(false);

      const { error } = await supabase
        .from("contacts")
        .insert({
          name: data.name,
          email: data.email,
          phone: data.phone,
          message: data.message,
        });

      if (error) {
        throw error;
      }

      setSuccess(true);
      alert("Your message has been submitted successfully!");
      reset();

    } catch (error) {
      console.error("Supabase insert error:", error.message);
      alert("Failed to send message. Please try again later.");
    }
  };

  // Common Input Styles
  const inputClass =
    "w-full rounded-[10px] px-4 py-3 bg-input text-heading placeholder:text-muted text-sm md:text-base border border-border outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300";

  const labelClass =
    "block text-heading font-semibold text-sm md:text-base mb-2";

  const errorClass =
    "text-danger dark:text-red-400 text-xs md:text-sm mt-1";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] items-start gap-6 md:gap-8 px-4 sm:px-6 md:px-10 lg:px-20">

      {/* Contact Form Section */}
      <section className="w-full min-w-0">

        <div className="bg-card border border-border rounded-[20px] shadow-md p-5 sm:p-6 md:p-8 lg:p-10 transition-colors duration-300">

          <h2 className="text-center font-heading font-bold text-heading text-2xl md:text-3xl mb-6">
            Send us a message
          </h2>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >

            {/* Full Name */}
            <div>

              <label htmlFor="contact-name" className={labelClass}>
                Full Name
              </label>

              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                className={inputClass}
                placeholder="Your full name"
                {...register("name", {
                  required: "Name is required",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters",
                  },
                })}
              />

              {errors.name && (
                <p className={errorClass}>
                  {errors.name.message}
                </p>
              )}

            </div>

            {/* Email */}
            <div>

              <label htmlFor="contact-email" className={labelClass}>
                Email
              </label>

              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                className={inputClass}
                placeholder="youremail@gmail.com"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
              />

              {errors.email && (
                <p className={errorClass}>
                  {errors.email.message}
                </p>
              )}

            </div>

            {/* Phone Number */}
            <div>

              <label htmlFor="contact-phone" className={labelClass}>
                Phone Number
              </label>

              <input
                id="contact-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                maxLength={10}
                className={inputClass}
                placeholder="9800000000"
                {...register("phone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Phone number must be 10 digits",
                  },
                })}
              />

              {errors.phone && (
                <p className={errorClass}>
                  {errors.phone.message}
                </p>
              )}

            </div>

            {/* Message */}
            <div>

              <label htmlFor="contact-message" className={labelClass}>
                Message
              </label>

              <textarea
                id="contact-message"
                placeholder="How can we help you?"
                rows={5}
                className={`${inputClass} resize-y`}
                {...register("message", {
                  required: "Message is required",
                  minLength: {
                    value: 10,
                    message: "Message must be at least 10 characters",
                  },
                })}
              />

              {errors.message && (
                <p className={errorClass}>
                  {errors.message.message}
                </p>
              )}

            </div>

            {/* Success Message */}
            {success && (
              <div
                role="status"
                className="flex items-center gap-2 bg-success/10 border border-success/30 text-success dark:text-green-400 p-3 rounded-[10px] text-sm"
              >
                <CheckCircle size={20} className="shrink-0" />

                <p>Form submitted successfully!</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex justify-center items-center gap-2 bg-button hover:bg-button-hover text-white py-3 md:py-4 px-5 rounded-[20px] mt-2 text-sm md:text-base font-bold cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
            >

              {isSubmitting ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="animate-spin"
                  />
                  Sending Message...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}

            </button>

          </form>

        </div>

      </section>

      {/* Contact Details Section */}
      <section className="w-full min-w-0">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-5">

          {ContactDetails.map((item) => (
            <div
              key={item.location}
              className="bg-card border border-border p-5 md:p-6 rounded-[20px] shadow-md hover:border-accent transition-colors duration-300"
            >

              <p className="text-body font-medium text-sm">
                {item.office} Office
              </p>

              <h3 className="text-heading font-bold text-lg md:text-xl mt-2">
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

    </div>
  );
};

export default Contactform;
