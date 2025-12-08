# BookBuddies

BookBuddies is a cross-platform mobile application designed for book enthusiasts to track their reading journey, manage their personal library, and connect with others through book clubs. Built with Expo and React Native, it offers a seamless experience on both iOS and Android.

## Features

- **Personal Library Management**: Keep track of books you have read, are currently reading, or want to read.
- **Book Clubs**: Join or create book clubs to discuss your favorite reads with friends.
- **Reading Progress**: Log your reading sessions and track your progress over time.
- **Social Interaction**: Connect with other readers and share your thoughts on books.
- **User Profiles**: Customize your profile and view your reading statistics.

## Tech Stack

BookBuddies leverages a modern stack to deliver a performant and responsive user experience:

- **Framework**: [Expo](https://expo.dev/) (React Native)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Styling**: [NativeWind](https://www.nativewind.dev/) (Tailwind CSS for React Native)
- **Backend**: [Supabase](https://supabase.com/) (Database & Authentication)
- **UI Components**: 
  - [Lucide React Native](https://lucide.dev/) for icons
  - [Radix UI](https://www.radix-ui.com/) primitives (Web compatibility)

## Getting Started

To run the project locally, follow these steps:

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Start the Server**:
    ```bash
    npm run dev
    # or
    npx expo start
    ```

3.  **Run on a Device/Emulator**:
    -   Scan the QR code with your phone (using Expo Go).
    -   Press `a` to run on Android Emulator.
    -   Press `i` to run on iOS Simulator.

## Scripts

- `npm run dev`: Starts the development server.
- `npm run android`: Runs the app on Android.
- `npm run ios`: Runs the app on iOS.
- `npm run build:web`: Exports the app for the web.
- `npm run lint`: Lints the codebase.
