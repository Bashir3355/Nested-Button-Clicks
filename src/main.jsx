// Import React
import React from "react";

// Import ReactDOM to render the app
import ReactDOM from "react-dom/client";

// Import the App component
import App from "./App";

// Import the CSS file
import "./index.css";

// Render the React app inside the root element
ReactDOM.createRoot(document.getElementById("root")).render(
  // StrictMode helps during development
  <React.StrictMode>
    {/* Display the App component */}
    <App />
  </React.StrictMode>
);