import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/playerSlice";
import { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  const dispatch = useDispatch();
  const darkMode = useSelector((state) => state.player.darkMode);

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden flex justify-between items-center p-4">
        <h1 className="text-3xl font-bold text-red-500">
          GEETz
        </h1>

        <button
          onClick={() => setOpen(true)}
          className="bg-red-500 px-4 py-2 rounded-xl text-white"
        >
          Menu
        </button>
      </div>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 p-6 z-50 transform transition-transform duration-300 ${
          open
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        } ${
          darkMode
            ? "bg-zinc-900 text-white"
            : "bg-white text-black border-r"
        }`}
      >
        <h1 className="text-4xl font-bold text-red-500 mb-10 hidden md:block">
          GEETz
        </h1>

        <nav className="space-y-5 text-lg">
          <Link to="/" onClick={() => setOpen(false)}>
            Home
          </Link>

          <Link
            to="/discover"
            className="block"
            onClick={() => setOpen(false)}
          >
            Discover
          </Link>

          <Link
            to="/topplay"
            className="block"
            onClick={() => setOpen(false)}
          >
            TopPlay
          </Link>
        </nav>

        <button
          onClick={() => dispatch(toggleTheme())}
          className="mt-10 bg-red-500 text-white px-5 py-2 rounded-xl font-bold"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </aside>
    </>
  );
}