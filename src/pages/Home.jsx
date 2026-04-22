import songs from "../data/songs";
import SongCard from "../components/SongCard";

export default function Home() {
  const featured = songs.slice(0, 6);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-3xl p-8 md:p-12 bg-gradient-to-br from-red-600 via-red-500 to-pink-600 shadow-2xl overflow-hidden">
        <p className="uppercase tracking-[0.3em] text-sm text-white/80 mb-3">
          Trending Now
        </p>

        <h1 className="text-4xl md:text-6xl font-black leading-tight">
          Feel Every Beat
        </h1>

        <p className="mt-4 text-white/85 max-w-xl text-base md:text-lg">
          Discover trending songs, artists, and nonstop vibes on GEETz.
        </p>

        <button className="mt-6 bg-white text-black px-6 py-3 rounded-full font-bold hover:scale-105 transition">
          Explore Music
        </button>
      </section>

      {/* Section */}
      <section>
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl md:text-3xl font-bold">
            Featured Tracks
          </h2>

          <span className="text-sm opacity-70">
            Updated Today
          </span>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {featured.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>
    </div>
  );
}