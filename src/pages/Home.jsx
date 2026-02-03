import { useEffect, useState } from "react";
import { api } from "../api";
import SearchBar from "../components/SearchBar";
import FilterButtons from "../components/FilterButtons";
import GroupCard from "../components/GroupCard";

export default function Home() {
  const [groups, setGroups] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [country, setCountry] = useState("");
  const [language, setLanguage] = useState("");

  // ✅ 1️⃣ LOAD ALL DATA BY DEFAULT (ON PAGE LOAD)
  useEffect(() => {
    loadAllGroups();
  }, []);

  const loadAllGroups = async () => {
    const res = await api.get("/groups");
    setGroups(res.data);
  };

  // ✅ 2️⃣ SEARCH BUTTON → FILTER FROM DB
  const handleSearch = async () => {
    const res = await api.get("/groups", {
      params: {
        search,
        category: category !== "All" ? category : "",
        country,
        language
      }
    });

    setGroups(res.data);
  };

  return (
    <div className="container">
      <h1>Join Now!</h1>

      {/* Search bar + search button */}
      <SearchBar
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
      />

      {/* Category buttons */}
      <FilterButtons category={category} setCategory={setCategory} />

      {/* Dropdown filters */}
      <div className="dropdowns">
        <select onChange={(e) => setCountry(e.target.value)}>
          <option value="">Any Country</option>
          <option>India</option>
          <option>USA</option>
        </select>

        <select onChange={(e) => setLanguage(e.target.value)}>
          <option value="">Any Language</option>
          <option>English</option>
          <option>Hindi</option>
        </select>
      </div>

      {/* Active filters display */}
      <div className="active-filters">
        <strong>Active Filters:</strong>{" "}
        {category !== "All" && `Category: ${category} | `}
        {country && `Country: ${country} | `}
        {language && `Language: ${language} | `}
        {search && `Search: "${search}"`}
        {!search && category === "All" && !country && !language && " All Groups"}
      </div>

      {/* ✅ DEFAULT + SEARCH RESULTS SHOWN HERE */}
      <div className="grid">
        {groups.length === 0 ? (
          <p>No groups found</p>
        ) : (
          groups.map((group) => (
            <GroupCard key={group._id} group={group} />
          ))
        )}
      </div>
    </div>
  );
}
