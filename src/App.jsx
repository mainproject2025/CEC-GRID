import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Layout from "./Layout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* LOGIN PAGE (NO SIDEBAR) */}
        <Route path="/" element={<Login />} />

        {/* APP WITH SIDEBAR */}
        <Route path="/app/*" element={<Layout />} />
      </Routes>
    </BrowserRouter>
  );
}
