import { FaPhone, FaTelegramPlane } from "react-icons/fa";

const Contact = () => (
  <main className="flex min-h-[75vh] items-center justify-center bg-gradient-to-br from-[#fff7f9] via-white to-[#fff1e8] px-5 py-20">
    <section className="w-full max-w-2xl rounded-[2rem] border border-white bg-white/90 p-8 text-center shadow-xl sm:p-14">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#c52d62]">
        Akberet Collection
      </p>
      <h1 className="mt-5 text-3xl font-bold leading-relaxed text-gray-900 sm:text-5xl">
        Welcome to Akberet Collection
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-gray-600">
        For custom designs, choose Request custom design on Our Designs or
        Custom Order in the home hero. Telegram is for direct chat support only.
      </p>
      <a
        href="tel:0980397754"
        className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-[#c52d62] px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-[#a92353]"
      >
        <FaPhone aria-hidden="true" /> Call 0980397754
      </a>
      <a
        href="https://t.me/alpha_zu"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center justify-center gap-3 rounded-full bg-[#229ED9] px-7 py-4 font-semibold text-white shadow-lg transition hover:bg-[#168ac2]"
      >
        <FaTelegramPlane aria-hidden="true" /> Chat support on Telegram
      </a>
    </section>
  </main>
);

export default Contact;
