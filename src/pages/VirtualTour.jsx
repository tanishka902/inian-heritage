import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { monuments } from "../data/monuments";

function VirtualTour() {
  const { user } = useContext(AuthContext);
  const [selectedMonument, setSelectedMonument] = useState(monuments[0]);
  const [question, setQuestion] = useState("");
  const [chat, setChat] = useState([]);

  const handleAsk = () => {
    if (question.trim() === "") return;

    const response = generateResponse(question);
    setChat([...chat, { question, response, timestamp: new Date().toLocaleTimeString() }]);
    setQuestion("");
  };

  const generateResponse = (q) => {
    const lowerQ = q.toLowerCase();
    
    if (lowerQ.includes("taj")) {
      return "The Taj Mahal was commissioned by Shah Jahan in 1632 in memory of his beloved wife Mumtaz Mahal. It took 22 years and 20,000 artisans to complete this masterpiece of Mughal architecture.";
    } else if (lowerQ.includes("qutub") || lowerQ.includes("minar")) {
      return "Qutub Minar stands at 73 meters tall and was built in 1193 by Qutb-ud-din Aibak. It's made of red sandstone and marble, with intricate carvings and verses from the Quran.";
    } else if (lowerQ.includes("hampi")) {
      return "Hampi was the capital of the Vijayanagara Empire from 1336 to 1565. The ruins include over 1,600 monuments including temples, palaces, and market streets.";
    } else if (lowerQ.includes("red fort")) {
      return "The Red Fort was the main residence of Mughal emperors for nearly 200 years. It's where India's Prime Minister hoists the national flag every Independence Day.";
    } else if (lowerQ.includes("gateway")) {
      return "The Gateway of India was built in 1924 to commemorate the visit of King George V and Queen Mary. It's now Mumbai's most iconic landmark.";
    } else if (lowerQ.includes("hawa mahal")) {
      return "Hawa Mahal, or Palace of Winds, has 953 small windows called jharokhas. It was built for royal women to observe street life without being seen.";
    } else if (lowerQ.includes("when") || lowerQ.includes("built")) {
      return `${selectedMonument.name} was built in ${selectedMonument.yearBuilt}. It represents ${selectedMonument.culturalSignificance}.`;
    } else if (lowerQ.includes("where") || lowerQ.includes("location")) {
      return `${selectedMonument.name} is located in ${selectedMonument.location}.`;
    } else {
      return "That's an interesting question! As a tour guide, I'd be happy to share more details. Feel free to ask about the history, architecture, or cultural significance of any monument.";
    }
  };

  const tourVideos = [
    { id: 1, title: "Taj Mahal Virtual Tour", videoId: "49HTIoCccDY" },
    { id: 2, title: "Red Fort Delhi Tour", videoId: "Ub3sLfq8w5A" },
    { id: 3, title: "Hampi Heritage Tour", videoId: "8bALqgN8Qqo" }
  ];

  const [currentVideo, setCurrentVideo] = useState(tourVideos[0]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🌍 Virtual Heritage Tour</h1>
        <p style={styles.subtitle}>Experience India's monuments from anywhere in the world</p>
      </div>

      <div style={styles.content}>
        <div style={styles.leftPanel}>
          <div style={styles.videoSection}>
            <h3 style={styles.sectionTitle}>Current Tour: {currentVideo.title}</h3>
            <iframe
              width="100%"
              height="400"
              src={`https://www.youtube.com/embed/${currentVideo.videoId}`}
              title={currentVideo.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={styles.video}
            ></iframe>
          </div>

          <div style={styles.videoList}>
            <h4 style={styles.listTitle}>Available Tours</h4>
            <div style={styles.videoGrid}>
              {tourVideos.map(video => (
                <div
                  key={video.id}
                  style={{
                    ...styles.videoCard,
                    ...(currentVideo.id === video.id ? styles.videoCardActive : {})
                  }}
                  onClick={() => setCurrentVideo(video)}
                >
                  <div style={styles.playIcon}>▶️</div>
                  <span>{video.title}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.monumentSelector}>
            <h4 style={styles.listTitle}>Explore Monuments</h4>
            <div style={styles.monumentGrid}>
              {monuments.map(monument => (
                <div
                  key={monument.id}
                  style={{
                    ...styles.monumentCard,
                    ...(selectedMonument.id === monument.id ? styles.monumentCardActive : {})
                  }}
                  onClick={() => setSelectedMonument(monument)}
                >
                  <img src={monument.image} alt={monument.name} style={styles.monumentThumb} />
                  <div style={styles.monumentName}>{monument.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={styles.rightPanel}>
          <div style={styles.chatSection}>
            <h3 style={styles.sectionTitle}>💬 Ask the Tour Guide</h3>
            {!user && (
              <div style={styles.loginPrompt}>
                🔒 Please login to chat with tour guides
              </div>
            )}
            
            <div style={styles.chatBox}>
              {chat.length === 0 ? (
                <div style={styles.emptyChat}>
                  <p>👋 Welcome! Ask me anything about Indian monuments!</p>
                  <p style={styles.suggestions}>Try asking:</p>
                  <ul style={styles.suggestionList}>
                    <li>When was the Taj Mahal built?</li>
                    <li>Tell me about Qutub Minar</li>
                    <li>What is special about Hampi?</li>
                  </ul>
                </div>
              ) : (
                chat.map((item, index) => (
                  <div key={index} style={styles.chatItem}>
                    <div style={styles.userMessage}>
                      <strong>👤 You:</strong> {item.question}
                      <span style={styles.timestamp}>{item.timestamp}</span>
                    </div>
                    <div style={styles.guideMessage}>
                      <strong>🎯 Tour Guide:</strong> {item.response}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div style={styles.inputArea}>
              <input
                type="text"
                placeholder={user ? "Ask about monuments, history, architecture..." : "Login to ask questions"}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAsk()}
                style={styles.input}
                disabled={!user}
              />
              <button 
                onClick={handleAsk} 
                style={styles.button}
                disabled={!user}
              >
                Send
              </button>
            </div>
          </div>

          <div style={styles.infoCard}>
            <h4 style={styles.infoTitle}>🏛️ {selectedMonument.name}</h4>
            <p style={styles.infoLocation}>📍 {selectedMonument.location}</p>
            <p style={styles.infoYear}>📅 {selectedMonument.yearBuilt}</p>
            <p style={styles.infoDesc}>{selectedMonument.description}</p>
            <div style={styles.infoBadge}>{selectedMonument.culturalSignificance}</div>
          </div>
        </div>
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
  content: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    maxWidth: "1400px",
    margin: "0 auto"
  },
  leftPanel: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },
  rightPanel: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },
  videoSection: {
    background: "white",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)"
  },
  sectionTitle: {
    color: "#8B4789",
    marginTop: 0,
    marginBottom: "15px"
  },
  video: {
    borderRadius: "10px",
    width: "100%"
  },
  videoList: {
    background: "white",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)"
  },
  listTitle: {
    color: "#8B4789",
    marginTop: 0,
    marginBottom: "15px",
    fontSize: "16px"
  },
  videoGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },
  videoCard: {
    padding: "12px 15px",
    background: "#FFF0F5",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "all 0.3s",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "2px solid transparent"
  },
  videoCardActive: {
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    borderColor: "#8B4789",
    fontWeight: "600"
  },
  playIcon: {
    fontSize: "12px"
  },
  monumentSelector: {
    background: "white",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)"
  },
  monumentGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "10px"
  },
  monumentCard: {
    cursor: "pointer",
    borderRadius: "10px",
    overflow: "hidden",
    border: "2px solid transparent",
    transition: "all 0.3s"
  },
  monumentCardActive: {
    border: "2px solid #8B4789",
    transform: "scale(1.05)"
  },
  monumentThumb: {
    width: "100%",
    height: "80px",
    objectFit: "cover"
  },
  monumentName: {
    padding: "8px",
    background: "#FFF0F5",
    fontSize: "12px",
    textAlign: "center",
    color: "#8B4789",
    fontWeight: "600"
  },
  chatSection: {
    background: "white",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)",
    display: "flex",
    flexDirection: "column",
    height: "500px"
  },
  loginPrompt: {
    background: "#FFE4E1",
    padding: "10px",
    borderRadius: "8px",
    textAlign: "center",
    color: "#8B4789",
    marginBottom: "10px",
    fontSize: "14px"
  },
  chatBox: {
    flex: 1,
    overflowY: "auto",
    marginBottom: "15px",
    padding: "10px",
    background: "#FFF0F5",
    borderRadius: "10px"
  },
  emptyChat: {
    textAlign: "center",
    color: "#8B4789",
    padding: "20px"
  },
  suggestions: {
    fontSize: "14px",
    marginTop: "15px",
    marginBottom: "5px"
  },
  suggestionList: {
    textAlign: "left",
    display: "inline-block",
    fontSize: "13px",
    color: "#666"
  },
  chatItem: {
    marginBottom: "15px"
  },
  userMessage: {
    background: "white",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "8px",
    color: "#333",
    position: "relative"
  },
  guideMessage: {
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    padding: "10px",
    borderRadius: "10px",
    color: "#4A4A4A"
  },
  timestamp: {
    fontSize: "11px",
    color: "#999",
    marginLeft: "10px"
  },
  inputArea: {
    display: "flex",
    gap: "10px"
  },
  input: {
    flex: 1,
    padding: "12px 15px",
    border: "2px solid #FFB6C1",
    borderRadius: "10px",
    outline: "none",
    fontSize: "14px"
  },
  button: {
    padding: "12px 25px",
    background: "linear-gradient(135deg, #8B4789, #A569A5)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "transform 0.2s"
  },
  infoCard: {
    background: "white",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)"
  },
  infoTitle: {
    color: "#8B4789",
    marginTop: 0,
    marginBottom: "10px"
  },
  infoLocation: {
    color: "#666",
    fontSize: "14px",
    margin: "5px 0"
  },
  infoYear: {
    color: "#888",
    fontSize: "13px",
    margin: "5px 0"
  },
  infoDesc: {
    color: "#555",
    fontSize: "14px",
    lineHeight: "1.6",
    margin: "15px 0"
  },
  infoBadge: {
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    color: "#8B4789",
    padding: "8px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    display: "inline-block",
    fontWeight: "600",
    marginTop: "10px"
  }
};

export default VirtualTour;