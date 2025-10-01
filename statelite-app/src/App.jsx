import {
  SignOutButton,
  SignedOut,
  SignedIn,
} from "@clerk/clerk-react";
import "./App.css";

function App() {
  return (
    <div className="welcome-container">
      <SignedOut>
        <h1>You are logged out</h1>
      </SignedOut>
      <SignedIn>
        <h1>You are signed in!</h1>
        <SignOutButton>
          <button className="sign-out-button">Sign Out</button>
        </SignOutButton>
      </SignedIn>
    </div>
  );
}

export default App;
