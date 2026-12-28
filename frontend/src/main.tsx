import { BASE_URL } from "./api";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {BASE_URL ? <App /> : (
      <main role="alert">
        <h1>Dashboard API unavailable</h1>
        <p>Set VITE_API_BASE_URL to the HTTPS backend URL and rebuild the dashboard.</p>
      </main>
    )}
  </React.StrictMode>
);
