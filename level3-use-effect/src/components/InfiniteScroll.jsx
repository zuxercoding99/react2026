import { useEffect, useState } from "react";
import styles from "./FetchUseEffect.module.css";
import { getPokemonPage } from "../services/pokemonServiceInfinite";
import Spinner from "./Spinner";

const LIMIT = 20;

function InfiniteScroll() {
  const [pokemonList, setPokemonList] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadMore();
  }, []);

  function loadMore() {
    if (loading || !hasMore) return;

    setLoading(true);
    setError(null);

    getPokemonPage({ limit: LIMIT, offset })
      .then((newPokemons) => {
        setPokemonList((prev) => [...prev, ...newPokemons]);
        setOffset((prev) => prev + LIMIT);

        if (newPokemons.length < LIMIT) {
          setHasMore(false);
        }
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  // Scroll listener
  useEffect(() => {
    function handleScroll() {
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 200;

      if (bottom) {
        loadMore();
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [offset, loading, hasMore]);

  return (
    <>
      <h1 className={styles.title}>Lista de pokémons Infinite Scroll</h1>

      <div className={styles.grid}>
        {pokemonList.map((pokemon, index) => (
          <div key={index} className={styles.card}>
            <img src={pokemon.image} alt={pokemon.name} />
            <h3 className={styles.name}>{pokemon.name}</h3>
          </div>
        ))}
      </div>

      {loading && (
        <div className="center">
          <Spinner />
        </div>
      )}

      {!hasMore && <p style={{ textAlign: "center" }}>No hay más Pokémon</p>}

      {error && <p>{error}</p>}
    </>
  );
}

export default InfiniteScroll;
