# Movie Search App - Assignment Instructions

## Quick Start Guide

### ✅ Checklist Before Running

- [ ] Node.js installed on your system
- [ ] npm available in terminal
- [ ] Project folder set up

### 🏃 Running the App (Quick Steps)

1. **Open Terminal/PowerShell** in the project folder
2. **Run installation command:**
   ```bash
   npm install
   ```
3. **Start development server:**
   ```bash
   npm start
   ```
4. **Browser opens automatically** at `http://localhost:3000`

### 🎬 Features to Demonstrate

During lab evaluation, demonstrate these features:

1. **Search Functionality**

   - Search for "Inception"
   - Shows loading spinner
   - Displays results in grid

2. **Error Handling**

   - Search for "xyz123" (non-existent)
   - Shows error message

3. **Empty Search**

   - Click search without text
   - Shows validation error

4. **Responsive Design**
   - Resize browser window
   - Layout adapts smoothly

### 💻 Key Files Explained

| File                | Purpose                       |
| ------------------- | ----------------------------- |
| `src/App.jsx`       | Main component with all logic |
| `src/App.css`       | All styling and animations    |
| `src/index.js`      | React entry point             |
| `public/index.html` | HTML root document            |
| `package.json`      | Dependencies and scripts      |

### 🔑 Important Notes

**API Key:** The app uses a free OMDb API key (`7b3f5e21`)

- This key has rate limits (1,000 requests/day)
- For production, get your own free key from https://www.omdbapi.com/

### 📝 Code Explanation Points

**React Hooks Used:**

- `useState`: Manages 4 state variables (searchInput, movies, isLoading, error)
- `useEffect`: Structure ready for side effects

**Key Functions:**

- `fetchMovies()`: Makes API call using fetch
- `handleSearch()`: Triggered when user clicks search
- `handleKeyPress()`: Allows Enter key to search
- `handleInputChange()`: Updates input state

**Error Handling:**

- Try-catch block for network errors
- API response validation
- User-friendly error messages

**Dynamic Rendering:**

- Conditional rendering for loading state
- Conditional rendering for error state
- Conditional rendering for movie grid
- Map function to render movies dynamically

### 🎯 What Makes This Suitable for Evaluation

✅ **Assignment Requirements Met:**

- Single Page Application ✓
- React functional components only ✓
- React Hooks (useState, useEffect structure) ✓
- Third-party API integration ✓
- Dynamic rendering based on user input ✓
- Loading and error state handling ✓
- Clean, readable, commented code ✓
- Basic CSS styling ✓
- Responsive design ✓

✅ **Easy to Explain:**

- Code is well-commented for each section
- Logic flow is straightforward
- Can walk through code line-by-line
- Clear separation of concerns

✅ **Practical College-Level:**

- Not overly complex
- Uses standard best practices
- Professional looking UI
- Educational value demonstrated

### 🚀 To Build for Production

```bash
npm run build
```

This creates an optimized build in the `build` folder.

### ❓ Troubleshooting

**Port 3000 already in use?**

```bash
# Kill the process using port 3000, or the app will prompt for a different port
```

**API not responding?**

- Check internet connection
- Verify API key is correct in App.jsx
- Try searching for a simple term like "Avengers"

**Node modules issue?**

```bash
rm -r node_modules package-lock.json
npm install
```

---

Good luck with your evaluation! 🎬
