function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.hero}>
        <h1 style={styles.title}>Welcome to BharatVerse</h1>
        <p style={styles.subtitle}>Explore India's Rich Cultural Heritage</p>
        <p style={styles.description}>
          Discover the magnificent monuments, historical sites, and cultural treasures 
          of India through interactive virtual tours and detailed information.
        </p>
      </div>

      <div style={styles.features}>
        <div style={styles.featureCard}>
          <div style={styles.icon}>🏛️</div>
          <h3 style={styles.featureTitle}>Historical Monuments</h3>
          <p style={styles.featureText}>Explore famous Indian monuments with detailed history and cultural significance</p>
        </div>

        <div style={styles.featureCard}>
          <div style={styles.icon}>🌍</div>
          <h3 style={styles.featureTitle}>Virtual Tours</h3>
          <p style={styles.featureText}>Experience immersive virtual tours with expert tour guides</p>
        </div>

        <div style={styles.featureCard}>
          <div style={styles.icon}>📚</div>
          <h3 style={styles.featureTitle}>Cultural Learning</h3>
          <p style={styles.featureText}>Learn about Indian culture, traditions, and heritage</p>
        </div>

        <div style={styles.featureCard}>
          <div style={styles.icon}>💬</div>
          <h3 style={styles.featureTitle}>Interactive Discussions</h3>
          <p style={styles.featureText}>Engage with experts and enthusiasts in cultural discussions</p>
        </div>
      </div>

      <div style={styles.roles}>
        <h2 style={styles.rolesTitle}>Join as</h2>
        <div style={styles.rolesList}>
          <div style={styles.roleCard}>
            <h4>👤 Admin</h4>
            <p>Manage content and ensure information accuracy</p>
          </div>
          <div style={styles.roleCard}>
            <h4>✨ Cultural Enthusiast</h4>
            <p>Explore content and participate in virtual tours</p>
          </div>
          <div style={styles.roleCard}>
            <h4>✍️ Content Creator</h4>
            <p>Develop educational content and interactive features</p>
          </div>
          <div style={styles.roleCard}>
            <h4>🎯 Tour Guide</h4>
            <p>Provide insights during virtual tours</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom, #FFF0F5, #FFE4E1)"
  },
  hero: {
    textAlign: "center",
    padding: "60px 20px",
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    color: "#8B4789"
  },
  title: {
    fontSize: "48px",
    margin: "0 0 10px 0",
    fontWeight: "700"
  },
  subtitle: {
    fontSize: "24px",
    margin: "10px 0",
    fontWeight: "500"
  },
  description: {
    fontSize: "16px",
    maxWidth: "700px",
    margin: "20px auto",
    lineHeight: "1.6",
    color: "#6B3A6A"
  },
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    padding: "40px 20px",
    maxWidth: "1200px",
    margin: "0 auto"
  },
  featureCard: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)",
    transition: "transform 0.3s"
  },
  icon: {
    fontSize: "48px",
    marginBottom: "15px"
  },
  featureTitle: {
    color: "#8B4789",
    margin: "10px 0",
    fontSize: "20px"
  },
  featureText: {
    color: "#666",
    fontSize: "14px",
    lineHeight: "1.5"
  },
  roles: {
    padding: "40px 20px",
    maxWidth: "1200px",
    margin: "0 auto"
  },
  rolesTitle: {
    textAlign: "center",
    color: "#8B4789",
    fontSize: "32px",
    marginBottom: "30px"
  },
  rolesList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px"
  },
  roleCard: {
    background: "white",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)",
    textAlign: "center",
    color: "#555"
  }
};

export default Home;