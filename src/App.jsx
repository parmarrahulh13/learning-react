import { useState, useEffect } from "react";

function App() {

  const [pokemon, setPokemon] = useState(null);
  const [showPokemon, setShowPokemon] = useState(false);

  useEffect(() => {

    fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
      .then(response => response.json())
      .then(data => {
        setPokemon(data);
      });

  }, []);

  return (
    <>
    <button onClick={() => setShowPokemon(true)} >click me </button>
      {showPokemon && <h1>{pokemon?.name}</h1>}
    </>
  );
}

export default App;