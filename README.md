# Still - A Calm Productivity Workspace

A minimal, offline-first productivity app built with React, TypeScript, and Firebase.

## Features

- ✨ **Infinite Canvas** - Organize notes, tasks, and reminders on a free-form canvas
- 🔐 **User Authentication** - Secure login with email/password or Google Sign-In
- ☁️ **Cloud Sync** - All data safely stored in Firebase Firestore
- 📱 **Offline Support** - Works offline with local persistence
- 🎨 **Beautiful UI** - Clean, minimal interface focused on calm productivity

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Firebase

**Important:** You need to configure Firebase before running the app.

1. See [SETUP_QUICK_START.md](./SETUP_QUICK_START.md) for a quick guide
2. See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) for detailed instructions

**Quick steps:**
- Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
- Enable Email/Password and Google authentication
- Create a Firestore database
- Copy your Firebase config to a `.env` file (see `.env.example` format)
- Deploy Firestore security rules from `firestore.rules`

### 3. Run the App

```bash
npm run dev
```

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Firebase** - Authentication & Firestore database
- **Framer Motion** - Animations
- **IndexedDB** - Offline storage

## Project Structure

```
src/
├── components/     # React components
│   ├── auth/      # Authentication components
│   ├── canvas/    # Canvas and drag functionality
│   ├── items/     # Note, Task, Reminder cards
│   └── ui/        # UI components
├── context/        # React context (AuthContext)
├── hooks/          # Custom React hooks
└── lib/            # Utilities, Firebase config, types
```

## Development

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
