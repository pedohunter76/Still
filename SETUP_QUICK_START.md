# Quick Start - Firebase Setup

## 1. Get Firebase Config

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create/select a project
3. Add a web app and copy the config values

## 2. Create `.env` file

Create a `.env` file in the project root with:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

## 3. Enable Authentication

In Firebase Console → Authentication → Sign-in method:
- ✅ Enable **Email/Password**
- ✅ Enable **Google**

## 4. Set Up Firestore

1. Firebase Console → Firestore Database → Create database
2. Start in production mode
3. Copy `firestore.rules` content to Firebase Console → Rules → Publish

## 5. Run the App

```bash
npm install
npm run dev
```

See `FIREBASE_SETUP.md` for detailed instructions.

