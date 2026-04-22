import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSong } from "../redux/playerSlice";

export default function SongDetails() {
  const { state: song } = useLocation();
  const dispatch = useDispatch();

  if (!song) return <h1>Song not found</h1>;

  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      <img
        src={song.cover}
        className="rounded-3xl shadow-2xl"
      />

      <div>
        <p className="uppercase tracking-[0.3em] text-red-500 text-sm">
          Now Viewing
        </p>

        <h1 className="text-5xl font-black mt-3">
          {song.title}
        </h1>

        <p className="text-xl opacity-70 mt-3">
          {song.artist}
        </p>

        <p className="mt-2 text-red-400">
          {song.genre}
        </p>

        <button
          onClick={() => dispatch(setSong(song))}
          className="mt-8 bg-red-500 px-8 py-4 rounded-full font-bold text-white"
        >
          Play Preview
        </button>
      </div>
    </div>
  );
}