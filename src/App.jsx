
import { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const fetchCharacters = async (e) => {
    e.preventDefault();

    const query = search.trim();

    // Validate empty input
    if (!query) {
      setError("Please enter a character name!");
      setCharacters([]);
      setSearched(false);
      return;
    }

    // Validate incorrect characters
    if (!/^[a-zA-Z\s'-]+$/.test(query)) {
      setError("Invalid input! Please enter letters only.");
      setCharacters([]);
      setSearched(false);
      return;
    }

    setLoading(true);
    setError("");
    setCharacters([]);
    setSearched(true);

    try {
      const response = await fetch(
        `https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(query)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error("No characters found. Try another name!");
      }

      setCharacters(data.results);

    } catch (err) {
      setError(err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      <header>
        <h1>Rick & Morty Explorer</h1>
        <p>Explore your favourite characters from the universe!</p>
      </header>

      <main>

        <form className="search-form" onSubmit={fetchCharacters}>
          <input
            type="text"
            placeholder="Search character... (e.g. Rick)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">Search</button>
        </form>

        {error && <p className="error">{error}</p>}

        {loading && (
          <p className="loading">Loading characters...</p>
        )}

        {!loading && characters.length > 0 && (
          <div className="character-grid">

            {characters.map((character) => (
              <div className="card" key={character.id}>

                <img
                  src={character.image}
                  alt={character.name}
                />

                <div className="card-info">

                  <h2>{character.name}</h2>

                  <p>
                    <strong>Status:</strong> {character.status}
                  </p>

                  <p>
                    <strong>Species:</strong> {character.species}
                  </p>

                  <p>
                    <strong>Gender:</strong> {character.gender}
                  </p>

                  <p>
                    <strong>Origin:</strong> {character.origin.name}
                  </p>

                </div>
              </div>
            ))}

          </div>
        )}

        {!loading && searched && !error && characters.length === 0 && (
          <p className="empty">No characters found.</p>
        )}

        {!searched && !loading && !error && (
          <p className="welcome">
            Search for a character to explore!
          </p>
        )}

      </main>

      <footer>
        <p>Built with React | Rick and Morty Public API</p>
      </footer>

    </div>
  );
}

export default App;
