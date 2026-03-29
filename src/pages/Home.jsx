import { useEffect, useState } from "react";
import GameCard from "../components/GameCard";

function Home() {
  const [games, setGames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://api.rawg.io/api/games?key=e22022cceab04e78836078b776d6fb9d")
      .then((res) => res.json())
      .then((data) => {
        setGames(data.results);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Error al cargar juegos");
        setIsLoading(false);
      });
  }, []);

  if (isLoading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h2>Lista de Juegos</h2>
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}

export default Home;