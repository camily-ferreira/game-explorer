function GameCard({ game }) {
  return (
    <div className="card">
      <img
        src={game.background_image}
        alt={game.name}
      />

      <div className="card-content">
        <h2>{game.name}</h2>

        <div className="info">
          <p>⭐ {game.rating}</p>
          <p>Lançamento: {game.released}</p>
        </div>
      </div>
    </div>
  );
}

export default GameCard;