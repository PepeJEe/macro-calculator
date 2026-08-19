# Macro Calculator

A cross-platform **macro and calorie calculator** built with **React Native, Expo, and TypeScript**.

The application allows users to create a basic nutrition profile using their weight, height, age, gender, activity level, and fitness goal. It then calculates an estimated daily calorie target based on **BMR, activity level, and the selected goal**. The project also includes a calorie-intake visualization and a camera-based food photo workflow.

## ✨ Features

* **Personal nutrition profile**

  * Weight
  * Height
  * Age
  * Gender
  * Activity level
  * Fitness goal

* **Calorie target calculation**

  * Calculates BMR using the Mifflin–St Jeor equation
  * Estimates TDEE using an activity multiplier
  * Adjusts the target for:

    * Cutting
    * Maintaining weight
    * Bulking

* **Calorie visualization (Not implemented yet)**

  * Interactive calorie-intake line chart
  * Animated and curved chart rendering
  * Focusable data points

* **Camera integration**

  * Accesses the device camera using Expo Camera
  * Supports front/back camera switching
  * Captures food photos
  * Uploads captured images to a backend endpoint

* **Cross-platform development**

  * Android
  * iOS

## 🛠️ Tech Stack

| Technology                     | Purpose                                 |
| ------------------------------ | --------------------------------------- |
| **React Native**               | Cross-platform mobile UI                |
| **Expo**                       | Development and native platform tooling |
| **TypeScript**                 | Type-safe application development       |
| **Expo Router**                | File-based application navigation       |
| **React Native Gifted Charts** | Calorie data visualization              |
| **Expo Camera**                | Camera access and image capture         |
| **React Native Reanimated**    | Animations and UI interactions          |

The project currently uses Expo 57, React Native 0.86, React 19, and TypeScript.

## 📱 Application Structure

The application is organized around several screens and modules:

```text
src/
└── app/
    ├── _layout.tsx
    ├── index.tsx
    ├── main.tsx
    ├── profile.tsx
    ├── photo.tsx
    ├── calorieChart.tsx
    └── calculateMacros.ts
```

### Profile

The profile screen collects the information required for the calorie calculation. Users can select their activity level and fitness goal and enter their physical information.

### Calorie Calculation

The calculation module uses the following general flow:

```text
User Profile
     │
     ▼
BMR Calculation
     │
     ▼
Activity Multiplier
     │
     ▼
TDEE
     │
     ▼
Goal Adjustment
     │
     ▼
Daily Calorie Target
```

The current activity multipliers are:

| Activity    | Multiplier |
| ----------- | ---------: |
| Low         |       1.20 |
| Light       |      1.375 |
| Moderate    |       1.55 |
| Active      |      1.725 |
| Very Active |       1.90 |

The calorie target is then adjusted according to the selected goal:

| Goal     | Adjustment |
| -------- | ---------: |
| Cut      |     × 0.85 |
| Maintain |     × 1.00 |
| Bulk     |     × 1.20 |

These calculations are implemented in `calculateMacros.ts`.

## 📊 Calorie Tracking

The application includes a calorie-intake chart implemented with `react-native-gifted-charts`.

The chart supports animated rendering, curved lines, and interactive data-point focus.

This provides a foundation for displaying daily meal and calorie information in a more visual format.

## 📷 Food Photo Workflow

The camera screen uses Expo Camera to capture images directly from the device.

The workflow is:

```text
Open Camera
    │
    ▼
Grant Camera Permission
    │
    ▼
Capture Food Photo
    │
    ▼
Create Multipart Form Data
    │
    ▼
Upload Image
    │
    ▼
Backend Processing
```

The current implementation sends captured images to the project's backend upload endpoint using a `POST` request.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

* [Node.js](https://nodejs.org/)
* npm
* Expo-compatible development environment
* Android Studio for Android development, if required
* Xcode for iOS development, if required

### Installation

Clone the repository:

```bash
git clone https://github.com/PepeJEe/macro-calculator.git
cd macro-calculator
```

Install dependencies:

```bash
npm install
```

### Start the development server

```bash
npx expo start
```

Expo will provide options for running the application on an Android emulator, iOS simulator, Expo Go, or the web.

### Run on Android

```bash
npm run android
```

### Run on iOS

```bash
npm run ios
```

### Run on Web

```bash
npm run web
```

### Lint

```bash
npm run lint
```

## 🧩 Project Architecture

The application uses **Expo Router's file-based routing**, allowing screens to be represented directly by files within `src/app`.

The root layout defines the application's navigation stack and provides a persistent header with access to the user profile.

This keeps navigation and individual screens relatively separated:

```text
Navigation
    │
    ├── Profile
    │     └── User information
    │
    ├── Camera
    │     └── Food image capture
    │
    └── Calorie Chart
          └── Intake visualization
```

## 🔮 Future Improvements

The project provides the foundation for a more complete nutrition-tracking application. Potential improvements include:

* [ ] Calculate and display protein, carbohydrate, and fat targets
* [ ] Persist user profiles locally
* [ ] Add meal and food logging
* [ ] Connect food photos to nutritional analysis
* [ ] Display daily and weekly calorie history
* [ ] Add macronutrient charts
* [ ] Improve input validation and error handling
* [ ] Add authentication and cloud synchronization
* [ ] Replace hard-coded calorie chart data with stored user data
* [ ] Add automated tests for nutritional calculations
* [ ] Add production builds for Android and iOS

## 📁 Development

The project uses TypeScript throughout the application and keeps the main calculation logic separated from the UI.

For example, the nutrition calculation is exposed as a reusable function:

```typescript
calculateBMR(profile)
```

This separation makes the calculation logic easier to test and extend independently from the React Native components.

## ⚠️ Disclaimer

This application is intended for **educational and informational purposes**.

Calorie and macro calculations are estimates and should not be treated as medical advice or as an exact representation of an individual's nutritional requirements.

## 📄 License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for details.

## 👤 Author

**Perttu Vierimaa**

GitHub: [@PepeJEe](https://github.com/PepeJEe)

---

Built with **React Native + Expo + TypeScript**.
