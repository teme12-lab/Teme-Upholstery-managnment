import { FaArrowRight } from "react-icons/fa";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

const socialLinks = [
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@akberet.444",
    icon: <FaTiktok aria-hidden="true" />,
  },
  { name: "Instagram", icon: <FaInstagram aria-hidden="true" /> },
  { name: "WhatsApp", icon: <FaWhatsapp aria-hidden="true" /> },
  { name: "Facebook", icon: <FaFacebookF aria-hidden="true" /> },
];

const Footer = () => (
  <footer className="border-t border-[#f1e4e9] bg-white text-[#1A1A1A]">
    <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between md:py-12">
      <div>
        <Link to="/" className="inline-flex items-baseline gap-2" aria-label="Akberet Collection home">
          <span className="text-2xl font-bold tracking-[0.16em]">AKBERET</span>
          <span className="text-sm font-semibold tracking-[0.24em] text-[#c52d62]">COLLECTION</span>
        </Link>
        <p className="mt-3 max-w-md text-sm leading-6 text-[#6B7280]">
          Thoughtfully designed fashion, made to reflect your style.
        </p>
        <Link to="/gallery" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#c52d62] transition hover:gap-3">
          Explore our designs <FaArrowRight aria-hidden="true" />
        </Link>
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-800">Follow us</p>
        <div className="mt-3 flex items-center gap-3">
          {socialLinks.map(({ name, href, icon }) =>
            href ? (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow Akberet Collection on ${name}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#fff1f5] text-[#c52d62] transition hover:bg-[#c52d62] hover:text-white"
              >
                {icon}
              </a>
            ) : (
              <span
                key={name}
                aria-label={`${name} link coming soon`}
                title={`${name} link coming soon`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-500"
              >
                {icon}
              </span>
            ),
          )}
        </div>
      </div>
    </div>
    <div className="border-t border-[#f1e4e9] px-5 py-4 text-center text-xs text-[#6B7280] sm:px-8">
      Copyright {new Date().getFullYear()} Akberet Collection. All rights reserved.
    </div>
  </footer>
);

export default Footer;
