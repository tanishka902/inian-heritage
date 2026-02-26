function MonumentCard({ monument }) {
  return (
    <div style={styles.card}>
      <img 
        src={monument.image} 
        alt={monument.name} 
        style={styles.image}
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/300x200?text=' + monument.name;
        }}
      />
      <div style={styles.content}>
        <h3 style={styles.title}>{monument.name}</h3>
        <p style={styles.location}>📍 {monument.location}</p>
        <p style={styles.year}>🏛️ Built: {monument.yearBuilt}</p>
        <p style={styles.description}>{monument.description}</p>
        <div style={styles.badge}>{monument.culturalSignificance}</div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    width: "320px",
    background: "white",
    borderRadius: "15px",
    margin: "15px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)",
    overflow: "hidden",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer"
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover"
  },
  content: {
    padding: "15px"
  },
  title: {
    color: "#8B4789",
    margin: "10px 0",
    fontSize: "20px"
  },
  location: {
    color: "#666",
    fontSize: "14px",
    margin: "5px 0"
  },
  year: {
    color: "#888",
    fontSize: "13px",
    margin: "5px 0"
  },
  description: {
    color: "#555",
    fontSize: "14px",
    lineHeight: "1.5",
    margin: "10px 0"
  },
  badge: {
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    color: "#8B4789",
    padding: "8px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    marginTop: "10px",
    display: "inline-block",
    fontWeight: "600"
  }
};

export default MonumentCard;