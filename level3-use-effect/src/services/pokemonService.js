const API_URL = "https://pokeapi.co/api/v2/pokemon";

export async function getPokemonList(limit = 20) {
  const res = await fetch(`${API_URL}?limit=${limit}`);

  if (!res.ok) {
    throw new Error("Error al obtener la lista de pokémon");
  }

  const data = await res.json();

  // DTO: solo lo que la UI necesita
  const pokemonListDto = await Promise.all(
    data.results.map(async (pokemon) => {
      const resDetail = await fetch(pokemon.url);

      if (!resDetail.ok) {
        throw new Error(`Error al obtener ${pokemon.name}`);
      }

      const detail = await resDetail.json();

      return {
        id: detail.id,
        name: detail.name,
        image: detail.sprites.front_default,
      };
    }),
  );

  return pokemonListDto;
}
