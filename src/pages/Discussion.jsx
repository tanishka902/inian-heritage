import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Discussion() {
  const { user } = useContext(AuthContext);
  const [discussions, setDiscussions] = useState([
    {
      id: 1,
      author: "CultureLover",
      role: "Cultural Enthusiast",
      title: "The architectural brilliance of Taj Mahal",
      content: "The symmetry and marble work of Taj Mahal is absolutely stunning. Has anyone visited during sunrise?",
      replies: 3,
      likes: 12,
      timestamp: "2 hours ago"
    },
    {
      id: 2,
      author: "HistoryBuff",
      role: "Tour Guide",
      title: "Lesser known facts about Qutub Minar",
      content: "Did you know that Qutub Minar has 379 steps? The intricate carvings tell stories of ancient India.",
      replies: 5,
      likes: 18,
      timestamp: "5 hours ago"
    },
    {
      id: 3,
      author: "HeritageExplorer",
      role: "Content Creator",
      title: "Planning a heritage tour of Rajasthan",
      content: "Looking for recommendations on the best heritage sites to visit in Rajasthan. Hawa Mahal is on my list!",
      replies: 8,
      likes: 24,
      timestamp: "1 day ago"
    }
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [showNewPost, setShowNewPost] = useState(false);

  const handleCreatePost = () => {
    if (!user) {
      alert("Please login to create a discussion");
      return;
    }

    if (!newTitle || !newContent) {
      alert("Please fill in both title and content");
      return;
    }

    const newDiscussion = {
      id: Date.now(),
      author: user.username,
      role: user.role,
      title: newTitle,
      content: newContent,
      replies: 0,
      likes: 0,
      timestamp: "Just now"
    };

    setDiscussions([newDiscussion, ...discussions]);
    setNewTitle("");
    setNewContent("");
    setShowNewPost(false);
    alert("✅ Discussion posted successfully!");
  };

  const handleLike = (id) => {
    if (!user) {
      alert("Please login to like discussions");
      return;
    }

    setDiscussions(discussions.map(d => 
      d.id === id ? { ...d, likes: d.likes + 1 } : d
    ));
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>💬 Cultural Discussions</h1>
        <p style={styles.subtitle}>Engage with fellow heritage enthusiasts</p>
      </div>

      <div style={styles.content}>
        <div style={styles.mainPanel}>
          <div style={styles.createSection}>
            {!showNewPost ? (
              <button 
                style={styles.createBtn}
                onClick={() => user ? setShowNewPost(true) : alert("Please login to create discussions")}
              >
                ✍️ Start a New Discussion
              </button>
            ) : (
              <div style={styles.newPostCard}>
                <h3 style={styles.cardTitle}>Create New Discussion</h3>
                
                <div style={styles.inputGroup}>
                  <input
                    style={styles.input}
                    type="text"
                    placeholder="Discussion title..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                  />
                </div>

                <div style={styles.inputGroup}>
                  <textarea
                    style={styles.textarea}
                    placeholder="Share your thoughts about Indian heritage..."
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    rows="4"
                  />
                </div>

                <div style={styles.buttonGroup}>
                  <button style={styles.postBtn} onClick={handleCreatePost}>
                    Post Discussion
                  </button>
                  <button 
                    style={styles.cancelBtn} 
                    onClick={() => {
                      setShowNewPost(false);
                      setNewTitle("");
                      setNewContent("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          <div style={styles.discussionList}>
            {discussions.map(discussion => (
              <div key={discussion.id} style={styles.discussionCard}>
                <div style={styles.discussionHeader}>
                  <div style={styles.authorInfo}>
                    <div style={styles.avatar}>
                      {discussion.author[0].toUpperCase()}
                    </div>
                    <div>
                      <div style={styles.authorName}>{discussion.author}</div>
                      <div style={styles.authorRole}>{discussion.role}</div>
                    </div>
                  </div>
                  <div style={styles.timestamp}>{discussion.timestamp}</div>
                </div>

                <h3 style={styles.discussionTitle}>{discussion.title}</h3>
                <p style={styles.discussionContent}>{discussion.content}</p>

                <div style={styles.discussionFooter}>
                  <button 
                    style={styles.actionBtn}
                    onClick={() => handleLike(discussion.id)}
                  >
                    ❤️ {discussion.likes} Likes
                  </button>
                  <button style={styles.actionBtn}>
                    💬 {discussion.replies} Replies
                  </button>
                  <button style={styles.actionBtn}>
                    🔗 Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={styles.sidebar}>
          <div style={styles.sidebarCard}>
            <h3 style={styles.sidebarTitle}>📌 Discussion Guidelines</h3>
            <ul style={styles.guidelineList}>
              <li>Be respectful and courteous</li>
              <li>Share accurate information</li>
              <li>Stay on topic about Indian heritage</li>
              <li>No spam or promotional content</li>
              <li>Cite sources when sharing facts</li>
            </ul>
          </div>

          <div style={styles.sidebarCard}>
            <h3 style={styles.sidebarTitle}>🔥 Popular Topics</h3>
            <div style={styles.topicList}>
              <div style={styles.topic}>#TajMahal</div>
              <div style={styles.topic}>#MughalArchitecture</div>
              <div style={styles.topic}>#TempleArt</div>
              <div style={styles.topic}>#HeritageConservation</div>
              <div style={styles.topic}>#IndianCulture</div>
            </div>
          </div>

          <div style={styles.sidebarCard}>
            <h3 style={styles.sidebarTitle}>👥 Active Members</h3>
            <div style={styles.memberList}>
              <div style={styles.member}>
                <div style={styles.memberAvatar}>C</div>
                <span>CultureLover</span>
              </div>
              <div style={styles.member}>
                <div style={styles.memberAvatar}>H</div>
                <span>HistoryBuff</span>
              </div>
              <div style={styles.member}>
                <div style={styles.memberAvatar}>H</div>
                <span>HeritageExplorer</span>
              </div>
            </div>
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
    gridTemplateColumns: "2fr 1fr",
    gap: "20px",
    maxWidth: "1400px",
    margin: "0 auto"
  },
  mainPanel: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },
  createSection: {
    marginBottom: "10px"
  },
  createBtn: {
    width: "100%",
    padding: "16px",
    background: "linear-gradient(135deg, #8B4789, #A569A5)",
    color: "white",
    border: "none",
    borderRadius: "15px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s"
  },
  newPostCard: {
    background: "white",
    borderRadius: "15px",
    padding: "25px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)"
  },
  cardTitle: {
    color: "#8B4789",
    marginTop: 0,
    marginBottom: "20px"
  },
  inputGroup: {
    marginBottom: "15px"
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
  buttonGroup: {
    display: "flex",
    gap: "10px"
  },
  postBtn: {
    flex: 1,
    padding: "12px",
    background: "linear-gradient(135deg, #8B4789, #A569A5)",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer"
  },
  cancelBtn: {
    flex: 1,
    padding: "12px",
    background: "#FFE4E1",
    color: "#8B4789",
    border: "2px solid #FFB6C1",
    borderRadius: "10px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer"
  },
  discussionList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  discussionCard: {
    background: "white",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)",
    transition: "transform 0.3s"
  },
  discussionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px"
  },
  authorInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  avatar: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#8B4789",
    fontWeight: "700",
    fontSize: "18px"
  },
  authorName: {
    fontWeight: "600",
    color: "#8B4789",
    fontSize: "15px"
  },
  authorRole: {
    fontSize: "12px",
    color: "#999"
  },
  timestamp: {
    fontSize: "12px",
    color: "#999"
  },
  discussionTitle: {
    color: "#8B4789",
    margin: "0 0 10px 0",
    fontSize: "20px"
  },
  discussionContent: {
    color: "#555",
    lineHeight: "1.6",
    marginBottom: "15px"
  },
  discussionFooter: {
    display: "flex",
    gap: "15px",
    paddingTop: "15px",
    borderTop: "1px solid #FFE4E1"
  },
  actionBtn: {
    padding: "8px 16px",
    background: "#FFF0F5",
    border: "none",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "13px",
    color: "#8B4789",
    fontWeight: "600",
    transition: "background 0.3s"
  },
  sidebar: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },
  sidebarCard: {
    background: "white",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(255, 182, 193, 0.3)"
  },
  sidebarTitle: {
    color: "#8B4789",
    marginTop: 0,
    marginBottom: "15px",
    fontSize: "18px"
  },
  guidelineList: {
    color: "#555",
    fontSize: "14px",
    lineHeight: "1.8",
    paddingLeft: "20px"
  },
  topicList: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px"
  },
  topic: {
    padding: "6px 12px",
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    borderRadius: "15px",
    fontSize: "12px",
    color: "#8B4789",
    fontWeight: "600",
    cursor: "pointer"
  },
  memberList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  member: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: "#555",
    fontSize: "14px"
  },
  memberAvatar: {
    width: "35px",
    height: "35px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #FFB6C1, #FFC0CB)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#8B4789",
    fontWeight: "600",
    fontSize: "14px"
  }
};

export default Discussion;
