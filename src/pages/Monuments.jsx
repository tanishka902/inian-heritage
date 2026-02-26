import MonumentCard from "../components/MonumentCard.jsx";
import { monuments } from "../data/monuments.js";
import { useState } from "react";

function Monuments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const locations = ["All", ...new Set(monuments.map(m => m.location.split(",")[0]))];

  const filteredMonuments = monuments.filter(monument => {
    const matchesSearch = monument.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         monument.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === "All" || monument.location.includes(selectedFilter);
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Famous Indian Monuments</h1>
        <p style={styles.subtitle}>Explore the architectural marvels and historical treasures of India</p>
      </div>

      <div style={styles.controls}>
        <input
          style={styles.searchInput}
          type="text"
          placeholder="🔍 Search monuments or locations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <div style={styles.filters}>
          {locations.map(loc => (
            <button
              key={loc}
              style={{
                ...styles.filterBtn,
                ...(selectedFilter === loc ? styles.filterBtnActive : {})
              }}
              onClick={() => setSelectedFilter(loc)}
            >
              {loc}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.grid}>
        {filteredMonuments.length > 0 ? (
          filteredMonuments.map((monument) => (
            <MonumentCard key={monument.id} monument={monument} />
          ))
        ) : (
          <p style={styles.noResults}>No monuments found. Try a different search.</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom, #FFF0F5, #FFE4E1)",
    padding: "20px"
  },
  header: {
    textAlign: "center",
    padding: "40px 20px",
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    borderRadius: "20px",
    marginBottom: "30px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)"
  },
  title: {
    color: "#8B4789",
    margin: "0 0 10px 0",
    fontSize: "36px"
  },
  subtitle: {
    color: "#6B3A6A",
    margin: 0,
    fontSize: "16px"
  },
  controls: {
    maxWidth: "1200px",
    margin: "0 auto 30px auto"
  },
  searchInput: {
    width: "100%",
    padding: "15px 20px",
    fontSize: "16px",
    border: "2px solid #FFB6C1",
    borderRadius: "25px",
    outline: "none",
    marginBottom: "20px",
    boxSizing: "border-box"
  },
  filters: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    justifyContent: "center"
  },
  filterBtn: {
    padding: "10px 20px",
    border: "2px solid #FFB6C1",
    background: "white",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    color: "#8B4789",
    transition: "all 0.3s"
  },
  filterBtnActive: {
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    borderColor: "#8B4789"
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    maxWidth: "1400px",
    margin: "0 auto"
  },
  noResults: {
    textAlign: "center",
    color: "#8B4789",
    fontSize: "18px",
    padding: "40px"
  }
};

export default Monuments;