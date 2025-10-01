import { SignIn } from "@clerk/clerk-react";
import "./App.css";

function SignInPage() {
  return (
    <div className="auth-container">
      <SignIn />
    </div>
  );
}

export default SignInPage;
