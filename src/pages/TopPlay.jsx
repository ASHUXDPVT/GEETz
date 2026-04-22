import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSong } from "../redux/playerSlice";

export default function TopPlay() {
  const dispatch = useDispatch();
  const darkMode = useSelector(
    (state) => state.player.darkMode
  );

  const [songs, setSongs] = useState([]);

  useEffect(() => {
    async function loadSongs() {
      const res = await fetch(
        "https://geetz-backend.onrender.com/api/search?q=top hits"
      );

      const data = await res.json();

      const formatted = data.results
        .slice(0, 10)
        .map((item) => ({
          id: item.trackId,
          title: item.trackName,
          artist: item.artistName,
          cover: item.artworkUrl100.replace(
            "100x100",
            "500x500"
          ),
          audio: item.previewUrl,
        }));

      setSongs(formatted);
    }

    loadSongs();
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">
        TopPlay Global
      </h1>

      <div className="space-y-4">
        {songs.map((song, index) => (
          <div
            key={song.id}
            className={`flex items-center gap-4 p-4 rounded-2xl ${
              darkMode
                ? "bg-zinc-900 text-white"
                : "bg-white border border-gray-200 text-black"
            }`}
          >
            <span className="text-2xl font-bold text-red-500 w-8">
              {index + 1}
            </span>

            <img
              src={song.cover}
              className="w-16 h-16 rounded-xl"
            />

            <div className="flex-1">
              <h2 className="font-bold">
                {song.title}
              </h2>

              <p className="opacity-70 text-sm">
                {song.artist}
              </p>
            </div>

            <button
              onClick={() => dispatch(setSong(song))}
              className="bg-red-500 text-white px-5 py-2 rounded-full font-bold"
            >
              Play
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}