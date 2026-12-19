import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaArrowRight,
  FaExpand,
  FaPalette,
  FaTimes,
} from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext.jsx";
import ak1 from "../assets/ak1.jpg";
import ak3 from "../assets/ak3.jpg";
import wo from "../assets/wo.jpg";
import wo2 from "../assets/wo2.jpg";

const Gallery = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const amharic = language === "AM";
  const [previewIndex, setPreviewIndex] = useState(null);
  const designTitle = amharic ? "የሀበሻ ልብስ" : "Habesha Clothing";

  const designs = [
    {
      id: "akberet-heritage-white",
      title: designTitle,
      image: ak1,
    },
    {
      id: "akberet-pearl-collection",
      title: designTitle,
      image: ak3,
    },
    {
      id: "akberet-red-trim",
      title: designTitle,
      image: wo,
    },
    {
      id: "akberet-golden-evening",
      title: designTitle,
      image: wo2,
    },
  ];

  useEffect(() => {
    document.body.style.overflow = previewIndex !== null ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [previewIndex]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (previewIndex === null) return;
      if (event.key === "Escape") setPreviewIndex(null);
      if (event.key === "ArrowRight") {
        setPreviewIndex((current) => (current + 1) % designs.length);
      }
      if (event.key === "ArrowLeft") {
        setPreviewIndex((current) =>
          current === 0 ? designs.length - 1 : current - 1,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewIndex, designs.length]);

  const orderDesign = (design) => {
    const existingCart =
      JSON.parse(localStorage.getItem("fiyorina-cart")) || [];
    const product = {
      id: design.id,
      title: design.title,
      image: design.image,
      price: "Custom Price",
      quantity: 1,
    };

    if (!existingCart.some((item) => item.id === product.id)) {
      localStorage.setItem(
        "fiyorina-cart",
        JSON.stringify([...existingCart, product]),
      );
    }

    setPreviewIndex(null);
    navigate("/cart");
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fff9fb] via-[#fbf9fa] to-white px-4 pb-20 pt-28 sm:px-8 sm:pt-32">
      <section className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-pink-100 bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c52d62] shadow-sm">
            <FaPalette aria-hidden="true" />
            Akberet Collection
          </p>
          <h1 className="mt-5 text-3xl font-bold tracking-tight text-gray-950 sm:text-5xl md:text-6xl">
            {amharic ? "የእኛ ዲዛይኖች" : "Our Designs"}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
            {amharic
              ? "የተለያዩ የፋሽን ዲዛይኖቻችንን ይመልከቱ፤ የሚወዱትን ዲዛይን ከስብስባችን ይምረጡ።"
              : "Discover thoughtfully crafted fashion designs and choose a look that feels uniquely yours."}
          </p>
        </header>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-7">
          {designs.map((design, index) => (
            <Motion.article
              key={design.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="group overflow-hidden rounded-[1.5rem] bg-white shadow-[0_20px_65px_-42px_rgba(70,30,45,0.65)] ring-1 ring-pink-100/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_-42px_rgba(169,35,83,0.35)] sm:rounded-[1.75rem]"
            >
              <button
                type="button"
                onClick={() => setPreviewIndex(index)}
                className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-[#f7f0f2] p-3 text-left sm:p-5"
                aria-label={
                  amharic
                    ? `${design.title} ምስሉን ይመልከቱ`
                    : `Preview ${design.title}`
                }
              >
                <img
                  src={design.image}
                  alt={design.title}
                  loading="lazy"
                  className="h-full w-full object-contain transition duration-500 group-hover:scale-[1.025]"
                />
                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/95 text-[#c52d62] shadow-lg backdrop-blur transition group-hover:scale-105">
                  <FaExpand aria-hidden="true" />
                </span>
              </button>

              <div className="p-4 sm:p-5">
                <div className="mb-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#c52d62]">
                    Akberet Collection
                  </p>
                  <h2 className="mt-1.5 text-base font-semibold text-gray-900 sm:text-lg">
                    {design.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => orderDesign(design)}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#c52d62] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-pink-200/50 transition hover:-translate-y-0.5 hover:bg-[#a92353] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-200"
                >
                  {amharic ? "አሁን ይዘዙ" : "Order Now"}
                  <FaArrowRight aria-hidden="true" />
                </button>
              </div>
            </Motion.article>
          ))}
        </div>

        <section className="relative mx-auto mt-12 flex max-w-5xl flex-col items-center justify-between gap-6 overflow-hidden rounded-[1.75rem] border border-pink-100 bg-gradient-to-br from-white via-[#fff8fa] to-[#ffeaf0] p-6 text-center shadow-[0_20px_70px_-45px_rgba(169,35,83,0.5)] sm:mt-16 sm:rounded-[2rem] sm:p-9 md:flex-row md:text-left">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-20 h-56 w-56 rounded-full bg-pink-200/30 blur-3xl"
          />
          <div className="relative flex max-w-2xl items-start gap-4">
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-xl text-[#c52d62] shadow-sm sm:flex">
              <FaPalette aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#c52d62]">
                {amharic ? "የእርስዎ ሀሳብ፣ የእኛ ፈጠራ" : "Made just for you"}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                {amharic ? "በአዕምሮዎ ያለ ዲዛይን አለ?" : "Dreaming of a custom design?"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-600 sm:text-base">
                {amharic
                  ? "የሚፈልጉትን ዲዛይን የሚገልጽ ምስልና ዝርዝሮችን በመላክ ለእርስዎ የተዘጋጀ ዲዛይን ይጠይቁ።"
                  : "Share a reference photo and your ideas. Our designer will help bring your personal style to life."}
              </p>
            </div>
          </div>
          <Link
            to="/custom-order"
            className="relative inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#c52d62] px-6 py-3 font-semibold text-white shadow-lg shadow-pink-200/70 transition hover:-translate-y-0.5 hover:bg-[#a92353] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-200 sm:w-auto"
          >
            {amharic ? "የራስዎትን ዲዛይን ይጠይቁ" : "Start a custom request"}
            <FaArrowRight aria-hidden="true" />
          </Link>
        </section>
      </section>

      <AnimatePresence>
        {previewIndex !== null && (
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={amharic ? "የዲዛይን ምስል ቅድመ እይታ" : "Design image preview"}
            onClick={() => setPreviewIndex(null)}
          >
            <button
              type="button"
              onClick={() => setPreviewIndex(null)}
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg"
              aria-label={amharic ? "ዝጋ" : "Close preview"}
            >
              <FaTimes aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setPreviewIndex((current) =>
                  current === 0 ? designs.length - 1 : current - 1,
                );
              }}
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-gray-900 shadow-lg sm:left-8"
              aria-label={amharic ? "ቀዳሚ ምስል" : "Previous image"}
            >
              <FaArrowLeft aria-hidden="true" />
            </button>

            <Motion.img
              key={designs[previewIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              src={designs[previewIndex].image}
              alt={designs[previewIndex].title}
              className="max-h-[78vh] max-w-[86vw] rounded-2xl object-contain shadow-2xl sm:max-w-[70vw]"
              onClick={(event) => event.stopPropagation()}
            />

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setPreviewIndex((current) => (current + 1) % designs.length);
              }}
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-gray-900 shadow-lg sm:right-8"
              aria-label={amharic ? "ቀጣይ ምስል" : "Next image"}
            >
              <FaArrowRight aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                orderDesign(designs[previewIndex]);
              }}
              className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#c52d62] px-7 py-3 text-sm font-bold text-white shadow-xl sm:bottom-8"
            >
              {amharic ? "አሁን ይዘዙ" : "Order Now"}
              <FaArrowRight aria-hidden="true" />
            </button>
          </Motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Gallery;
