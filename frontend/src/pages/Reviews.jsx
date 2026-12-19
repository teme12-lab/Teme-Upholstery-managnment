import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCheck,
  FaQuoteLeft,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { useLanguage } from "../context/LanguageContext.jsx";
import shewitReviewPhoto from "../assets/review1.jpg";

const Reviews = () => {
  const { language } = useLanguage();
  const amharic = language === "AM";
  const gratitudePoints = amharic
    ? [
        {
          title: "ከልብ እናመሰግናለን",
          text: "አክበረት ኮሌክሽንን ለሚወዱና ለሚያምኑ ደንበኞቻችን።",
        },
        {
          title: "አስተያየታችሁ ስጦታችን ነው",
          text: "እውነተኛ አስተያየታችሁ የምንኮራበት ትልቅ ስጦታ ነው።",
        },
        {
          title: "እምነታችሁ ያበረታናል",
          text: "ከጉዟችን ጋር አብራችሁ መራመዳችሁ ለእድገታችን ትልቅ ማበረታቻ ነው።",
        },
      ]
    : [
        {
          title: "With heartfelt thanks",
          text: "To every customer who chooses and trusts Akberet Collection.",
        },
        {
          title: "Your words matter",
          text: "Every honest review and kind note is a gift we truly value.",
        },
        {
          title: "Growing together",
          text: "Your continued trust inspires us to keep moving forward.",
        },
      ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#fbf8f9] text-[#211820]">
      <section className="relative isolate overflow-hidden px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-36">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#fff5f8] via-white to-[#f8eee6]" />
        <div className="absolute -right-20 top-12 -z-10 h-72 w-72 rounded-full bg-pink-200/30 blur-3xl" />
        <div className="absolute -left-20 bottom-0 -z-10 h-64 w-64 rounded-full bg-amber-100/40 blur-3xl" />

        <Motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-pink-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#bd315f] shadow-sm backdrop-blur">
            <FaQuoteLeft aria-hidden="true" />
            {amharic ? "የደንበኞቻችን ድምፅ" : "A note from our community"}
          </span>
          <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-5xl">
            {amharic
              ? "የደንበኞቻችን አስተያየትና እርካታ"
              : "Customer Reviews & Satisfaction"}
          </h1>
          <div className="mt-8 grid gap-3 text-left sm:grid-cols-3">
            {gratitudePoints.map((point, index) => (
              <Motion.div
                key={point.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl border border-white bg-white/75 p-4 shadow-sm backdrop-blur sm:p-5"
              >
                <span className="text-[11px] font-bold tracking-[0.14em] text-[#bd315f]">
                  0{index + 1}
                </span>
                <h2 className="mt-2 text-sm font-bold text-gray-900 sm:text-base">
                  {point.title}
                </h2>
                <p className="mt-1.5 text-xs leading-6 text-gray-600 sm:text-sm">
                  {point.text}
                </p>
              </Motion.div>
            ))}
          </div>
        </Motion.header>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-24">
        <Motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_30px_90px_-48px_rgba(80,30,50,0.42)] lg:grid-cols-[0.85fr_1.15fr]"
        >
          <div className="flex flex-col items-center justify-center gap-5 bg-gradient-to-br from-[#f6e8ed] via-[#fdf7f8] to-[#f2e7df] p-5 sm:p-8 lg:p-10">
            <img
              src={shewitReviewPhoto}
              alt={
                amharic
                  ? "የአክበረት ኮሌክሽን ደንበኛ ሸዊት ሀይሌ"
                  : "Akberet Collection customer Shewit Haile"
              }
              loading="lazy"
              decoding="async"
              className="block h-auto max-h-[620px] w-full max-w-[440px] rounded-[1.4rem] object-contain shadow-[0_22px_55px_-24px_rgba(40,20,30,0.45)]"
            />
            <div className="w-full max-w-[440px]">
              <p className="text-xl font-bold text-gray-950">Shewit Haile</p>
              <p className="mt-1.5 flex items-center gap-2 text-sm text-gray-600">
                <FaLocationDot aria-hidden="true" />
                {amharic ? "ዱባይ፣ ዩናይትድ አረብ ኤሚሬቶች" : "Dubai, United Arab Emirates"}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff0f4] text-lg text-[#bd315f]">
              <FaQuoteLeft aria-hidden="true" />
            </div>
            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#bd315f]">
              {amharic ? "የደንበኛ ተሞክሮ" : "Customer experience"}
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-gray-950 sm:text-3xl">
              {amharic ? "ፈጣንና አስተማማኝ አገልግሎት" : "Fast, Reliable Service"}
            </h2>
            <blockquote className="mt-6 rounded-2xl border border-pink-100 bg-[#fff9fb] p-5 text-base leading-8 text-gray-700 sm:p-7 sm:text-lg sm:leading-9">
              {amharic
                ? "“ከትዕዛዝ እስከ አቅርቦት ያለው አገልግሎት በጣም ጥሩ ነበር። በጥራትና በአያያዝ የሚያምኑት ቦታ ነው። አመሰግናለሁ አክበረት ኮሌክሽን!”"
                : "“The service from placing my order through delivery was excellent. Akberet Collection is a place you can trust for quality and care. Thank you, Akberet Collection!”"}
            </blockquote>
            <div className="mt-7 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green-50 text-green-600">
                <FaCheck aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-gray-900">Shewit Haile</p>
                <p className="mt-0.5 text-sm text-gray-500">
                  {amharic ? "ደንበኛ · ዱባይ" : "Customer · Dubai"}
                </p>
              </div>
            </div>
          </div>
        </Motion.article>
      </section>

      <section className="border-t border-pink-100 bg-white px-5 py-14 text-center sm:px-8 sm:py-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#bd315f]">
          Akberet Collection
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-bold leading-snug text-gray-950 sm:text-3xl">
          {amharic
            ? "የሚወዱትን ዲዛይን ያግኙ"
            : "Find a design that feels like you"}
        </h2>
        <Link
          to="/gallery"
          className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#bd315f] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-pink-200/60 transition hover:-translate-y-0.5 hover:bg-[#a92353]"
        >
          {amharic ? "ዲዛይኖቻችንን ይመልከቱ" : "Explore our designs"}
          <FaArrowRight aria-hidden="true" />
        </Link>
      </section>
      <div className="h-20 md:hidden" />
    </main>
  );
};

export default Reviews;
