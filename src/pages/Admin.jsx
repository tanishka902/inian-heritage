import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { monuments as initialMonuments } from "../data/monuments";

function Admin() {
  const { user } = useContext(AuthContext);
  const [monuments, setMonuments] = useState(initialMonuments);
  const [activeTab, setActiveTab] = useState("add");

  // Form states
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [yearBuilt, setYearBuilt] = useState("");
  const [architect, setArchitect] = useState("");
  const [culturalSignificance, setCulturalSignificance] = useState("");

  // Role Protection
  if (!user) {
    return (
      <div style={styles.container}>
        <div style={styles.accessDenied}>
          <h2>🔒 Authentication Required</h2>
          <p>Please login to access the admin panel.</p>
        </div>
      </div>
    );
  }

  if (user.role !== "Admin" && user.role !== "Content Creator") {
    return (
      <div style={styles.container}>
        <div style={styles.accessDenied}>
          <h2>⛔ Access Denied</h2>
          <p>Only Admins and Content Creators can access this page.</p>
          <p>Your role: <strong>{user.role}</strong></p>
        </div>
      </div>
    );
  }

  const handleSubmit = () => {
    if (!name || !location || !description) {
      alert("⚠️ Please fill all required fields");
      return;
    }

    const newMonument = {
      id: Date.now(),
      name,
      location,
      description,
      image: image || "https://via.placeholder.com/300x200?text=" + name,
      yearBuilt: yearBuilt || "Unknown",
      architect: architect || "Unknown",
      culturalSignificance: culturalSignificance || "Historical monument"
    };

    setMonuments([...monuments, newMonument]);

    // Reset form
    setName("");
    setLocation("");
    setDescription("");
    setImage("");
    setYearBuilt("");
    setArchitect("");
    setCulturalSignificance("");

    alert("✅ Monument Added Successfully!");
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this monument?")) {
      setMonuments(monuments.filter(m => m.id !== id));
      alert("✅ Monument deleted successfully!");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>
          {user.role === "Admin" ? "👤 Admin Panel" : "✍️ Content Creator Panel"}
        </h1>
        <p style={styles.subtitle}>Manage monuments and cultural content</p>
        <div style={styles.userInfo}>
          Logged in as: <strong>{user.username}</strong> ({user.role})
        </div>
      </div>

      <div style={styles.tabs}>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === "add" ? styles.tabActive : {})
          }}
          onClick={() => setActiveTab("add")}
        >
          ➕ Add Monument
        </button>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === "manage" ? styles.tabActive : {})
          }}
          onClick={() => setActiveTab("manage")}
        >
          📋 Manage Content
        </button>
        <button
          style={{
            ...styles.tab,
            ...(activeTab === "stats" ? styles.tabActive : {})
          }}
          onClick={() => setActiveTab("stats")}
        >
          📊 Statistics
        </button>
      </div>

      <div style={styles.content}>
        {activeTab === "add" && (
          <div style={styles.formCard}>
            <h3 style={styles.cardTitle}>Add New Monument</h3>
            
            <div style={styles.formGrid}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Monument Name *</label>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="e.g., Taj Mahal"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Location *</label>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="e.g., Agra, Uttar Pradesh"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Year Built</label>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="e.g., 1632-1653"
                  value={yearBuilt}
                  onChange={(e) => setYearBuilt(e.target.value)}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Architect</label>
                <input
                  style={styles.input}
                  type="text"
                  placeholder="e.g., Ustad Ahmad Lahauri"
                  value={architect}
                  onChange={(e) => setArchitect(e.target.value)}
                />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Image URL</label>
              <input
                style={styles.input}
                type="text"
                placeholder="https://example.com/image.jpg"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Description *</label>
              <textarea
                style={styles.textarea}
                placeholder="Detailed description of the monument..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Cultural Significance</label>
              <input
                style={styles.input}
                type="text"
                placeholder="e.g., Symbol of eternal love"
                value={culturalSignificance}
                onChange={(e) => setCulturalSignificance(e.target.value)}
              />
            </div>

            <button style={styles.submitBtn} onClick={handleSubmit}>
              ✅ Add Monument
            </button>
          </div>
        )}

        {activeTab === "manage" && (
          <div style={styles.manageCard}>
            <h3 style={styles.cardTitle}>Manage Monuments ({monuments.length})</h3>
            
            <div style={styles.monumentList}>
              {monuments.map(monument => (
                <div key={monument.id} style={styles.monumentItem}>
                  <img 
                    src={monument.image} 
                    alt={monument.name} 
                    style={styles.monumentImage}
                  />
                  <div style={styles.monumentInfo}>
                    <h4 style={styles.monumentTitle}>{monument.name}</h4>
                    <p style={styles.monumentLocation}>📍 {monument.location}</p>
                    <p style={styles.monumentYear}>📅 {monument.yearBuilt}</p>
                  </div>
                  <div style={styles.monumentActions}>
                    <button 
                      style={styles.deleteBtn}
                      onClick={() => handleDelete(monument.id)}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "stats" && (
          <div style={styles.statsCard}>
            <h3 style={styles.cardTitle}>Content Statistics</h3>
            
            <div style={styles.statsGrid}>
              <div style={styles.statBox}>
                <div style={styles.statNumber}>{monuments.length}</div>
                <div style={styles.statLabel}>Total Monuments</div>
              </div>
              
              <div style={styles.statBox}>
                <div style={styles.statNumber}>
                  {new Set(monuments.map(m => m.location.split(",")[0])).size}
                </div>
                <div style={styles.statLabel}>Locations</div>
              </div>
              
              <div style={styles.statBox}>
                <div style={styles.statNumber}>100%</div>
                <div style={styles.statLabel}>Accuracy</div>
              </div>
              
              <div style={styles.statBox}>
                <div style={styles.statNumber}>⭐⭐⭐⭐⭐</div>
                <div style={styles.statLabel}>Quality Rating</div>
              </div>
            </div>

            <div style={styles.recentActivity}>
              <h4 style={styles.activityTitle}>Recent Activity</h4>
              <div style={styles.activityItem}>
                ✅ Content verified and approved
              </div>
              <div style={styles.activityItem}>
                📝 {monuments.length} monuments in database
              </div>
              <div style={styles.activityItem}>
                👤 Managed by {user.username}
              </div>
            </div>
          </div>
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
    margin: "0 0 15px 0",
    fontSize: "16px"
  },
  userInfo: {
    background: "white",
    color: "#8B4789",
    padding: "10px 20px",
    borderRadius: "20px",
    display: "inline-block",
    fontSize: "14px"
  },
  accessDenied: {
    background: "white",
    padding: "60px 40px",
    borderRadius: "20px",
    textAlign: "center",
    maxWidth: "500px",
    margin: "100px auto",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)",
    color: "#8B4789"
  },
  tabs: {
    display: "flex",
    gap: "10px",
    maxWidth: "1200px",
    margin: "0 auto 20px auto",
    justifyContent: "center"
  },
  tab: {
    padding: "12px 24px",
    background: "white",
    border: "2px solid #FFB6C1",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    color: "#8B4789",
    transition: "all 0.3s"
  },
  tabActive: {
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    borderColor: "#8B4789"
  },
  content: {
    maxWidth: "1200px",
    margin: "0 auto"
  },
  formCard: {
    background: "white",
    borderRadius: "15px",
    padding: "30px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)"
  },
  cardTitle: {
    color: "#8B4789",
    marginTop: 0,
    marginBottom: "25px",
    fontSize: "24px"
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginBottom: "20px"
  },
  inputGroup: {
    marginBottom: "20px"
  },
  label: {
    display: "block",
    color: "#8B4789",
    marginBottom: "8px",
    fontWeight: "600",
    fontSize: "14px"
  },
  input: {
    width: "100%",
    padding: "12px 15px",
    border: "2px solid #FFB6C1",
    borderRadius: "10px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box"
  },
  textarea: {
    width: "100%",
    padding: "12px 15px",
    border: "2px solid #FFB6C1",
    borderRadius: "10px",
    fontSize: "14px",
    outline: "none",
    fontFamily: "inherit",
    resize: "vertical",
    boxSizing: "border-box"
  },
  submitBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #8B4789, #A569A5)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s",
    marginTop: "10px"
  },
  manageCard: {
    background: "white",
    borderRadius: "15px",
    padding: "30px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)"
  },
  monumentList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  monumentItem: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "15px",
    background: "#FFF0F5",
    borderRadius: "10px",
    border: "2px solid #FFB6C1"
  },
  monumentImage: {
    width: "100px",
    height: "70px",
    objectFit: "cover",
    borderRadius: "8px"
  },
  monumentInfo: {
    flex: 1
  },
  monumentTitle: {
    color: "#8B4789",
    margin: "0 0 5px 0",
    fontSize: "18px"
  },
  monumentLocation: {
    color: "#666",
    margin: "3px 0",
    fontSize: "13px"
  },
  monumentYear: {
    color: "#888",
    margin: "3px 0",
    fontSize: "12px"
  },
  monumentActions: {
    display: "flex",
    gap: "10px"
  },
  deleteBtn: {
    padding: "8px 16px",
    background: "#FF6B6B",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600"
  },
  statsCard: {
    background: "white",
    borderRadius: "15px",
    padding: "30px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)"
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    marginBottom: "30px"
  },
  statBox: {
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    padding: "30px",
    borderRadius: "15px",
    textAlign: "center"
  },
  statNumber: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#8B4789",
    marginBottom: "10px"
  },
  statLabel: {
    fontSize: "14px",
    color: "#6B3A6A",
    fontWeight: "600"
  },
  recentActivity: {
    background: "#FFF0F5",
    padding: "20px",
    borderRadius: "10px"
  },
  activityTitle: {
    color: "#8B4789",
    marginTop: 0,
    marginBottom: "15px"
  },
  activityItem: {
    padding: "10px",
    background: "white",
    borderRadius: "8px",
    marginBottom: "10px",
    color: "#555",
    fontSize: "14px"
  }
};

export default Admin;