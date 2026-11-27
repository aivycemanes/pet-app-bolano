import { useState } from "react";

import Header from "./components/Header";
import DogSearch from "./components/searchBar";
import DogCard from "./components/dogCard";

import {
  fetchDogByBreed,
  fetchRandomDog,
} from "./api/dogApi";

import type { Dog } from "./types/dogs";

import "./App.css";

function App() {
  const [dog, setDog] = useState<Dog | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (breed: string) => {
    setLoading(true);
    setError("");
    setDog(null);

    try {
      const result = breed
        ? await fetchDogByBreed(breed)
        : await fetchRandomDog();

      setDog(result);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <section className="hero-section">

          <h1>
            No thoughts,
            <br />
            <span>just dogs.</span>
          </h1>

          <p className="hero-description">
            Explore the charm of every breed, one wagging tail at a time.
          </p>

          <DogSearch
            onSearch={handleSearch}
            loading={loading}
          />

          <span className="search-hint">
            EVERY BREED HAS A STORY, AND EVERY TAIL HAS A TALE.
          </span>
        </section>

        <section className="result-section">
          {loading && (
            <div className="loading-state">
              <div className="loading-spinner" />
              <p>Searching...</p>
            </div>
          )}

          {error && !loading && (
            <div className="error-state">
              <span>!</span>
              <p>{error}</p>
            </div>
          )}

          {dog && !loading && <DogCard dog={dog} />}

          {!dog && !loading && !error && (
            <div className="empty-state">
              <span className="empty-icon">🌿</span>
              <p>
                Your next favorite face is just one
                discovery away.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;