import React from "react";
import ReactDOM from "react-dom/client";
import './index.css'
import App from './App.jsx'
import analytics from './utils/analytics'

analytics.initGA();
analytics.trackPageView();

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);