import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>BharatVerse</h2>

      <div style={styles.links}>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/monuments">Monuments</Link>
        <Link style={styles.link} to="/tour">Virtual Tour</Link>
        <Link style={styles.link} to="/discussion">Discussion</Link>
        <Link style={styles.link} to="/admin">Admin</Link>

        {!user ? (
          <>
            <Link style={styles.link} to="/login">Login</Link>
            <Link style={styles.link} to="/signup">Signup</Link>
          </>
        ) : (
          <>
            <span style={styles.role}>
              Logged in as: <b>{user.role}</b>
            </span>
            <button onClick={logout} style={styles.logoutBtn}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    background: "linear-gradient(135deg, #FFB6C1 0%, #FFC0CB 100%)",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "#4A4A4A",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  logo: {
    margin: 0,
    color: "#8B4789",
    fontSize: "24px"
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: "18px"
  },
  link: {
    color: "#8B4789",
    textDecoration: "none",
    fontWeight: "600",
    transition: "color 0.3s"
  },
  role: {
    background: "#8B4789",
    color: "white",
    padding: "5px 12px",
    borderRadius: "20px",
    fontSize: "13px"
  },
  logoutBtn: {
    background: "#8B4789",
    color: "white",
    border: "none",
    padding: "8px 16px",
    cursor: "pointer",
    borderRadius: "20px",
    fontWeight: "600",
    transition: "background 0.3s"
  }
};

export default Navbar;