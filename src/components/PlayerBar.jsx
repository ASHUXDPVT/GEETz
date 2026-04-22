import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { togglePlay } from "../redux/playerSlice";

export default function PlayerBar() {
  const audioRef = useRef();
  const dispatch = useDispatch();

  const { currentSong, isPlaying } =
    useSelector((state) => state.player);

  useEffect(() => {
    if (!audioRef.current || !currentSong) return;

    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentSong]);

  if (!currentSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-zinc-950 border-t border-zinc-800 px-4 py-4 flex items-center gap-4 z-50">
      <img
        src={currentSong.cover}
        className="w-14 h-14 rounded-xl"
      />

      <div className="flex-1">
        <h2 className="font-bold">
          {currentSong.title}
        </h2>
        <p className="text-sm opacity-70">
          {currentSong.artist}
        </p>
      </div>

      <button
        onClick={() => dispatch(togglePlay())}
        className="bg-red-500 px-5 py-2 rounded-full font-bold"
      >
        {isPlaying ? "Pause" : "Play"}
      </button>

      <audio
        ref={audioRef}
        src={currentSong.audio}
      />
    </div>
  );
}