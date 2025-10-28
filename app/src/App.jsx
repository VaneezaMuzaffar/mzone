import React, { Suspense, useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer"; // ✅ If you have one

// ✅ Direct Page Imports
import Home from "./Pages/Home";
import Property from "./Pages/Property";
import Mobile from "./Pages/Mobile";
import Furniture from "./Pages/Furniture";
import ProductDetail from "./Pages/ProductDetail";
import LoginPage from "./Component/LoginPage";
import SignupPage from "./Component/SignupPage";
import Android from "./Pages/Android";
import IOS from "./Pages/IOS"
import Iphone from "./Pages/Iphone"
import Microsoft from "./Pages/Microsoft"
import ProductDetails from "./Pages/ProductDetails";
import { BsAndroid } from "react-icons/bs";

// ✅ Loader animation
const Loader = () => (
  <div className="fixed inset-0 flex flex-col justify-center items-center bg-linear-to-b from-amber-100 via-white to-amber-50 z-50 transition-all duration-700 ease-in-out">
    <div className="relative flex justify-center items-center">
      <div className="h-16 w-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      <span className="absolute text-amber-700 font-semibold text-xl animate-pulse">
        ⚡
      </span>
    </div>
    <p className="mt-4 text-amber-700 font-semibold text-lg animate-fadeIn">
      Loading Website...
    </p>
  </div>
);

// ✅ Layout wrapper to conditionally show Navbar/Footer
const Layout = ({ children }) => {
  const location = useLocation();

  // Hide Navbar/Footer for these routes:
  const hideLayout =
    location.pathname === "/login-page" || location.pathname === "/signup";

  return (
    <>
      {!hideLayout && <Navbar />}
      <main className="min-h-screen bg-gray-50">{children}</main>
      {!hideLayout && <Footer />}
    </>
  );
};

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <Router>
      <Suspense fallback={<Loader />}>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/property" element={<Property />} />
            <Route path="/mobile" element={<Mobile />} />
            <Route path="/furniture" element={<Furniture />} />
            <Route path="/p-detail/:id" element={<ProductDetail />} />
            <Route path="/login-page" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/iphone" element={<Iphone/>} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/android" element={<Android/>} />
            <Route path="/ios" element={<IOS/>} />
            <Route path="/microsoft" element={<Microsoft/>} />

          </Routes>
        </Layout>
      </Suspense>
    </Router>
  );
}

export default App;
