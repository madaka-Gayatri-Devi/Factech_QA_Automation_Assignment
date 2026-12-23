# Task 2: Mobile App Automation (Appium + WebdriverIO + TypeScript + POM)

Cross-platform Mobile UI automation framework for the public **SauceLabs Swag Labs Sample Mobile App** (`https://github.com/saucelabs/sample-app-mobile/releases`) built with **Appium 2**, **WebdriverIO v9**, **TypeScript**, **Mocha**, and the **Page Object Model (POM)**.

> **Execution Status Note:** This framework is complete, type-checked, and configured for both **Android (UiAutomator2)** and **iOS (XCUITest)**. Tests have **not** been executed in this environment because no physical mobile device, Android Emulator, iOS Simulator (macOS/Xcode), or local Appium server with the app binary is attached. Follow the setup steps below to execute on your local machine or cloud device farm (e.g., Sauce Labs, BrowserStack).

## Folder Structure

```text
Mobile_App_Automation/
├── config/
│   ├── env.config.ts           # Environment-driven platform, server, and app config
│   ├── android.capabilities.ts # UiAutomator2 capabilities
│   └── ios.capabilities.ts     # XCUITest capabilities
├── pages/
│   ├── BasePage.ts             # Shared waits, taps, typing, keyboard helpers
│   ├── LoginPage.ts            # Login screen (accessibility IDs)
│   ├── ProductsPage.ts         # Product listing, add to cart, badge count
│   └── CartPage.ts             # Cart content, product verification, item count
├── tests/
│   ├── app-launch.spec.ts      # MOB-001
│   ├── login.spec.ts           # MOB-002 to MOB-003
│   ├── products.spec.ts        # MOB-004 to MOB-005
│   └── cart.spec.ts            # MOB-006
├── test-data/
│   └── mobileTestData.ts       # Credentials, messages, and sample product data
├── utils/
│   └── mobileHelpers.ts        # Cross-platform locators and app reset helpers
├── .env.example
├── wdio.conf.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Covered Scenarios

| ID | Spec File | Scenario |
| :--- | :--- | :--- |
| MOB-001 | `app-launch.spec.ts` | Verify app launches and login screen is displayed |
| MOB-002 | `login.spec.ts` | Verify valid login navigates to Products screen |
| MOB-003 | `login.spec.ts` | Verify invalid login displays error message |
| MOB-004 | `products.spec.ts` | Verify products are displayed after login |
| MOB-005 | `products.spec.ts` | Verify adding a product updates cart badge count |
| MOB-006 | `cart.spec.ts` | Verify cart displays product details and item count |

## Prerequisites & Setup

### 1. Install Project Dependencies

```bash
cd Mobile_App_Automation
npm install
```

### 2. Install Appium 2 & Platform Drivers

```bash
npm install -g appium
appium driver install uiautomator2   # Android
appium driver install xcuitest       # iOS (macOS only)
```

Verify your environment with Appium Doctor:

```bash
npm install -g @appium/doctor
npx appium-doctor --android
npx appium-doctor --ios   # macOS only
```

### 3. Download the Sample Mobile App

Download the latest release binaries from the official SauceLabs repository:
- https://github.com/saucelabs/sample-app-mobile/releases

Place them in `Mobile_App_Automation/apps/` (ignored by `.gitignore`):
- Android: `Android.SauceLabs.Mobile.Sample.app.2.7.1.apk`
- iOS Simulator: `iOS.Simulator.SauceLabs.Mobile.Sample.app.2.7.1.app`

### 4. Configure Environment Variables

Copy `.env.example` to `.env` and update device names, platform versions, and app paths to match your emulator/simulator:

```bash
cp .env.example .env
```

### 5. Start Emulator / Simulator

- **Android**: Open Android Studio > Device Manager > start an AVD, and confirm it appears in `adb devices`.
- **iOS (macOS)**: Open Xcode > Open Developer Tool > Simulator, and confirm via `xcrun simctl list devices booted`.

### 6. Start Appium Server

```bash
npm run appium:start
```

*(Alternatively, set `START_APPIUM_SERVICE=true` in `.env` so WebdriverIO manages Appium automatically.)*

## Execution Commands

```bash
# Type-check TypeScript without a device
npm run typecheck

# Run full Android test suite
npm run test:android

# Run individual Android specs
npm run test:android:launch
npm run test:android:login
npm run test:android:products
npm run test:android:cart

# Run full iOS test suite (macOS + Xcode required)
npm run test:ios

# Run single iOS spec
npm run test:ios:login
```

## Troubleshooting

- **`Could not find a connected Android device`**: Start your AVD and verify with `adb devices`.
- **`Neither ANDROID_HOME nor ANDROID_SDK_ROOT environment variable was exported`**: Set `ANDROID_HOME` to your Android SDK folder and add `platform-tools` to `PATH`.
- **`XCUITest driver requires macOS`**: iOS automation can only run locally on macOS with Xcode; on Windows/Linux, use a cloud provider or run Android locally.
- **App path not found**: Verify `ANDROID_APP_PATH` / `IOS_APP_PATH` in `.env` points to the downloaded APK/APP file.
- **Port 4723 in use**: Update `APPIUM_PORT` in `.env` and start Appium with `appium --port <new-port> --base-path /`.
