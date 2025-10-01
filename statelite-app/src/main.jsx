import React from "react";
import ReactDOM from "react-dom/client";
import { ClerkProvider } from "@clerk/clerk-react";
import App from "./App.jsx";
import "./index.css";

// Clerk publishable key - directly provided
const clerkPubKey = "";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ClerkProvider
      publishableKey={clerkPubKey}
      signInUrl={"http://localhost:3000/signIn"}
      isSatellite={true}
      domain={"http://localhost:3001"}
    >
      <App />
    </ClerkProvider>
  </React.StrictMode>
);
