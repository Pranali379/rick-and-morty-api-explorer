
import { useState, useEffect } from "react";
import "./App.css";

// Reusable toast notification component
function Toast({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div
      className={`toast toast-${toast.type}`}
      role={toast.type === "error" ? "alert" : "status"}
    >
      <span className="toast-icon">
        {toast.type === "success" ? "✓" : "!"}
      </span>

      <span className="toast-message">{toast.message}</span>

      <button
        className="toast-close"
        onClick={onClose}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
}

// Reusable loading skeleton
function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-image"></div>
      <div className="skeleton-info">
        <div className="skeleton-line skeleton-title"></div>
        <div className="skeleton-line"></div>
        <div className="skeleton-line"></div>
        <div className="skeleton-line short"></div>
      </div>
    </div>
  );
}

function App() {
  const [search, setSearch] = useState("");
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [toast, setToast] = useState(null);

  // Automatically hide toast after 3.5 seconds
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = "error") => {
    setToast({ message, type });
  };

  const fetchCharacters = async (e) => {
    e.preventDefault();

    const query = search.trim();

    // Empty input validation
    if (!query) {
      setError("Please enter a character name before searching.");
      setCharacters([]);
      setSearched(false);
      showToast("Search field cannot be empty!");
      return;
    }

    // Invalid character validation
    if (!/^[a-zA-Z\s'-]+$/.test(query)) {
      setError("Invalid input! Use letters, spaces, apostrophes or hyphens only.");
      setCharacters([]);
      setSearched(false);
      showToast("Invalid characters in your search!");
      return;
    }

    setError("");
    setToast(null);
    setLoading(true);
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

      showToast(
        `Success! Found ${data.results.length} character(s).`,
        "success"
      );

    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      showToast(err.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setSearch(e.target.value);

    if (error) setError("");
    if (toast) setToast(null);
  };

  return (
    <div className="app">

      <Toast toast={toast} onClose={() => setToast(null)} />

      <header>
        <div className="header-badge">
          ✦ MULTIVERSE CHARACTER DATABASE
        </div>

        <h1>Rick & Morty Explorer</h1>

        <p>
          Discover characters, explore their origins and
          dive into the multiverse!
        </p>
      </header>

      <main>

        <form className="search-form" onSubmit={fetchCharacters}>

          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search character... (e.g. Rick)"
            value={search}
            onChange={handleInputChange}
            aria-label="Search character name"
            aria-invalid={Boolean(error)}
          />

          <button type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="button-spinner"></span>
                Searching...
              </>
            ) : (
              "Search →"
            )}
          </button>

        </form>

        {error && (
          <p className="error">
            <span>⚠</span> {error}
          </p>
        )}

        {loading && (
          <>
            <p className="loading">
              Exploring the multiverse...
            </p>

            <div className="character-grid">
              {[1, 2, 3, 4].map((item) => (
                <SkeletonCard key={item} />
              ))}
            </div>
          </>
        )}

        {!loading && characters.length > 0 && (
          <>
            <div className="results-heading">
              <h2>Search Results</h2>
              <span>{characters.length} characters found</span>
            </div>

            <div className="character-grid">

              {characters.map((character) => (
                <div className="card" key={character.id}>

                  <div className="image-wrapper">
                    <img
                      src={character.image}
                      alt={character.name}
                    />

                    <span
                      className={`status-badge ${
                        character.status.toLowerCase()
                      }`}
                    >
                      {character.status}
                    </span>
                  </div>

                  <div className="card-info">

                    <h2>{character.name}</h2>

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
          </>
        )}

        {!loading && searched && !error && characters.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h2>No characters found</h2>
            <p>Try another character name and explore again!</p>
          </div>
        )}

        {!searched && !loading && !error && (
          <div className="welcome">
            <div className="welcome-icon">🛸</div>
            <h2>Your multiverse adventure starts here!</h2>
            <p>Search for Rick, Morty, Summer or any character.</p>
          </div>
        )}

      </main>

      <footer>
        <p>Built with React | Powered by Rick and Morty Public API</p>
        <span>Made with ♥ by Pranali</span>
      </footer>

    </div>
  );
}

export default App;
