import { Link } from "react-router-dom";
import { motion as Motion } from "framer-motion";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { FaArrowRight } from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext.jsx";

import en from "../translations/en.json";
import am from "../translations/am.json";

import hero from "../assets/hero1.png";

const Hero = () => {
  const { language } = useLanguage();

  const translations = {
    EN: en,
    AM: am,
  };

  const translate = (text) => translations[language]?.[text] || text;

  const heroLines =
    language === "AM"
      ? [
          "ውበትዎ ልዩ ነው፤ ስታይልዎም እንዲሁ!",
          "ፋሽንን ከፈጠራ ጋር፣ ውበትን ከማንነት ጋር።",
          "የራስዎን ውበት በራስዎ መንገድ ይግለጹ።",
        ]
      : [
          "Your beauty is unique. Your style is too.",
          "Where creativity shapes fashion and identity defines beauty.",
          "Express your beauty in a way that is entirely your own.",
        ];

  const [text] = useTypewriter({
    words: heroLines,
    loop: true,
    typeSpeed: 58,
    deleteSpeed: 32,
    delaySpeed: 1800,
  });

  return (
    <section
      className="
relative
h-[620px]
sm:h-[720px]
w-full
overflow-hidden
"
    >
      {/* SEO */}

      <h1 className="sr-only">
        {translate("Akberet Collection Luxury Ethiopian Fashion")}
      </h1>

      {/* IMAGE */}

      <div
        className="
absolute
inset-0
bg-cover
bg-[center_32%]
sm:bg-center
"
        style={{
          backgroundImage: `url(${hero})`,
        }}
      />

      {/* PREMIUM IMAGE GRADIENT */}

      <div
        className="
absolute
inset-0
bg-gradient-to-r
from-black/75
via-black/35
to-black/5
"
      />

      <div
        className="
absolute
inset-0
bg-gradient-to-t
from-black/70
via-transparent
to-black/15
"
      />

      {/* CONTENT */}

      <div
        className="
relative
z-10
 h-full
max-w-7xl
mx-auto
px-5
sm:px-8
flex
items-end
sm:items-center
"
      >
        <Motion.div
          initial={{
            opacity: 0,

            x: -40,
          }}
          animate={{
            opacity: 1,

            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="
max-w-xl
text-white
pb-28
sm:mt-10
sm:pb-0
"
        >
          {/* BADGE */}

          <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/80">
            Akberet Collection
          </p>
          <p className="mt-3 max-w-md text-sm font-semibold leading-6 text-white/95 sm:text-base">
            {language === "AM"
              ? "ከየትም ይዘዙ፣ ያሉበት ድረስ እናደርሳለን"
              : "Your Style, Delivered Worldwide"}
          </p>

          {/* TITLE */}

          <h2
            className="
mt-5
text-4xl
sm:text-5xl
md:text-6xl
font-black
leading-tight
"
          >
            <span
              className="
block
text-white
"
            >
              <span className="block min-h-[2.6em] text-[#FF769F] sm:min-h-[2em]">
                {text}
                <Cursor cursorStyle="|" />
              </span>
            </span>
          </h2>

          {/* DESCRIPTION */}

          <p
            className="
mt-5
text-sm
sm:text-base
text-white/85
max-w-md
leading-relaxed
"
          >
            {language === "AM"
              ? "ለእርስዎ የተዘጋጁ የፋሽን ዲዛይኖች፣ ልዩ የባህል አልባሳት እና ዘመናዊ ፈጠራዎች።"
              : "Distinctive fashion, cultural elegance, and bespoke creations designed around you."}
          </p>

          {/* BUTTONS */}

          <div
            className="
mt-7
flex
flex-wrap
gap-3
"
          >
            <Link
              to="/gallery"
              className="
flex
items-center
gap-2
px-7
py-3
rounded-full
bg-[#FF2D6F]
text-white
font-bold
text-sm
shadow-xl
hover:scale-105
transition
"
            >
              {translate("Explore")}

              <FaArrowRight />
            </Link>
            <Link
              to="/custom-order"
              className="
flex
items-center
gap-2
px-7
py-3
rounded-full
border
border-white/70
bg-white/10
backdrop-blur-sm
text-white
font-bold
text-sm
shadow-xl
hover:bg-white
hover:text-[#c52d62]
transition
"
            >
              {translate("Custom Order")}
              <FaArrowRight />
            </Link>
          </div>

        </Motion.div>
      </div>

      {/* SCROLL */}

      <Motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 1.5,

          repeat: Infinity,
        }}
        className="
absolute
bottom-6
left-1/2
-translate-x-1/2
text-white
text-xs
tracking-widest
hidden
sm:block
"
      >
        {translate("SCROLL ↓")}
      </Motion.div>
    </section>
  );
};

export default Hero;
