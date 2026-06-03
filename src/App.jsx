import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [characters, setCharacters] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://dragonball-api.com/api/characters?limit=20")
      .then((res) => {
        setCharacters(res.data.items);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const filteredCharacters = characters.filter((character) =>
    character.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dragon Ball Characters</h1>

      <input
        type="text"
        placeholder="Pesquisar personagem..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredCharacters.map((character) => (
          <div
            key={character.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "10px",
              textAlign: "center",
            }}
          >
            <img
              src={character.image}
              alt={character.name}
              style={{
                width: "100%",
                height: "250px",
                objectFit: "contain",
              }}
            />

            <h3>{character.name}</h3>

            <p><b>Race:</b> {character.race}</p>

            <p><b>Base Ki:</b> {character.ki}</p>

            <p><b>Total Ki:</b> {character.maxKi}</p>

            <p><b>Affiliation:</b> {character.affiliation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;