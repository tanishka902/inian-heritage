import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const { signup } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("Cultural Enthusiast");
  const [error, setError] = useState("");

  const handleSignup = () => {
    if (!username || !password || !confirmPassword) {
      setError("Please fill all fields");
      return;
    }
    
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    
    signup(username, password, role);
    alert("✅ Account created successfully! Please login.");
    navigate("/login");
  };

  const roles = [
    { value: "Admin", icon: "👤", desc: "Manage content and users" },
    { value: "Cultural Enthusiast", icon: "✨", desc: "Explore and learn" },
    { value: "Content Creator", icon: "✍️", desc: "Create educational content" },
    { value: "Tour Guide", icon: "🎯", desc: "Guide virtual tours" }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Join BharatVerse community</p>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        <div style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input
              style={styles.input}
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              placeholder="Create a password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirm Password</label>
            <input
              style={styles.input}
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Select Your Role</label>
            <div style={styles.roleGrid}>
              {roles.map((r) => (
                <div
                  key={r.value}
                  style={{
                    ...styles.roleOption,
                    ...(role === r.value ? styles.roleSelected : {})
                  }}
                  onClick={() => setRole(r.value)}
                >
                  <div style={styles.roleIcon}>{r.icon}</div>
                  <div style={styles.roleName}>{r.value}</div>
                  <div style={styles.roleDesc}>{r.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <button style={styles.button} onClick={handleSignup}>
            Create Account
          </button>

          <p style={styles.footer}>
            Already have an account? <Link to="/login" style={styles.link}>Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom, #FFF0F5, #FFE4E1)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  },
  card: {
    background: "white",
    borderRadius: "20px",
    boxShadow: "0 8px 30px rgba(255, 182, 193, 0.4)",
    width: "100%",
    maxWidth: "600px",
    overflow: "hidden",
    margin: "20px 0"
  },
  header: {
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    padding: "40px 30px",
    textAlign: "center"
  },
  title: {
    color: "#8B4789",
    margin: "0 0 10px 0",
    fontSize: "28px"
  },
  subtitle: {
    color: "#6B3A6A",
    margin: 0,
    fontSize: "14px"
  },
  form: {
    padding: "30px"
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
    transition: "border 0.3s",
    boxSizing: "border-box"
  },
  roleGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "10px"
  },
  roleOption: {
    padding: "15px",
    border: "2px solid #FFB6C1",
    borderRadius: "10px",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.3s"
  },
  roleSelected: {
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    borderColor: "#8B4789",
    transform: "scale(1.05)"
  },
  roleIcon: {
    fontSize: "24px",
    marginBottom: "5px"
  },
  roleName: {
    fontWeight: "600",
    color: "#8B4789",
    fontSize: "13px",
    marginBottom: "3px"
  },
  roleDesc: {
    fontSize: "11px",
    color: "#666"
  },
  button: {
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
  error: {
    background: "#FFE4E1",
    color: "#D8000C",
    padding: "12px",
    borderRadius: "8px",
    margin: "0 30px 20px 30px",
    fontSize: "14px",
    textAlign: "center"
  },
  footer: {
    textAlign: "center",
    marginTop: "20px",
    color: "#666",
    fontSize: "14px"
  },
  link: {
    color: "#8B4789",
    fontWeight: "600",
    textDecoration: "none"
  }
};

export default Signup;