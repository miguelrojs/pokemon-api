import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());

app.get("/pokemon", async (req, res) => {
  try {
    const id = Math.floor(Math.random() * 898) + 1; // hay 898 pokémon
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await response.json();

    const pokemon = {
      name: data.name,
      sprite: data.sprites.front_default,
      types: data.types.map(t => t.type.name),
    };

    res.json(pokemon);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener el Pokémon" });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor backend en http://localhost:${PORT}`));
