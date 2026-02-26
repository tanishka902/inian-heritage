import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!username || !password) {
      setError("Please fill all fields");
      return;
    }
    
    if (login(username, password)) {
      navigate("/");
    } else {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Login to explore Indian heritage</p>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        <div style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input
              style={styles.input}
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button style={styles.button} onClick={handleLogin}>
            Login
          </button>

          <p style={styles.footer}>
            Don't have an account? <Link to="/signup" style={styles.link}>Sign up here</Link>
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
    maxWidth: "450px",
    overflow: "hidden"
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

export default Login;