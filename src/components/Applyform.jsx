
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { ContactDetails } from "../data/Contactdetails";
import { useLocation } from "react-router-dom";
import { courses } from "../data/courses";
import { supabase } from "../lib/supabase";
import {
  LoaderCircle,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Phone,
} from "lucide-react";

const Applyform = () => {
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const location = useLocation();
  const selectedCourse = location.state?.course?.id ?? "";

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      course: selectedCourse.toString(),
      office: "",
    },
  });

  // Selected Branch
  const selectedOffice = watch("office");

  // Form Submit
  const onSubmit = async (data) => {
    setLoading(true);
    setSuccess(false);
    setSubmitError("");

    try {
      const course = courses.find(
        (item) => item.id.toString() === data.course.toString()
      );

      if (!course) {
        throw new Error("Please select a valid course.");
      }

      const { error } = await supabase
        .from("applications")
        .insert([
          {
            name: data.name,
            email: data.email,
            phone: data.phone,
            course: course.name,
            office: data.office,
          },
        ]);

      if (error) throw error;

      setSuccess(true);
      reset();

    } catch (error) {
      console.error("Supabase Error:", error);
      setSubmitError(error.message);

    } finally {
      setLoading(false);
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

      {/* Application Form Section */}
      <section className="w-full min-w-0">

        <div className="bg-card border border-border rounded-[20px] shadow-md p-5 sm:p-6 md:p-8 lg:p-10 transition-colors duration-300">

          <h2 className="text-center font-heading font-bold text-heading text-2xl md:text-3xl mb-6">
            Apply for Admission
          </h2>

          <form
            onSubmit={handleSubmit(onSubmit)}
            onChange={() => {
              setSuccess(false);
              setSubmitError("");
            }}
            className="flex flex-col gap-5"
          >

            {/* Full Name */}
            <div>

              <label htmlFor="apply-name" className={labelClass}>
                Full Name
              </label>

              <input
                id="apply-name"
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

              <label htmlFor="apply-email" className={labelClass}>
                Email
              </label>

              <input
                id="apply-email"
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

              <label htmlFor="apply-phone" className={labelClass}>
                Phone Number
              </label>

              <input
                id="apply-phone"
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

            {/* Select Course */}
            <div>

              <label htmlFor="apply-course" className={labelClass}>
                Course
              </label>

              <select
                id="apply-course"
                className={`${inputClass} cursor-pointer`}
                {...register("course", {
                  required: "Please select a course",
                })}
              >

                <option value="">
                  Choose Course
                </option>

                {courses.map((item) => (
                  <option
                    key={item.id}
                    value={item.id.toString()}
                  >
                    {item.name}
                  </option>
                ))}

              </select>

              {errors.course && (
                <p className={errorClass}>
                  {errors.course.message}
                </p>
              )}

            </div>

            {/* Preferred Branch */}
            <fieldset className="min-w-0">

              <legend className={labelClass}>
                Preferred Branch
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mt-2">

                {ContactDetails.map((item) => (
                  <label
                    key={item.location}
                    className="cursor-pointer min-w-0"
                  >

                    <input
                      type="radio"
                      value={item.location}
                      className="peer sr-only"
                      {...register("office", {
                        required: "Please select a branch",
                      })}
                    />

                    {/* Branch Card */}
                    <div
                      className={`h-full p-4 rounded-[12px] border-2 flex items-center justify-between gap-3 peer-focus-visible:ring-2 peer-focus-visible:ring-accent transition-all duration-300 ${
                        selectedOffice === item.location
                          ? "bg-accent/10 border-accent"
                          : "bg-input border-border hover:border-accent"
                      }`}
                    >

                      <div className="min-w-0">

                        <p className="text-body font-medium text-xs md:text-sm">
                          {item.office} Office
                        </p>

                        <p className="text-heading font-semibold text-sm md:text-base mt-1 wrap-break-word">
                          {item.location}
                        </p>

                      </div>

                      {/* Radio Circle */}
                      <div
                        className={`h-5 w-5 shrink-0 rounded-full border-2 flex justify-center items-center ${
                          selectedOffice === item.location
                            ? "border-accent"
                            : "border-muted"
                        }`}
                      >

                        {selectedOffice === item.location && (
                          <div className="bg-accent h-3 w-3 rounded-full" />
                        )}

                      </div>

                    </div>

                  </label>
                ))}

              </div>

              {errors.office && (
                <p className={errorClass}>
                  {errors.office.message}
                </p>
              )}

            </fieldset>

            {/* Success Message */}
            {success && (
              <div
                role="status"
                className="flex items-center gap-3 bg-success/10 border border-success/30 text-success dark:text-green-400 p-4 rounded-[10px] text-sm"
              >

                <CheckCircle size={20} className="shrink-0" />

                <p>Application submitted successfully!</p>

              </div>
            )}

            {/* Error Message */}
            {submitError && (
              <div
                role="alert"
                className="flex items-center gap-3 bg-danger/10 border border-danger/30 text-danger dark:text-red-400 p-4 rounded-[10px] text-sm"
              >

                <AlertCircle size={20} className="shrink-0" />

                <p className="wrap-break-word">
                  {submitError}
                </p>

              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-3 bg-button hover:bg-button-hover text-white py-3 md:py-4 px-5 rounded-[20px] mt-2 text-sm md:text-base font-bold cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
            >

              {loading ? (
                <>
                  <LoaderCircle
                    size={20}
                    className="animate-spin"
                  />
                  Submitting...
                </>
              ) : (
                <>
                  Apply Now
                  <ArrowRight size={20} />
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
                className="flex items-center gap-2 text-body hover:text-accent font-bold text-base md:text-lg mt-3 transition-colors duration-300"
              >

                <Phone size={18} className="shrink-0" />

                <span className="wrap-break-word min-w-0">
                  {item.contactnbr}
                </span>

              </a>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
};

export default Applyform;
