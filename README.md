# AlbumApp

A white-labeled mobile application for browsing Jack Johnson albums, built with React Native.

## Features
- **Dashboard**: List of albums with thumbnails.
- **Details**: Detailed view of album information.
- **Offline Mode**: Caches album data for offline access.
- **White Label**: Configurable theme and constants.
- **Responsive**: Supports Phone and Tablet layouts.

## Getting Started

### Prerequisites
- Node.js > 18
- React Native CLI
- iOS: Xcode & CocoaPods
- Android: Android Studio

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. iOS Setup:
   ```bash
   cd ios && pod install && cd ..
   ```

### Running the App
- **Android**:
  ```bash
  npm run android
  ```
- **iOS**:
  ```bash
  npm run ios
  ```

## 3rd Party Frameworks Utilized

| Framework | Usage | Pros | Cons | Alternative |
|-----------|-------|------|------|-------------|
| **React Navigation** | App Routing | Standard, highly customizable, large community. | Can be complex for deep linking or nested stacks. | React Native Navigation (Wix) |
| **Styled Components** | Styling | Component-scoped styles, theming support, dynamic props. | Runtime overhead compared to StyleSheet. | Emotion, Restyle, StyleSheet |
| **Axios** | Networking | API consistency, interceptors, automatic transforms. | Larger bundle size than fetch. | Fetch API, React Query (built-in) |
| **Async Storage** | Persistence | Simple key-value storage, supports offline cache. | Async only, strict size limits (6MB default on Android). | MMKV, Realm, SQLite |
| **NetInfo** | offline detection | Reliable connection state monitoring. | - | - |

## Solution Approach
- **Architecture**: Modular structure (`screens`, `components`, `services`, `config`) to separate concerns.
- **White Labeling**: Centralized `theme.ts` allows easy branding swaps without touching components.
- **Offline Strategy**:
  - `NetInfo` checks connectivity.
  - If online, data is fetched from API and saved to `AsyncStorage`.
  - If offline or API fails, data is loaded from `AsyncStorage`.
- **Responsive Design**: Uses logical pixel units and Flexbox. Dashboard implementation switches column count based on screen width for Tablet support.

## Testing
Unit tests are implemented using Jest.
Run tests:
```bash
npm test
```
# task
