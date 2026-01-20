const API_URL = "https://pokeapi.co/api/v2/pokemon";

export async function getPokemonPage({ limit = 20, offset = 0 }) {
  const res = await fetch(`${API_URL}?limit=${limit}&offset=${offset}`);

  if (!res.ok) {
    throw new Error("Error al obtener la lista de pokémon");
  }

  const data = await res.json();

  const pokemonDto = await Promise.all(
    data.results.map(async (pokemon) => {
      const resDetail = await fetch(pokemon.url);
      const detail = await resDetail.json();

      return {
        id: detail.id,
        name: detail.name,
        image: detail.sprites.front_default,
      };
    }),
  );

  return pokemonDto;
}
