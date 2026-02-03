const categories = ["All", "Friends", "Money", "Jobs", "Study"];

export default function FilterButtons({ category, setCategory }) {
  return (
    <div className="filters">
      {categories.map((cat) => (
        <button
          key={cat}
          className={category === cat ? "active" : ""}
          onClick={() => setCategory(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
