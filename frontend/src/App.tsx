import { useEffect, useState } from "react";

interface Pokemon {
  name: string;
  sprite: string;
  types: string[];
}

function App() {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  useEffect(() => {
    fetch("http://localhost:3000/pokemon")
      .then((res) => res.json())
      .then((data) => setPokemon(data))
      .catch((err) => console.error("Error al cargar el Pokémon:", err));
  }, []);

  if (!pokemon) return <p>Cargando Pokémon...</p>;
  


  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{pokemon.name.toUpperCase()}</h1>
      <img src={pokemon.sprite} alt={pokemon.name} />
      <p>Tipos: {pokemon.types.join(", ")}</p>


      <p>Recarga la página para ver otro muñeco con <strong>F5</strong></p>
    </div>
  );
}

export default App;
