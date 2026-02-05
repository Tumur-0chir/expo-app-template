// Template app.config.js - UPDATE THESE VALUES FOR YOUR APP
const APP_NAME = 'My App'; // TODO: Change this
const APP_SLUG = 'my-app'; // TODO: Change this
const APP_SCHEME = 'myapp'; // TODO: Change this
const BUNDLE_ID = 'com.yourcompany.myapp'; // TODO: Change this

export default {
  expo: {
    name: APP_NAME,
    slug: APP_SLUG,
    scheme: APP_SCHEME,
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    newArchEnabled: true,
    experiments: {
      tsconfigPaths: true,
    },
    androidStatusBar: {
      backgroundColor: '#ffffff',
      barStyle: 'dark-content',
    },
    plugins: [
      [
        'expo-secure-store',
        {
          configureAndroidBackup: true,
          faceIDPermission: 'Allow $(PRODUCT_NAME) to access your Face ID biometric data.',
        },
      ],
      [
        'expo-image-picker',
        {
          photosPermission: 'The app accesses your photos to let you upload images.',
          cameraPermission: 'The app uses camera to take photos.',
        },
      ],
      [
        'expo-location',
        {
          locationAlwaysAndWhenInUsePermission: 'Allow $(PRODUCT_NAME) to use your location.',
        },
      ],
      [
        'react-native-maps',
        {
          // TODO: Add your Google Maps API keys
          // iosGoogleMapsApiKey: 'YOUR_IOS_API_KEY',
          // androidGoogleMapsApiKey: 'YOUR_ANDROID_API_KEY',
        },
      ],
      [
        'expo-splash-screen',
        {
          backgroundColor: '#ffffff',
          image: './assets/splash-icon.png',
          dark: {
            image: './assets/splash-icon.png',
            backgroundColor: '#1a1a1a',
          },
          imageWidth: 200,
        },
      ],
      [
        'expo-build-properties',
        {
          ios: {
            useFrameworks: 'static',
          },
        },
      ],
    ],
    ios: {
      buildNumber: '1',
      supportsTablet: true,
      bundleIdentifier: BUNDLE_ID,
      infoPlist: {
        NSLocationWhenInUseUsageDescription: `${APP_NAME} needs your location.`,
        NSLocationAlwaysAndWhenInUseUsageDescription: `${APP_NAME} needs your location.`,
        NSCameraUsageDescription: `${APP_NAME} needs camera access.`,
        NSPhotoLibraryUsageDescription: `${APP_NAME} needs photo library access.`,
        NSFaceIDUsageDescription: `${APP_NAME} uses Face ID for secure authentication.`,
      },
    },
    android: {
      versionCode: 1,
      package: BUNDLE_ID,
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#ffffff',
      },
      edgeToEdgeEnabled: true,
      permissions: [
        'android.permission.CAMERA',
        'android.permission.READ_EXTERNAL_STORAGE',
        'android.permission.WRITE_EXTERNAL_STORAGE',
        'android.permission.ACCESS_COARSE_LOCATION',
        'android.permission.ACCESS_FINE_LOCATION',
      ],
    },
    web: {
      favicon: './assets/favicon.png',
    },
    extra: {
      eas: {
        projectId: '', // TODO: Add your EAS project ID
      },
    },
    runtimeVersion: {
      policy: 'appVersion',
    },
    updates: {
      url: '', // TODO: Add your EAS updates URL
    },
    owner: '', // TODO: Add your Expo account username
  },
};
