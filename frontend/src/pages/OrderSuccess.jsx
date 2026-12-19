import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { motion as Motion } from "framer-motion";

import {
  FaCheckCircle,
  FaGem,
  FaHome,
  FaShoppingBag,
  FaClock,
  FaPhoneAlt,
  FaArrowRight,
  FaCreditCard,
  FaRulerCombined,
} from "react-icons/fa";

import { useLanguage } from "../context/LanguageContext.jsx";

import enTranslations from "../translations/en.json";

import amTranslations from "../translations/am.json";

const OrderSuccess = () => {
  const navigate = useNavigate();

  const { language } = useLanguage();

  const translations = {
    EN: enTranslations,
    AM: amTranslations,
  };

  const translate = (text) => translations[language]?.[text] || text;

  const [order] = useState(() => {
    const saved = localStorage.getItem("fiyorina-order");

    if (!saved) return null;

    const parsed = JSON.parse(saved);
    localStorage.removeItem("fiyorina-cart");
    return parsed;
  });

  if (!order) {
    return (
      <div
        className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-pink-50
        "
      >
        <div
          className="
          text-center
          "
        >
          <div
            className="
            w-16
            h-16
            mx-auto
            rounded-full
            border-4
            border-pink-200
            border-t-[#d81b60]
            animate-spin
            "
          />

          <p
            className="
            mt-5
            font-bold
            text-gray-700
            "
          >
            {translate("Loading your order...")}
          </p>
        </div>
      </div>
    );
  }

  const data = order.order;

  const orderId = data?._id
    ? "FY-" + data._id.slice(-6).toUpperCase()
    : "FY-PENDING";

  const paymentConfirmed = data?.paymentStatus === "confirmed";
  const hasOrderTotal = Number(data?.total) > 0;

  return (
    <div
      className="
      min-h-screen
      bg-gradient-to-br
      from-[#fff5fa]
      via-white
      to-[#ffe4ef]
      flex
      items-center
      justify-center
      px-4
      py-5
      sm:py-8
      "
    >
      <Motion.div
        initial={{
          opacity: 0,
          y: 16,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="
        w-full
        max-w-md
        bg-white
        rounded-[1.75rem]
        shadow-[0_24px_70px_-35px_rgba(70,30,45,0.45)]
        border
        border-pink-100
        overflow-hidden
        "
      >
        {/* TOP SUCCESS */}
        <div
          className="
          bg-gradient-to-r
          from-[#d81b60]
          to-pink-400
          px-5
          py-5
          sm:px-7
          sm:py-6
          text-center
          text-white
          "
        >
          <div
            className="
            w-14
            h-14
            mx-auto
            bg-white
            rounded-full
            flex
            items-center
            justify-center
            shadow-lg
            "
          >
            <FaCheckCircle
              className="
              text-green-500
              text-3xl
              "
            />
          </div>

          <h1
            className="
            mt-3
            text-2xl
            sm:text-3xl
            font-black
            "
          >
            {translate("Order Received 🎉")}
          </h1>

          <p
            className="
            text-white/90
            mt-1.5
            text-sm
            "
          >
            {translate("Thank you for choosing Akberet Collection")}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          {/* CUSTOMER */}
          <div
            className="
            text-center
            "
          >
            <p
              className="
              text-[10px]
              uppercase
              tracking-widest
              text-gray-400
              font-bold
              "
            >
              {translate("Customer")}
            </p>

            <h2
              className="
              mt-1
              text-xl
              sm:text-2xl
              font-black
              text-[#d81b60]
              "
            >
              {data?.customer?.name || translate("Customer")}
            </h2>

            <p
              className="
              mt-1
              text-xs
              text-gray-500
              "
            >
              {translate("Order ID")} : {orderId}
            </p>

            <p
              className="
              text-xs
              text-gray-500
              "
            >
              📞 {data?.customer?.phone}
            </p>
          </div>
          {/* PAYMENT STATUS */}
          <div
            className={`

            mt-4
            rounded-2xl
            p-3
            flex
            items-center
            gap-3


            ${
              paymentConfirmed
                ? "bg-green-50 border border-green-200"
                : "bg-orange-50 border border-orange-200"
            }

            `}
          >
            <div
              className="
              w-10
              h-10
              rounded-full
              bg-white
              flex
              items-center
              justify-center
              "
            >
              {paymentConfirmed ? (
                <FaCheckCircle
                  className="
                    text-green-600
                    text-lg
                    "
                />
              ) : (
                <FaClock
                  className="
                    text-orange-500
                    text-lg
                    "
                />
              )}
            </div>

            <div>
              <h3
                className="
                font-black
                text-sm
                text-gray-900
                "
              >
                {paymentConfirmed
                  ? translate("Payment Confirmed")
                  : translate("Payment Pending")}
              </h3>

              <p
                className="
                text-xs
                text-gray-600
                "
              >
                {paymentConfirmed
                  ? translate("Payment received successfully")
                  : translate("We are checking your payment")}
              </p>
            </div>
          </div>
          {/* SUMMARY */}
          <div
            className={`
            mt-4
            grid
            gap-3
            ${hasOrderTotal ? "grid-cols-2" : "grid-cols-1"}
            `}
          >
            <div
              className="
              bg-gray-900
              text-white
              rounded-2xl
              p-4
              "
            >
              <FaShoppingBag
                className="
                text-pink-300
                text-xl
                "
              />

              <p
                className="
                text-xs
                text-gray-400
                mt-2
                "
              >
                {translate("ITEMS")}
              </p>

              <p
                className="
                text-xl
                font-black
                "
              >
                {data?.items?.length || 0}
              </p>
            </div>

            {hasOrderTotal && (
              <div
                className="
                bg-[#d81b60]
                text-white
                rounded-2xl
                p-4
                "
              >
                <FaGem
                  className="
                  text-pink-200
                  text-lg
                  "
                />

                <p
                  className="
                  text-xs
                  text-white/70
                  mt-2
                  "
                >
                  {translate("TOTAL")}
                </p>

                <p
                  className="
                  text-lg
                  font-black
                  "
                >
                  {Number(data.total).toLocaleString()} ETB
                </p>
              </div>
            )}
          </div>
          {/* DETAILS */}
          <div
            className="
            mt-4
            grid
            gap-2
            sm:grid-cols-2
            "
          >
            <div
              className="
              flex
              items-center
              gap-3
              bg-pink-50
              rounded-xl
              p-3
              "
            >
              <FaCreditCard
                className="
                text-[#d81b60]
                "
              />

              <span
                className="
                font-bold
                text-gray-800
                "
              >
                {data?.payment?.method || "Telebirr"}
              </span>
            </div>

            <div
              className="
              flex
              items-center
              gap-3
              bg-pink-50
              rounded-xl
              p-3
              "
            >
              <FaRulerCombined
                className="
                text-[#d81b60]
                "
              />

              <span
                className="
                text-sm
                font-semibold
                text-gray-800
                "
              >
                {translate("Custom measurements submitted")}
              </span>
            </div>
          </div>{" "}
          {/* CONTACT */}
          <div
            className="
            mt-5
            rounded-2xl
            bg-gray-900
            text-white
            p-4
            flex
            gap-3
            items-center
            "
          >
            <div
              className="
              w-10
              h-10
              rounded-full
              bg-[#d81b60]
              flex
              items-center
              justify-center
              "
            >
              <FaPhoneAlt />
            </div>

            <div>
              <h3
                className="
                font-black
                "
              >
                {translate("We will contact you")}
              </h3>

              <p
                className="
                text-sm
                text-gray-300
                "
              >
                {translate("Delivery and measurements confirmation")}
              </p>
            </div>
          </div>
          {/* BUTTON */}
          <button
            onClick={() => navigate("/")}
            className="
            mt-4
            w-full
            min-h-12
            py-3
            rounded-xl
            bg-[#d81b60]
            hover:bg-[#c2185b]
            text-white
            font-black
            flex
            justify-center
            items-center
            gap-3
            transition
            "
          >
            <FaHome />

            {translate("Back To Home")}

            <FaArrowRight />
          </button>
        </div>
      </Motion.div>
    </div>
  );
};

export default OrderSuccess;
