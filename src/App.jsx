import { useState } from "react";
import api from "./services/api";
import SearchBar from "./components/SearchBar";
import GameCard from "./components/GameCard";

function App() {
  const [search, setSearch] = useState("");
  const [games, setGames] = useState([]);

  async function buscarJogos() {
    if (!search) return;

    const resposta = await api.get(
      `/games?search=${search}&key=${import.meta.env.VITE_API_KEY}`
    );

    setGames(resposta.data.results);
  }

  return (
    <div className="container">
     <header className="header">
  <h1>🎮 Game Explorer</h1>
  <p>Encontre informações sobre seus jogos favoritos.</p>
</header>

      <SearchBar
        search={search}
        setSearch={setSearch}
        onSearch={buscarJogos}
      />

      <div className="games">
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  );
}

export default App;