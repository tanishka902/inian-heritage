# 🚀 Quick Start Guide - BharatVerse

## First Time Setup

### 1. Install Dependencies
```bash
cd indian-heritage-app
npm install
```

### 2. Start the Application
```bash
npm run dev
```

### 3. Open in Browser
Visit: `http://localhost:5173`

## Test Accounts

### Create Test Users

#### Admin Account
- Username: `admin`
- Password: `admin123`
- Role: Admin

#### Content Creator Account
- Username: `creator`
- Password: `creator123`
- Role: Content Creator

#### Cultural Enthusiast Account
- Username: `enthusiast`
- Password: `enthusiast123`
- Role: Cultural Enthusiast

#### Tour Guide Account
- Username: `guide`
- Password: `guide123`
- Role: Tour Guide

## Quick Feature Tour

### 1. Home Page (/)
- View welcome message
- See feature highlights
- Learn about different roles

### 2. Monuments Page (/monuments)
- Browse 6 famous Indian monuments
- Search by name or location
- Filter by location
- View detailed information with images

### 3. Virtual Tour (/tour)
- Watch curated video tours
- Switch between different tours
- Select monuments to learn more
- Chat with virtual tour guide (requires login)

### 4. Admin Panel (/admin)
**Requires Admin or Content Creator login**
- Add new monuments with full details
- Manage existing monuments
- View content statistics
- Monitor recent activity

### 5. Authentication
- **Signup**: Create account with role selection
- **Login**: Access role-specific features
- **Logout**: Sign out from the application

## Common Tasks

### Adding a New Monument (Admin/Content Creator)
1. Login as Admin or Content Creator
2. Go to Admin page
3. Click "Add Monument" tab
4. Fill in all required fields:
   - Monument Name *
   - Location *
   - Description *
   - Year Built
   - Architect
   - Image URL
   - Cultural Significance
5. Click "Add Monument"

### Exploring Monuments
1. Go to Monuments page
2. Use search bar to find specific monuments
3. Click location filters to narrow results
4. Click on monument cards to view full details

### Using Virtual Tours
1. Go to Virtual Tour page
2. Select a tour from "Available Tours"
3. Watch the video
4. Login to use chat feature
5. Ask questions about monuments
6. Explore monument details in the info card

### Managing Content (Admin/Content Creator)
1. Login with appropriate role
2. Go to Admin page
3. Use "Manage Content" tab
4. View all monuments
5. Delete monuments if needed
6. Check "Statistics" tab for overview

## Keyboard Shortcuts

- **Enter** in chat: Send message
- **Enter** in search: Apply search

## Tips for Best Experience

1. **Use Chrome or Firefox** for best compatibility
2. **Enable JavaScript** for full functionality
3. **Login** to access chat and admin features
4. **Try different roles** to see all features
5. **Use search and filters** for quick navigation

## Troubleshooting

### App won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Login not working
- Make sure you created an account first via Signup
- Check username and password are correct
- Try clearing browser localStorage

### Images not loading
- Check internet connection
- Images are loaded from Unsplash
- Fallback placeholder will show if image fails

### Chat not working
- Make sure you're logged in
- Only logged-in users can use chat
- Try refreshing the page

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## Mobile Support

The app is fully responsive and works on:
- Desktop (1920px+)
- Laptop (1366px)
- Tablet (768px)
- Mobile (375px+)

## Need Help?

- Check the main README.md for detailed documentation
- Review the code comments for implementation details
- Test with different user roles to understand features

---

**Happy Exploring! 🏛️**
