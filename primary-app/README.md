# Primary App

This is the primary app for statelite domain authentication.

## Setup Instructions

1. **Download Node.js 18 version**
   nvm install 18

2. **Add Clerk Public Key in main.jsx**
   - Open `src/main.jsx`
   - Replace the `clerkPubKey` variable with your actual Clerk publishable key
   - Example: `const clerkPubKey = "pk_test_your_key_here"`

3. **Install dependencies**
   npm i

4. **Run the development server**
   npm run dev

The app will be available at `http://localhost:3000`

## About

This primary app handles authentication for the statelite domain. Users will be redirected here for sign-in and sign-up, then redirected back to the statelite app after authentication.