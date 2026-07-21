import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./assets/components/Navbar";
import Footer from "./assets/components/Footer";

import Home from "./assets/components/Home";
import About from "./assets/components/About";
import ContactPage from "./assets/components/ContactPage";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;