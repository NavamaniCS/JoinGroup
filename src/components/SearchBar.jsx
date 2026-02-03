export default function SearchBar({ search, setSearch, onSearch }) {
  return (
    <div className="search-wrapper">
      <input
        className="search"
        placeholder="Search Telegram Channel Here"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button className="search-btn" onClick={onSearch}>
        🔍 Search
      </button>
    </div>
  );
}
