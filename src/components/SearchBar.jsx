function SearchBar({ search, setSearch, onSearch }) {
  return (
    <div className="search">
      <input
        type="text"
        placeholder="Pesquisar jogo..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={onSearch}>Pesquisar</button>
    </div>
  );
}

export default SearchBar;