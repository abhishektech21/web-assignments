import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

/**
 * Entry Point for the React Application
 *
 * This file initializes the React application and renders the root App component
 * into the DOM element with id='root' (defined in public/index.html)
 */

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
