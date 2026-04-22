import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function SongCard({ song }) {
  const darkMode = useSelector((state) => state.player.darkMode);

  return (
    <Link to={`/song/${song.id}`} state={song}>
      <div
        className={`group rounded-3xl p-4 transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${
          darkMode
            ? "bg-zinc-900 text-white hover:bg-zinc-800"
            : "bg-white text-black border border-gray-200 hover:bg-gray-50"
        }`}
      >
        <div className="overflow-hidden rounded-2xl">
          <img
            src={song.cover}
            alt={song.title}
            className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
          />
        </div>

        <div className="mt-4">
          <h2 className="font-bold text-xl truncate">
            {song.title}
          </h2>

          <p className="opacity-70 mt-1 truncate">
            {song.artist}
          </p>

          <div className="mt-4 flex justify-between items-center">
            <span className="text-red-500 text-sm font-semibold">
              {song.genre}
            </span>

            <span className="text-sm opacity-60">
              ▶ Preview
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}