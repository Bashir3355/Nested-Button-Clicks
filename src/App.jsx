// Import the NestedButtons component
import NestedButtons from "./NestedButtons";

// Create the main App component
function App() {
  // Return the main page layout
  return (
    // Main app container
    <div className="app">
      {/* Main heading */}
      <h1>Nested Button Clicks</h1>

      {/* Short description */}
      <p>This project shows how event bubbling works in React.</p>

      {/* Show the NestedButtons component */}
      <NestedButtons />
    </div>
  );
}

// Export App so it can be rendered in main.jsx
export default App;