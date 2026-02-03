import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AddWhatsapp from "./pages/AddWhatsapp";
import FloatingButtons from "./components/FloatingButtons";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-group" element={<AddWhatsapp />} />
      </Routes>

      <FloatingButtons />
    </>
  );
}
