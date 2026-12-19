import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaImage,
  FaPalette,
  FaTimes,
  FaUpload,
} from "react-icons/fa";
import customImg from "../assets/custom1.jpg";
import { useLanguage } from "../context/LanguageContext.jsx";
import enTranslations from "../translations/en.json";
import amTranslations from "../translations/am.json";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const CustomOrder = () => {
  const { language } = useLanguage();
  const translations = language === "AM" ? amTranslations : enTranslations;
  const translate = (text) => translations[text] || text;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [details, setDetails] = useState("");
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const photoInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");

  useEffect(() => {
    if (submitted) {
      window.scrollTo(0, 0);
    }
  }, [submitted]);

  useEffect(() => {
    if (!photo) {
      setPhotoPreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(photo);
    setPhotoPreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [photo]);

  const submitCustomOrder = async (event) => {
    event.preventDefault();
    setError("");

    if (!photo || !["image/jpeg", "image/png", "image/webp"].includes(photo.type)) {
      setError(translate("Please upload a JPG, PNG, or WebP design photo."));
      return;
    }

    if (photo.size > 3 * 1024 * 1024) {
      setError(translate("Please choose an image smaller than 3 MB."));
      return;
    }

    const formData = new FormData();
    formData.append("name", name.trim());
    formData.append("phone", phone.trim());
    formData.append("address", address.trim());
    formData.append("details", details.trim());
    formData.append("designPhoto", photo);

    try {
      setLoading(true);
      await axios.post(`${API_URL}/api/custom-design-requests`, formData);
      setSubmittedName(name.trim());
      setSubmitted(true);
      setName("");
      setPhone("");
      setAddress("");
      setDetails("");
      setPhoto(null);
      event.target.reset();
    } catch (requestError) {
      setError(
        translate(
          requestError.response?.data?.message ||
            "We could not submit your request. Please try again.",
        ),
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#fff7f9] via-white to-[#ffe8ef] px-5 py-20">
        <section
          aria-labelledby="custom-order-success-title"
          aria-live="polite"
          className="w-full max-w-2xl rounded-[2rem] border border-pink-100 bg-white p-8 text-center shadow-xl sm:p-14"
        >
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-5xl text-green-600">
            <FaCheckCircle aria-hidden="true" />
          </div>
          <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#c52d62]">
            🎉 {translate("Request received")}
          </p>
          <h1
            id="custom-order-success-title"
            className="mt-4 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl"
          >
            {translate("Thank you")}
            {language === "AM" ? "፣" : ","} {submittedName}!
          </h1>
          <h2 className="mt-4 text-lg font-semibold text-gray-800 sm:text-xl">
            {translate("Your design request has been received.")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-gray-600">
            {translate(
              "We will call you to confirm your details and explain the next steps.",
            )}
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/gallery"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c52d62] px-6 py-3 font-semibold text-white transition hover:bg-[#a92353]"
            >
              {translate("Continue browsing designs")}
              <FaArrowRight aria-hidden="true" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full border border-gray-200 px-6 py-3 font-semibold text-gray-700 transition hover:border-[#c52d62] hover:text-[#c52d62]"
            >
              {translate("Return to home")}
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-gradient-to-br from-[#fff7f9] via-white to-[#ffe8ef] px-4 pb-20 pt-3 sm:px-8 sm:pt-6 md:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-32 -z-10 h-80 w-80 rounded-full bg-pink-200/30 blur-3xl"
      />
      <section className="mx-auto max-w-6xl">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 rounded-full border border-pink-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#a92353] shadow-sm transition hover:border-pink-200 hover:bg-white sm:px-4 sm:py-2 sm:text-sm"
        >
          <FaArrowLeft aria-hidden="true" /> {translate("Back to Our Designs")}
        </Link>

        <header className="mx-auto mt-4 max-w-3xl text-center sm:mt-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-100 bg-white/90 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#c52d62] shadow-sm sm:px-5 sm:py-2 sm:text-xs">
            <FaPalette aria-hidden="true" /> {translate("Designed around you")}
          </span>
          <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:mt-5 sm:text-5xl">
            {translate("Request a Custom Design")}
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-xs leading-5 text-gray-600 sm:mt-4 sm:text-base sm:leading-7">
            {translate(
              "Share your inspiration and preferences. Our designer will review your request and contact you to discuss the next steps.",
            )}
          </p>
        </header>

        <div className="mx-auto mt-5 grid max-w-5xl overflow-hidden rounded-[1.5rem] border border-pink-100/80 bg-white shadow-[0_24px_80px_-36px_rgba(169,35,83,0.3)] sm:mt-10 sm:rounded-[2rem] lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="order-2 relative min-h-40 overflow-hidden bg-[#24151d] sm:min-h-64 lg:order-1 lg:min-h-full">
            <img
              src={customImg}
              alt={translate("A previous Akberet Collection design")}
              className="absolute inset-0 h-full w-full object-cover object-center opacity-70 transition duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-9">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-pink-200 sm:text-sm">
                Akberet Collection
              </p>
              <h2 className="mt-1.5 max-w-sm text-lg font-bold leading-snug sm:mt-3 sm:text-3xl">
                {translate("Your idea, thoughtfully brought to life.")}
              </h2>
              <p className="mt-3 hidden text-sm leading-6 text-white/85 sm:block">
                {translate(
                  "Add your contact and delivery details so we can follow up about your design.",
                )}
              </p>
            </div>
          </aside>

          <form
            onSubmit={submitCustomOrder}
            className="order-1 grid content-start gap-5 p-4 sm:gap-6 sm:p-9 lg:order-2"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-gray-700">
                {translate("Your name")}
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  maxLength={100}
                  autoComplete="name"
                  required
                  className="min-w-0 rounded-xl border border-gray-200 bg-white px-4 py-3 font-normal outline-none transition placeholder:text-gray-400 focus:border-[#c52d62] focus:ring-4 focus:ring-pink-100/80"
                />
              </label>

              <label className="grid gap-2 text-sm font-semibold text-gray-700">
                {translate("Phone number")}
                <input
                  type="tel"
                  name="phone"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  maxLength={30}
                  autoComplete="tel"
                  required
                  className="min-w-0 rounded-xl border border-gray-200 bg-white px-4 py-3 font-normal outline-none transition placeholder:text-gray-400 focus:border-[#c52d62] focus:ring-4 focus:ring-pink-100/80"
                />
              </label>
            </div>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              {translate("Delivery address")}
              <input
                type="text"
                name="address"
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                maxLength={300}
                autoComplete="street-address"
                required
                placeholder={translate(
                  "Area, city, and any helpful delivery details",
                )}
                className="min-w-0 rounded-xl border border-gray-200 bg-white px-4 py-3 font-normal outline-none transition placeholder:text-gray-400 focus:border-[#c52d62] focus:ring-4 focus:ring-pink-100/80"
              />
            </label>

            <label className="grid gap-2 text-sm font-semibold text-gray-700">
              {translate("Tell us about your design")}
              <textarea
                name="details"
                value={details}
                onChange={(event) => setDetails(event.target.value)}
                maxLength={2000}
                rows={5}
                required
                placeholder={translate(
                  "Describe the style, colors, fit, fabric, or other details you have in mind.",
                )}
                className="min-w-0 resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 font-normal outline-none transition placeholder:text-gray-400 focus:border-[#c52d62] focus:ring-4 focus:ring-pink-100/80"
              />
            </label>

            <div className="grid gap-2">
              <span className="text-sm font-semibold text-gray-700">
                {translate("Inspiration photo")}
              </span>
              <div className="rounded-2xl border border-dashed border-pink-200 bg-gradient-to-br from-[#fff9fb] to-[#fff3f6] p-4 transition hover:border-[#c52d62] sm:p-5">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt={translate("Selected design photo")}
                      className="h-20 w-20 shrink-0 rounded-xl border border-white object-cover shadow-sm"
                    />
                  ) : (
                    <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-white text-3xl text-[#c52d62] shadow-sm">
                      <FaImage aria-hidden="true" />
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="break-all text-sm font-semibold text-gray-800">
                      {photo?.name || translate("Choose a photo")}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {translate("JPG, PNG, or WebP · Up to 3 MB")}
                    </p>
                  </div>
                  <label className="relative inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-[#c52d62] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a92353] focus-within:ring-4 focus-within:ring-pink-200 sm:w-auto">
                    <FaUpload aria-hidden="true" />
                    <span>{translate(photo ? "Change photo" : "Choose a photo")}</span>
                    <input
                      type="file"
                      name="designPhoto"
                      ref={photoInputRef}
                      accept="image/jpeg,image/png,image/webp"
                      required
                      aria-label={translate("Inspiration photo")}
                      onChange={(event) =>
                        setPhoto(event.target.files?.[0] || null)
                      }
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                  </label>
                </div>
                {photo && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-pink-100 pt-3">
                    <span className="text-xs text-gray-500">
                      {translate("Selected photo")}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setPhoto(null);
                        if (photoInputRef.current) {
                          photoInputRef.current.value = "";
                        }
                      }}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-gray-600 transition hover:bg-white hover:text-[#a92353]"
                    >
                      <FaTimes aria-hidden="true" />
                      {translate("Remove photo")}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c52d62] px-6 py-3.5 font-semibold text-white shadow-lg shadow-pink-200/70 transition hover:-translate-y-0.5 hover:bg-[#a92353] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? translate("Submitting request...")
                : translate("Submit custom order")}
              {!loading && <FaArrowRight aria-hidden="true" />}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
};

export default CustomOrder;
