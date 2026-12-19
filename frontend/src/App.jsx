import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import NatiAIChat from "./components/NatiAIChat";

/* ================= PAGES ================= */

import Home from "./pages/Home";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Reviews from "./pages/Reviews";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import CustomOrder from "./pages/CustomOrder";

import CartPage from "./pages/CartPage";
import OrderSuccess from "./pages/OrderSuccess";

/* ================= SCROLL TO TOP ================= */

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

/* ================= APP ================= */

function App() {
  return (
    <Router>
      <div
        className="
bg-white
text-[#1A1A1A]
overflow-x-hidden
"
      >
        <ScrollToTop />

        <Navbar />

        <main
          className="
min-h-screen
"
        >
          <Routes>
            {/* MAIN PAGES */}

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/services" element={<Navigate to="/custom-order" replace />} />

            <Route path="/gallery" element={<Gallery />} />

            <Route path="/gallery/all" element={<Navigate to="/gallery" replace />} />

            <Route path="/custom-order" element={<CustomOrder />} />

            <Route path="/reviews" element={<Reviews />} />

            <Route path="/booking" element={<Booking />} />

            <Route path="/contact" element={<Contact />} />

            <Route
              path="/gallery/chiffon"
              element={<Navigate to="/gallery" replace />}
            />

            <Route
              path="/gallery/modern"
              element={<Navigate to="/gallery" replace />}
            />

            {/* CART */}

            <Route path="/cart" element={<CartPage />} />

            <Route path="/order-success" element={<OrderSuccess />} />

            {/* FALLBACK */}

            <Route
              path="*"
              element={
                <div
                  className="
min-h-screen
flex
items-center
justify-center
text-3xl
font-bold
"
                >
                  404 - Page Not Found
                </div>
              }
            />
          </Routes>
        </main>

        <Footer />

        <NatiAIChat />
      </div>
    </Router>
  );
}

export default App;
