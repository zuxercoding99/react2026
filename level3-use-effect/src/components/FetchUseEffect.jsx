import { useEffect, useState } from "react";
import styles from "./FetchUseEffect.module.css";
import { getPokemonList } from "../services/pokemonService";
import Spinner from "./Spinner";

function FetchUseEffect() {
  const [pokemonList, setPokemonList] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getPokemonList(300)
      .then((list) => setPokemonList(list))
      .catch((error) => setError(error))
      .finally(() => setLoading(false));
  }, []);

  //Early returns
  if (loading)
    return (
      <div className="center">
        <Spinner />
      </div>
    );

  if (error) return <p>{error}</p>;

  return (
    <>
      <h1 className={styles.title}>Lista de pokemons</h1>

      <div className={styles.grid}>
        {pokemonList.map((pokemon, index) => (
          <div key={pokemon.name} className={styles.card}>
            <h3 className={styles.name}>{pokemon.name}</h3>
            <img src={pokemon.image}></img>
          </div>
        ))}
      </div>
    </>
  );
}

export default FetchUseEffect;
