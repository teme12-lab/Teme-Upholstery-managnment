import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaGem,
  FaHeart,
  FaPalette,
  FaStar,
  FaTiktok,
} from "react-icons/fa6";
import { useLanguage } from "../context/LanguageContext.jsx";
import akberetPhoto from "../assets/akberet photo.png";

const About = () => {
  const { language } = useLanguage();
  const [showFullStory, setShowFullStory] = useState(false);

  const amharic = language === "AM";

  const story = amharic
    ? "አክበረት ኮሌክሽን ከልጅነት የተቀጣጠለ የፋሽን ፍቅርን ወደ እውነተኛ የፈጠራ ጉዞ የቀየረ የፋሽን ብራንድ ነው። በዘመናዊ አስተሳሰብ፣ በልዩ ዲዛይን እና በጥራት የተመረጡ የፋሽን ስራዎችን በማቅረብ የእያንዳንዱን ሰው ልዩ ውበትና ማንነት ለማጉላት ይጥራል።"
    : "Akberet Collection was born from Akberet's lifelong passion for fashion, creativity, and artistic expression. Since childhood, she dreamed of creating unique and beautiful designs. Today, she has transformed that dream into her profession.";

  const extendedStory = amharic
    ? "አክበረት በፈጠራ የተሞላች የፋሽን ዲዛይነር እና በማህበራዊ ሚዲያ ላይ ተወዳጅነቷን እያሳደገች ያለች ኢንፍሉዌንሰር ናት። በTikTok ከ420,000 በላይ ተከታዮች ያሏት ሲሆን፣ የፋሽን ፍቅሯን፣ የፈጠራ ችሎታዋን እና ልዩ የውበት እይታዋን ለብዙ ሰዎች ታጋራለች።"
    : "Akberet is a creative fashion designer and a growing social media influencer with a community of over 420K followers on TikTok. Through her creativity, personality, and passion for fashion, she inspires and connects with a growing audience.";

  const cards = amharic
    ? [
        {
          icon: FaGem,
          label: "የእኛ ተልዕኮ",
          text: "የእያንዳንዱን ሰው ማንነትና ልዩ ስታይል የሚያንፀባርቁ፣ ውበትን፣ ጥራትን እና በራስ መተማመንን የሚያጎለብቱ የፋሽን ዲዛይኖችን መፍጠር።",
        },
        {
          icon: FaPalette,
          label: "የእኛ ራዕይ",
          text: "በፈጠራ፣ በኦሪጅናሊቲ እና በልዩ የዲዛይን ጥራት የሚታወቅ፣ በፋሽን ዓለም ተወዳጅና ዕውቅና ያለው ብራንድ መሆን።",
        },
        {
          icon: FaHeart,
          label: "ማንነትና ውበት",
          text: "እያንዳንዱ ሰው ልዩ ውበቱን በኩራት እንዲያንፀባርቅ የሚያስችል ዘመናዊና ትርጉም ያለው ፋሽን የመስራት ቁርጠኝነት።",
        },
      ]
    : [
        {
          icon: FaGem,
          label: "Our Mission",
          text: "To create unique and elegant fashion designs that inspire confidence, celebrate individuality, and make every customer feel special.",
        },
        {
          icon: FaPalette,
          label: "Our Vision",
          text: "To grow Akberet Collection into a recognized fashion brand that inspires people through creativity, originality, and exceptional design.",
        },
        {
          icon: FaHeart,
          label: "Identity & Elegance",
          text: "Every creation is designed to help you celebrate who you are with confidence, beauty, and a distinctive personal style.",
        },
      ];

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#181818]">
      <section className="relative isolate px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-36">
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#fff7f9] via-white to-[#f8eadc]" />
        <div className="absolute -right-24 top-20 -z-10 h-72 w-72 rounded-full bg-[#efb0c4]/25 blur-3xl" />
        <div className="absolute -left-24 bottom-0 -z-10 h-72 w-72 rounded-full bg-[#ecc9a4]/20 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-pink-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c52d62] shadow-sm">
              <FaStar aria-hidden="true" />
              {amharic ? "ስለ አክበረት ኮሌክሽን" : "About Akberet Collection"}
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-gray-950 sm:text-6xl lg:text-7xl">
              {amharic ? "አክበረት ኮሌክሽን" : "Akberet Collection"}
            </h1>
            <p className="mt-5 text-xl font-medium leading-snug text-[#c52d62] sm:text-2xl">
              {amharic
                ? "ፋሽን የፈጠራ ጥበብ፣ ውበት የማንነት መግለጫ!"
                : "Where Creativity Meets Elegance."}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
              {story}
            </p>

            {showFullStory && (
              <Motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg"
              >
                {extendedStory}
              </Motion.p>
            )}

            <button
              type="button"
              onClick={() => setShowFullStory((visible) => !visible)}
              className="mt-6 inline-flex items-center gap-2 border-b border-[#c52d62] pb-1 text-sm font-bold text-[#c52d62]"
            >
              {showFullStory
                ? amharic
                  ? "በትንሹ ይዝጉ"
                  : "Show less"
                : amharic
                  ? "ተጨማሪ ያንብቡ"
                  : "Read more"}
              <FaArrowRight
                aria-hidden="true"
                className={showFullStory ? "rotate-[-90deg]" : ""}
              />
            </button>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="absolute -inset-3 -rotate-2 rounded-[2rem] border border-pink-100 bg-white/70" />
            <div className="relative overflow-hidden rounded-[1.75rem] bg-[#24151d] shadow-[0_28px_70px_-30px_rgba(75,28,48,0.48)]">
              <img
                src={akberetPhoto}
                alt={amharic ? "አክበረት - ፋሽን ዲዛይነር" : "Akberet - Fashion Designer"}
                className="h-[430px] w-full object-cover object-center sm:h-[560px]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-6 pt-24 text-white sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-pink-200">
                  Akberet
                </p>
                <p className="mt-2 text-xl font-bold sm:text-2xl">
                  {amharic ? "ዲዛይነርና ፈጠራ ባለሙያ" : "Designer & Creative Founder"}
                </p>
              </div>
            </div>
          </Motion.div>
        </div>
      </section>

      <section className="border-y border-pink-100 bg-[#fff9fb] px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl text-[#c52d62] shadow-sm">
            <FaTiktok aria-hidden="true" />
          </span>
          <div>
            <p className="text-3xl font-bold tracking-tight text-gray-950">420K+</p>
            <p className="mt-1 text-sm font-semibold text-gray-600">
              {amharic ? "የTikTok ተከታዮች" : "TikTok followers"}
            </p>
          </div>
          <p className="max-w-xl text-sm leading-6 text-gray-600 sm:text-left">
            {amharic
              ? "ፋሽን፣ ፈጠራ እና የግል ውበት እውቅና በተከታታይ ከመቶሺህ ተከታዮች ጋር የሚጋራው የዲዛይን አለም።"
              : "A growing creative community inspired by fashion, confidence, and individual beauty."}
          </p>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <header className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c52d62]">
              {amharic ? "አክበረት ኮሌክሽን" : "The Akberet vision"}
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              {amharic ? "ውበት እና ማንነት የሚያገናኙበት ቦታ" : "Where beauty and identity meet"}
            </h2>
          </header>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {cards.map((card) => (
              <Motion.article
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-[1.5rem] border border-pink-100 bg-white p-7 shadow-[0_18px_50px_-38px_rgba(80,30,50,0.5)] sm:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff0f4] text-xl text-[#c52d62]">
                  <card.icon aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{card.label}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">{card.text}</p>
              </Motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-pink-100 bg-gradient-to-br from-[#fff8fa] via-white to-[#fff3e8] px-7 py-10 shadow-[0_20px_60px_-44px_rgba(80,30,50,0.5)] sm:px-10 sm:py-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#c52d62]">
            {amharic ? "ዓለም አቀፍ ማድረስ" : "Worldwide Delivery"}
          </p>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-gray-950 sm:text-4xl">
            {amharic
              ? "ከየትም ይዘዙ፣ ያሉበት ድረስ እናደርሳለን"
              : "Your Style, Delivered Worldwide"}
          </h2>
          <p className="mt-5 max-w-4xl text-base leading-8 text-gray-600 sm:text-lg">
            {amharic
              ? "የትም ቢሆኑ አክበረት ኮሌክሽን የሚወዷቸውን የፋሽን ምርቶች ወደ እርስዎ ያቀርባል። ከየትኛውም የዓለም ክፍል ትዕዛዝ እንቀበላለን፤ ወደ ዱባይ፣ ሳውዲ አረቢያ፣ አሜሪካ እና ሌሎችም ሀገራት የማድረስ አገልግሎት አለን። ርቀት ለቅጥና ለውበት እንቅፋት አይሆንም!"
              : "Wherever you are, Akberet Collection brings the fashion you love closer to you. We accept orders from anywhere in the world and deliver to Dubai, Saudi Arabia, the United States, and many other destinations. Distance is never a barrier to style and beauty."}
          </p>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-[#24151d] text-white lg:grid-cols-[1fr_0.75fr]">
          <blockquote className="p-8 sm:p-12 lg:p-16">
            <FaGem className="text-3xl text-pink-300" aria-hidden="true" />
            <p className="mt-6 text-xl font-medium leading-9 text-white/95 sm:text-2xl">
              {amharic
                ? '“ፋሽን ከልጅነቴ ጀምሮ የልቤ ፍላጎት ነው። ዛሬ በአክበረት ኮሌክሽን አማካኝነት ይህንን ፍቅር ወደ ፈጠራ በመቀየር የራሴን ልዩ አሻራ ማሳረፍ፣ ሌሎችን ማነሳሳት እና ሁሉም ሰው የራሱን ውበትና ማንነት በኩራት እንዲያንፀባርቅ ማገዝ ነው ዓላማዬ።”'
                : '"Fashion has always been my passion. What started as a childhood dream has become my creative journey. Through Akberet Collection and my social media platform, I want to share my creativity, inspire others, and celebrate the beauty of individuality."'}
            </p>
            <footer className="mt-7 text-sm font-bold uppercase tracking-[0.16em] text-pink-200">
              — Akberet
            </footer>
          </blockquote>
          <div className="flex flex-col justify-center border-t border-white/10 p-8 sm:p-12 lg:border-l lg:border-t-0">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-pink-200">
              {amharic ? "የእኛ ዘይቤ" : "Our signature"}
            </p>
            <p className="mt-4 text-3xl font-bold leading-tight">
              {amharic
                ? "ፋሽን ጥበብ ነው። ውበት ማንነት ነው።"
                : "Fashion Is Art. Elegance Is Identity."}
            </p>
            <p className="mt-5 text-white/70">
              {amharic
                ? "ልዩነትዎን ይልበሱ። ውበትዎን ያንፀባርቁ።"
                : "Wear your identity. Celebrate your elegance."}
            </p>
            <Link
              to="/gallery"
              className="mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#c52d62] transition hover:gap-4"
            >
              {amharic ? "ዲዛይኖችን ይመልከቱ" : "Explore the designs"}
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
