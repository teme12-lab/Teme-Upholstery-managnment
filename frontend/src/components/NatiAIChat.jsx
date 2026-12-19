import { useEffect, useRef, useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import {
  FaPaperPlane,
  FaTimes,
  FaMagic,
  FaTelegramPlane,
} from "react-icons/fa";

import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function renderMarkdownContent(content) {
  if (!content) return null;

  return content.split("\n\n").map((block, index) => {
    if (block.includes("- ")) {
      return (
        <ul
          key={index}
          className="
        list-disc
        pl-5
        space-y-1
        "
        >
          {block.split("\n").map((line, i) => (
            <li key={i}>{line.replace("- ", "")}</li>
          ))}
        </ul>
      );
    }

    return (
      <p
        key={index}
        className="
      whitespace-pre-wrap
      "
      >
        {block}
      </p>
    );
  });
}

export default function NatiAIChat() {
  const { language } = useLanguage();
  const amharic = language === "AM";
  const starterPrompts = amharic
    ? [
        "አክበረት ማን ናት?",
        "ከጋለሪው ዲዛይን እንዴት ላዝዝ?",
        "የራሴን ዲዛይን እንዴት ላስመዝግብ?",
        "ቀጠሮ እንዴት ላስይዝ?",
      ]
    : [
        "Who is Akberet?",
        "How do I order a gallery design?",
        "How do I request a custom design?",
        "How can I book an appointment?",
      ];
  const welcomeMessage = amharic
    ? `እንኳን ወደ አክበረት ኮሌክሽን በደህና መጡ። አክበረት የፋሽን ዲዛይነር እና የብራንዱ መስራች ስትሆን፣ የሀበሻ፣ የባህላዊ፣ ዘመናዊ እና የግል ዲዛይኖችን ታቀርባለች። በTikTok ከ420K በላይ ተከታዮች አሏት።

እንዴት ማዘዝ ይችላሉ?
- ከጋለሪው ዲዛይን ለማዘዝ ዲዛይኑን ይምረጡ፣ “አሁን ይዘዙ” ይጫኑ እና በጋሪው ያለውን የክፍያና የማድረሻ ሂደት ይከተሉ።
- የራስዎትን ዲዛይን ለማዘዝ “Custom Order” ወይም የግል ዲዛይን መጠየቂያውን ይክፈቱ፤ ስም፣ ስልክ፣ አድራሻ፣ የዲዛይን ዝርዝር እና ምስል ያስገቡ። JPG፣ PNG ወይም WebP እስከ 3 ሜባ ይቀበላል።
- ቀጠሮ ለማስያዝ “Booking” ገጹን ይጠቀሙ፤ አገልግሎት፣ ቀን እና ክፍት ሰዓት ይምረጡ። ገጹ 1,000 ብር ቅድመ ክፍያና የክፍያ ማረጋገጫ ምስል ይጠይቃል።

ዓለም አቀፍ ትዕዛዞች እንቀበላለን፤ ወደ ዱባይ፣ ሳውዲ አረቢያ፣ አሜሪካ እና ሌሎች መዳረሻዎች ማድረስ አለ። የማድረሻ ዋጋና ጊዜ እንደ መዳረሻው ስለሚለያይ ያረጋግጡ።

የቴሌግራም ድጋፍ: @alpha_zu (ትዕዛዝ ለመላክ ሳይሆን ለውይይት ብቻ)።`
    : `Welcome to Akberet Collection. Akberet is the founder and fashion designer behind the brand, creating Habesha, cultural, contemporary, and custom designs. The About page lists 420K+ TikTok followers.

How to order:
- Gallery design: choose a design, select “Order Now,” then follow the cart checkout for delivery, measurements, and payment.
- Custom design: open “Custom Order” or “Request custom design” and submit your name, phone, delivery address, design details, and a reference photo. JPG, PNG, or WebP up to 3 MB is accepted.
- Appointment: use the “Booking” page to choose a service, date, and available time. The page currently requires a 1,000 Birr deposit and payment screenshot.

Worldwide orders are accepted, with delivery to Dubai, Saudi Arabia, the United States, and other destinations. Confirm destination availability, delivery fees, and timing with the team.

Telegram support: @alpha_zu (chat support only, not for submitting orders).`;

  const [open, setOpen] = useState(false);

  const [input, setInput] = useState("");

  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: welcomeMessage,
    },
  ]);

  const [sessionId] = useState(() => {
    return crypto?.randomUUID?.() || Date.now().toString();
  });

  const bottomRef = useRef(null);

  useEffect(() => {
    setMessages((currentMessages) =>
      currentMessages.length === 1
        ? [{ ...currentMessages[0], content: welcomeMessage }]
        : currentMessages,
    );
  }, [welcomeMessage]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, open]);

  async function sendMessage(text = input.trim()) {
    if (!text || loading) return;

    setMessages((prev) => [
      ...prev,

      {
        role: "user",
        content: text,
      },
    ]);

    setInput("");

    setLoading(true);

    try {
      const res = await axios.post(
        `${API_URL}/api/ai-chat`,

        {
          message: text,

          sessionId,
        },
      );

      setMessages((prev) => [
        ...prev,

        {
          role: "assistant",

          content: res.data.reply ||
            (amharic
              ? "ከአክበረት ኮሌክሽን ጋር በተያያዘ እንዴት ልርዳዎ?"
              : "How can I help you with Akberet Collection?"),
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,

        {
          role: "assistant",

          content: amharic
            ? "ይቅርታ፣ የውይይት አገልግሎቱ ለጊዜው አይገኝም። በቴሌግራም ለቀጥታ ድጋፍ ያግኙን።"
            : "Sorry, chat is temporarily unavailable. Contact us on Telegram for direct support.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* FLOATING AI BUTTON */}

      <button
        type="button"
        onClick={() => setOpen((currentOpen) => !currentOpen)}
        aria-label={open ? "Close chat" : "Chat"}
        aria-expanded={open}
        className={`fixed bottom-[95px] right-4 z-[9999] flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF2D6F] to-[#F59E0B] text-white shadow-2xl transition hover:scale-105 sm:bottom-6 sm:right-5 ${
          open ? "h-12 w-12 p-0" : "gap-3 px-4 py-3 sm:px-5"
        }`}
      >
        {open ? (
          <FaTimes aria-hidden="true" className="text-xl" />
        ) : (
          <>
            <img
              src="/logo.png"
              alt=""
              className="h-9 w-9 rounded-full bg-[#f7f0e2] object-contain p-0.5"
            />
            <span className="text-sm font-bold sm:text-base">Chat</span>
          </>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <Motion.div
            initial={{
              opacity: 0,

              y: 40,
            }}
            animate={{
              opacity: 1,

              y: 0,
            }}
            exit={{
              opacity: 0,

              y: 40,
            }}
            className="

fixed


bottom-[160px]


sm:bottom-24


right-3


sm:right-5


z-[9998]


w-[94vw]


max-w-[430px]


rounded-3xl


overflow-hidden


bg-white


shadow-2xl


border


border-pink-200

"
          >
            {/* HEADER */}

            <div
              className="

flex

items-center

justify-between

bg-gradient-to-r

from-[#FF2D6F]

to-[#F59E0B]

px-4

py-3

text-white

"
            >
              <div
                className="

flex

items-center

gap-3

"
              >
                <img
                  src="/logo.png"
                  alt="Akberet"
                  className="

h-10

w-10

rounded-full

object-contain

bg-[#f7f0e2]

p-0.5

"
                />

                <div>
                  <p className="font-bold">Akberet Collection</p>

                  <p className="text-xs">
                    {amharic ? "የዲዛይን ድጋፍ" : "Design support"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={amharic ? "ውይይቱን ዝጋ" : "Close chat"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-lg text-white transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>

            {/* CHAT BODY */}

            <div
              className="

h-[420px]

flex

flex-col

"
            >
              <div
                className="

flex-1

overflow-y-auto

p-4

"
              >
                <a
                  href="https://t.me/alpha_zu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mb-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#229ED9] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#168ac2]"
                >
                  <FaTelegramPlane aria-hidden="true" />
                  {amharic
                    ? "ቀጥታ ድጋፍ በቴሌግራም"
                    : "Chat with us on Telegram"}
                </a>
                <div className="mb-4 grid grid-cols-3 gap-2">
                  {[
                    {
                      to: "/gallery",
                      label: amharic ? "ዲዛይኖች" : "Gallery",
                    },
                    {
                      to: "/custom-order",
                      label: amharic ? "ልዩ ትዕዛዝ" : "Custom design",
                    },
                    {
                      to: "/booking",
                      label: amharic ? "ቀጠሮ" : "Book",
                    },
                  ].map(({ to, label }) => (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => setOpen(false)}
                      className="flex min-h-10 items-center justify-center rounded-xl border border-pink-100 bg-[#fff9fb] px-2 text-center text-xs font-semibold text-gray-700 transition hover:border-pink-300 hover:text-[#a92353]"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`

mb-3

rounded-2xl

px-4

py-3

text-sm

max-w-[90%]


${
  msg.role === "assistant"
    ? "bg-pink-50 text-gray-800"
    : "ml-auto bg-gradient-to-r from-[#FF2D6F] to-[#F59E0B] text-white"
}


`}
                  >
                    {msg.role === "assistant"
                      ? renderMarkdownContent(msg.content)
                      : msg.content}
                  </div>
                ))}

                {loading && (
                  <div
                    className="

rounded-xl

bg-gray-100

p-3

text-sm

text-gray-500

"
                  >
                    {amharic ? "መልስ በማዘጋጀት ላይ..." : "Preparing a response..."}
                  </div>
                )}

                {messages.length === 1 && (
                  <div
                    className="

mt-4

space-y-2

"
                  >
                    {starterPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        onClick={() => sendMessage(prompt)}
                        className="

flex

items-center

gap-2

w-full

rounded-full

border

border-pink-200

px-4

py-2

text-left

text-xs

hover:bg-pink-50

"
                      >
                        <FaMagic className="text-[#FF2D6F]" />

                        {prompt}
                      </button>
                    ))}
                  </div>
                )}

                <div ref={bottomRef} />
              </div>

              {/* INPUT */}

              <div
                className="

border-t

p-3

bg-white

"
              >
                <div
                  className="

flex

items-center

gap-2

rounded-full

border

border-pink-200

px-3

"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") sendMessage();
                    }}
                    placeholder={
                      amharic
                        ? "ስለ ዲዛይኖች ይጠይቁን..."
                        : "Ask us about designs..."
                    }
                    className="

flex-1

py-3

outline-none

text-sm

"
                  />

                  <button
                    onClick={() => sendMessage()}
                    disabled={loading}
                    className="

rounded-full

bg-gradient-to-r

from-[#FF2D6F]

to-[#F59E0B]

p-3

text-white

disabled:opacity-50

"
                    aria-label={amharic ? "መልዕክት ላክ" : "Send message"}
                  >
                    <FaPaperPlane />
                  </button>
                </div>
              </div>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
