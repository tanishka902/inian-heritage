# BharatVerse - Indian Heritage Web App

A comprehensive web application for exploring Indian culture, historical sites, and famous monuments with interactive features, virtual tours, and detailed information.

## 🌟 Features

### For All Users
- **Beautiful UI**: Light pink color scheme with smooth animations
- **Monument Gallery**: Browse 6+ famous Indian monuments with high-quality images
- **Search & Filter**: Find monuments by name or location
- **Virtual Tours**: Watch curated video tours of Indian heritage sites
- **Interactive Chat**: Ask questions to virtual tour guides
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### Role-Based Access

#### 👤 Admin
- Manage all content and user interactions
- Add, edit, and delete monuments
- View statistics and analytics
- Ensure accuracy of information

#### ✨ Cultural Enthusiast
- Explore monument galleries
- Participate in virtual tours
- Engage with tour guides via chat
- Learn about Indian heritage

#### ✍️ Content Creator
- Develop and update educational content
- Create interactive features
- Manage monument information
- Add new monuments to the database

#### 🎯 Tour Guide
- Provide insights during virtual tours
- Answer user queries in real-time
- Share detailed historical information
- Guide users through cultural experiences

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd indian-heritage-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## 📱 How to Use

### Sign Up
1. Click "Signup" in the navigation bar
2. Enter your username and password
3. Select your role (Admin, Cultural Enthusiast, Content Creator, or Tour Guide)
4. Click "Create Account"

### Login
1. Click "Login" in the navigation bar
2. Enter your credentials
3. Access role-specific features

### Explore Monuments
1. Navigate to "Monuments" page
2. Use the search bar to find specific monuments
3. Filter by location
4. Click on monument cards to view details

### Virtual Tours
1. Go to "Virtual Tour" page
2. Select a tour from the available options
3. Watch the video tour
4. Ask questions in the chat (login required)
5. Explore monument details in the sidebar

### Admin Panel (Admin/Content Creator only)
1. Login as Admin or Content Creator
2. Navigate to "Admin" page
3. Use tabs to:
   - Add new monuments
   - Manage existing content
   - View statistics

## 🎨 Color Scheme

- Primary: Light Pink (#FFB6C1, #FFC0CB)
- Secondary: Purple (#8B4789)
- Background: Soft Pink Gradient (#FFF0F5, #FFE4E1)
- Text: Dark Gray (#4A4A4A, #555)

## 🏛️ Featured Monuments

1. **Taj Mahal** - Agra, Uttar Pradesh
2. **Qutub Minar** - Delhi
3. **Hampi** - Karnataka
4. **Red Fort** - Delhi
5. **Gateway of India** - Mumbai, Maharashtra
6. **Hawa Mahal** - Jaipur, Rajasthan

## 🔐 Security Features

- Role-based access control
- Protected admin routes
- Secure authentication
- Input validation

## 🛠️ Technologies Used

- **Frontend**: React 19
- **Routing**: React Router DOM
- **Styling**: Inline CSS with gradients
- **State Management**: React Context API
- **Storage**: LocalStorage for authentication
- **Build Tool**: Vite

## 📂 Project Structure

```
indian-heritage-app/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── MonumentCard.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── data/
│   │   └── monuments.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Monuments.jsx
│   │   ├── VirtualTour.jsx
│   │   └── Admin.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── public/
├── package.json
└── README.md
```

## 🌐 Available Routes

- `/` - Home page
- `/monuments` - Monument gallery
- `/tour` - Virtual tours
- `/admin` - Admin panel (protected)
- `/login` - Login page
- `/signup` - Signup page

## 💡 Tips

- Create an Admin account to access content management features
- Use the search and filter on the Monuments page for quick navigation
- Login before using the virtual tour chat feature
- Explore different video tours for comprehensive learning

## 🤝 Contributing

This is an educational project. Feel free to fork and enhance!

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- Monument images from Unsplash
- Virtual tour videos from YouTube
- Inspired by Indian cultural heritage

---

**Built with ❤️ for preserving and sharing Indian heritage**
