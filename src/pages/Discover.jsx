import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import SongCard from "../components/SongCard";

export default function Discover() {
  const darkMode = useSelector(
    (state) => state.player.darkMode
  );

  const [songs, setSongs] = useState([]);
  const [query, setQuery] = useState("weeknd");
  const [genre, setGenre] = useState("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchSongs(searchTerm = "weeknd") {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://geetz-backend.onrender.com/api/search?q=${searchTerm}`
      );

      const data = await res.json();

      const formatted = data.results.map((item) => ({
        id: item.trackId,
        title: item.trackName,
        artist: item.artistName,
        genre: item.primaryGenreName || "Music",
        cover: item.artworkUrl100.replace("100x100", "500x500"),
        audio: item.previewUrl,
      }));

      setSongs(formatted);
    } catch (err) {
      setError("Failed to load songs.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSongs();
  }, []);

  const filteredSongs =
    genre === "All"
      ? songs
      : songs.filter((song) =>
          song.genre.toLowerCase().includes(genre.toLowerCase())
        );

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Discover Songs
      </h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchSongs(query);
        }}
        className="grid md:grid-cols-4 gap-3 mb-5"
      >
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search songs or artists..."
          className={`md:col-span-3 px-5 py-3 rounded-2xl outline-none ${
            darkMode
              ? "bg-zinc-900 text-white"
              : "bg-white border border-gray-300 text-black"
          }`}
        />

        <button className="bg-red-500 text-white rounded-2xl font-bold">
          Search
        </button>
      </form>

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className={`px-4 py-3 rounded-2xl mb-6 ${
          darkMode
            ? "bg-zinc-900 text-white"
            : "bg-white border border-gray-300 text-black"
        }`}
      >
        <option>All</option>
        <option>Pop</option>
        <option>Hip-Hop</option>
        <option>Rap</option>
        <option>Rock</option>
        <option>R&B</option>
        <option>Soul</option>
        <option>Dance</option>
      </select>

      {loading && <h2>Loading...</h2>}
      {error && <h2 className="text-red-500">{error}</h2>}

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredSongs.map((song) => (
          <SongCard key={song.id} song={song} />
        ))}
      </div>
    </div>
  );
}