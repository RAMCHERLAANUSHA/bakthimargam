
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import StotraPage from "./pages/StotraPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:id" element={<StotraPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
