import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";

import Sidebar from "./components/Sidebar";
import PlayerBar from "./components/PlayerBar";

import Home from "./pages/Home";
import Discover from "./pages/Discover";
import TopPlay from "./pages/TopPlay";
import SongDetails from "./pages/SongDetails";

export default function App() {
  const darkMode = useSelector(
    (state) => state.player.darkMode
  );

  return (
    <div
      className={`min-h-screen pb-28 ${
        darkMode
          ? "bg-black text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <Sidebar />

      <main className="md:ml-64 p-4 md:p-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/topplay" element={<TopPlay />} />
          <Route path="/song/:id" element={<SongDetails />} />
        </Routes>
      </main>

      <PlayerBar />
    </div>
  );
}