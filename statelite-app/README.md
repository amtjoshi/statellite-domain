# Statelite App

This is the statelite app that runs on port 3001 and handles authentication through the primary app.

## Setup Instructions

1. **Download Node.js 18 version**
   nvm install 18

2. **Add Clerk Public Key in main.jsx**
   - Open `src/main.jsx`
   - Use the same Clerk publishable key as the primary app
   - Replace the `clerkPubKey` variable with your actual Clerk publishable key
   - Example: `const clerkPubKey = "pk_test_your_key_here"`

3. **Install dependencies**
   npm i

4. **Run the development server**
   npm run dev

The app will be available at `http://localhost:3001`

## About

This statelite app displays authentication status ("You are signed in!" or "You are logged out") and redirects users to the primary app for authentication. It's configured as a Clerk statelite app for the statelite domain.