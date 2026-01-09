# Movie Search App - Assignment 4 (Evaluation 3)

## 📋 Project Overview

**Assignment:** Assignment 4 (Evaluation 3) - Web Technology  
**Project Type:** Single Page Application (SPA)  
**Technologies:** React, CSS, OMDb API  
**Submitted by:** BE Computer Science (2nd Year)

This is a **Movie Search Application** built with React that allows users to search for movies using the OMDb API (Open Movie Database). The application demonstrates the use of React Hooks, dynamic rendering, and async API handling.

---

## ✨ Features

### Core Features

- 🔍 **Search Functionality**: Search for movies by title
- 📊 **Dynamic Rendering**: Results displayed in a responsive grid layout
- 💾 **State Management**: Using React Hooks (useState, useEffect)
- ⏳ **Loading State**: Visual feedback while fetching data
- ⚠️ **Error Handling**: User-friendly error messages
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices

### React Hooks Used

- **useState**: Manages component state (searchInput, movies, isLoading, error)
- **useEffect**: Ready for additional side effects (structured for future enhancements)

---

## 🎯 How It Works

### User Flow

1. User enters a movie title in the search box
2. User clicks "Search" button or presses Enter
3. App shows loading spinner while fetching data
4. Movies are displayed in a grid with posters, titles, years, and types
5. If no results found, an error message is shown
6. User can perform new searches

### Technical Flow

1. **Search Input** → User types movie title
2. **Fetch API Call** → OMDb API receives search query
3. **Response Processing** → App checks for errors in response
4. **State Update** → Movies array is updated with results
5. **Dynamic Render** → UI re-renders with new data

---

## 📦 Project Structure

```
movie-search-app/
├── public/
│   └── index.html          # Main HTML file with root div
├── src/
│   ├── App.jsx             # Main application component
│   ├── App.css             # Styling for the app
│   ├── index.js            # React entry point
├── package.json            # Dependencies and project metadata
└── README.md               # This file
```

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Steps to Run

1. **Navigate to project directory**

   ```bash
   cd "c:\Users\LOMESH\OneDrive\Desktop\projects web\movie search app"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open in browser**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to that URL

---

## 🔑 API Information

**API Used:** OMDb API (Open Movie Database)  
**Free Tier:** Yes, with limitations  
**Website:** https://www.omdbapi.com/

### API Details

- **API Key:** `7b3f5e21` (demo key - consider getting your own)
- **Endpoint:** `https://www.omdbapi.com/?apikey={KEY}&s={QUERY}`
- **Response Type:** JSON
- **Rate Limit:** 1,000 requests per day (free tier)

### Getting Your Own API Key

1. Visit https://www.omdbapi.com/apikey.aspx
2. Select "Free" plan
3. Fill in the form and check your email
4. Copy the API key to `src/App.jsx` (replace `7b3f5e21`)

---

## 💡 Code Explanation

### Key Components

#### **useState Hook - State Management**

```javascript
const [searchInput, setSearchInput] = useState(""); // Current search text
const [movies, setMovies] = useState([]); // Array of movie results
const [isLoading, setIsLoading] = useState(false); // Loading indicator
const [error, setError] = useState(""); // Error message
```

#### **fetchMovies Function - API Integration**

- Validates user input
- Makes asynchronous fetch request to OMDb API
- Handles success and error responses
- Updates state accordingly

#### **Event Handlers**

- `handleSearch()`: Initiates movie search
- `handleKeyPress()`: Allows Enter key to search
- `handleInputChange()`: Updates search input state

#### **Conditional Rendering**

- Loading spinner while fetching
- Error message if API fails
- Movies grid when data is available
- Empty state when no search performed

---

## 🎨 UI/UX Design

### Color Scheme

- **Primary Gradient:** Purple (#667eea to #764ba2)
- **White Cards:** Clean, minimal design
- **Accent Colors:** Purple for hover effects

### Responsive Breakpoints

- **Desktop:** Full grid layout (3-4 columns)
- **Tablet:** Reduced grid (2-3 columns)
- **Mobile:** Single column layout

### Key Design Elements

- Gradient background for visual appeal
- Card-based layout for movie display
- Hover animations for interactivity
- Loading spinner for async feedback
- Clear error messaging

---

## 🧪 Testing the App

### Test Cases

1. **Search for popular movies**

   - Try: "Inception", "Avatar", "Avengers"
   - Expected: Grid of matching movies displayed

2. **Empty search**

   - Try: Click search without entering text
   - Expected: Error message "Please enter a movie title"

3. **No results**

   - Try: Search for non-existent movie like "xyzabc123"
   - Expected: Error message "Movie not found"

4. **Responsive design**

   - Resize browser window or test on mobile
   - Expected: Layout adjusts smoothly

5. **Network simulation**
   - Disable internet temporarily
   - Expected: Error message about connection

---

## 📚 Learning Outcomes

### Concepts Demonstrated

- ✅ **React Functional Components**: Only functional components used
- ✅ **React Hooks (useState, useEffect)**: State management
- ✅ **Async/Await**: API data fetching
- ✅ **Error Handling**: Try-catch blocks and API validation
- ✅ **Dynamic Rendering**: Conditional JSX rendering
- ✅ **CSS Styling**: Modern CSS with gradients and animations
- ✅ **Responsive Design**: Mobile-first approach

### Challenges Overcome

1. Managing multiple state variables
2. Handling asynchronous API calls
3. Error state management
4. Loading state during API requests
5. Responsive design implementation

### Reflection

This assignment improved my understanding of:

- Component-based thinking and reusability
- State management in functional components
- Async operations in React
- User experience design (loading states, error messages)
- CSS fundamentals (grid, flexbox, animations)

---

## 📝 Code Quality

### Best Practices Implemented

- ✅ Clear variable naming conventions
- ✅ Comprehensive comments explaining logic
- ✅ Proper error handling
- ✅ DRY (Don't Repeat Yourself) principles
- ✅ Clean, readable code structure
- ✅ Semantic HTML elements
- ✅ Accessible form inputs

---

## 🐛 Known Limitations

1. **Free API Tier**: Limited to 1,000 requests/day
2. **No Details Page**: Clicking a movie doesn't show full details
3. **No Sorting**: Results cannot be sorted
4. **No Favorites**: No local storage for saved movies
5. **Basic UI**: No advanced animations or interactions

---

## 🔮 Future Enhancements

1. Add detailed movie page (plot, ratings, cast)
2. Implement favorites/watchlist feature
3. Add sorting and filtering options
4. Implement pagination for large result sets
5. Add movie rating display from OMDb
6. Add local storage for search history
7. Implement debouncing for auto-search

---

## 📞 Support

For questions or issues:

1. Check the code comments in App.jsx
2. Review React documentation: https://react.dev
3. Check OMDb API documentation: https://www.omdbapi.com/

---

## 📄 License

This is an educational project created for assignment purposes.

---

**Last Updated:** January 2026  
**Status:** Complete for Evaluation 3
