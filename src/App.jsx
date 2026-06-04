import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import ProductPage from "./pages/ProductPage";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import { loadClientIP } from "./api/clientInfo";
import { useEffect } from "react";

function App() {
  useEffect(() => {
    loadClientIP();
  }, []);
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="pt-40 lg:pt-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/product/:id" element={<ProductPage />} />

          {/* 404 Route */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;