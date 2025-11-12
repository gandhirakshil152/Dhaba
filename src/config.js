// src/config.js
// Default mock json-server runs on http://localhost:4001
// If you want to use your Express backend, set REACT_APP_API_BASE in .env to http://localhost:4000
export const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:4001";
