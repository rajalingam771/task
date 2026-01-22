# Album App 🎵

Hi there! This is a mobile application built to browse Jack Johnson's albums. It's designed to be a solid foundation for a white-label product, meaning you can easily rebrand it (change colors, fonts, etc.) without rewriting the code.

I built this using **React Native CLI** and **TypeScript** to ensure it's robust, type-safe, and runs smoothly on both iOS and Android.

## What's Inside?

Here are the main things this app can do:

-   **Dashboard (Home)**: Shows a grid of albums. If you're on a phone, it's a single column list. If you flip to a tablet (or landscape mode), it automatically adjusts to a grid layout to use the extra space.
-   **Album Details**: Tap on any album to see the nitty-gritty details like the genre, price, and release date.
-   **Offline Support**: This is a key feature. I know networks can be flaky, so the app caches data. If you lose internet connection, it will seamlessly load the albums from local storage so you're not staring at a blank screen.
-   **White Label Ready**: All the styling is centralized in a theme file. Want to change the app from "Dark Mode" to "Neon Blue"? You just update one file (`src/config/theme.ts`).

---

## How to Run It

First, make sure you have your environment set up for React Native (Node.js, JDK, Android Studio/Xcode).

1.  **Clone the repo** and hop into the folder:
    ```bash
    git clone https://github.com/rajalingam771/task.git
    cd AlbumApp
    ```

2.  **Install the dependencies**:
    ```bash
    npm install
    ```
    *(If you're on a Mac using iOS, don't forget to run `cd ios && pod install && cd ..`)*

3.  **Fire it up!**
    -   For **Android**:
        ```bash
        npm run android
        ```
    -   For **iOS**:
        ```bash
        npm run ios
        ```

---

## The Tech Stack (and why I chose it)

I didn't just pick random libraries; here's the thought process behind the main tools:

### 1. Navigation: **React Navigation**
This is the industry standard for routing in React Native.
-   **Why?** It's extremely customizable and has a huge community.
-   **Trade-off:** Deep linking can sometimes get a bit complex, but for this app's flow (Dashboard -> Details), it's perfect.
-   *Alternative: React Native Navigation (Wix)*.

### 2. Styling: **Styled Components**
I love writing CSS-in-JS.
-   **Why?** It keeps component logic and styles together. It also makes implementing the "White Label" theming super easy because update the theme props dynamically.
-   **Trade-off:** It adds a tiny bit of runtime overhead over using a plain `StyleSheet`, but the developer experience and code readability are worth it.
-   *Alternative: Emotion or NativeBase*.

### 3. Networking: **Axios**
For fetching data from the iTunes API.
-   **Why?** It handles JSON transformation automatically and has great error handling out of the box.
-   **Trade-off:** It's slightly larger than the built-in `fetch` API.
-   *Alternative: Fetch API or React Query*.

### 4. Offline Storage: **Async Storage**
-   **Why?** It's the simplest way to store key-value pairs (like our JSON response) on the device.
-   **Trade-off:** It has storage limits (usually ~6MB on Android), but that's plenty for a list of albums.
-   *Alternative: MMKV (faster) or Realm (database).*

---

## How It Works (Under the Hood)

**Architecture**
I organized the code into folders like `screens`, `components`, and `services` to keep things tidy.
-   **API & Offline Logic**: There's a comprehensive service (`src/services/api.ts`) that handles the data fetching. It uses `NetInfo` to check if you have internet.
    -   **Online?** It fetches fresh data from iTunes and saves a copy locally.
    -   **Offline?** It pulls the data from that local copy.

**Responsiveness**
The `DashboardScreen` checks the screen width. If it detects a larger screen (like a tablet), it switches the list to a 2-column grid.

## Testing

I wrote unit tests using **Jest** to make sure the critical parts (like the offline logic) actually work.

Run the tests with:
```bash
npm test
```

Enjoy exploring the app! 🚀
