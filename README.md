# ☀️ React Native Weather App

A modern, elegant weather application built with React Native and Expo that provides real-time weather information for cities across Sri Lanka. Get current temperature, wind speed, sunrise/sunset times, and detailed weather conditions with beautiful emoji-based weather icons.

## ✨ Features

- 🌍 **Multi-City Support** - Browse weather data for 37+ cities across Sri Lanka
- 🌡️ **Real-Time Weather Data** - Current temperature, wind speed, and weather conditions
- 🌅 **Sunrise & Sunset Times** - Daily astronomical data
- 🎨 **Intuitive UI** - Clean, modern interface with emoji weather icons
- 📱 **Cross-Platform** - Works on iOS, Android, and Web
- ⚡ **Fast & Responsive** - Optimized performance with React Native
- 🌓 **Theme Support** - Light and dark mode compatibility

## 🛠️ Technologies Used

- **React Native** (0.81.5) - Mobile app framework
- **Expo** (~54.0.30) - Development platform
- **TypeScript** (~5.9.2) - Type-safe code
- **Expo Router** (~6.0.21) - File-based navigation
- **Axios** (^1.13.2) - HTTP client for API requests
- **React Native Picker** (^2.11.4) - Native picker component
- **Open-Meteo API** - Free weather data service

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/go) app on your mobile device (for testing)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ImalkaDilakshan99/React-Native-Weather-App.git
   cd React-Native-Weather-App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   npx expo start
   ```

4. **Run on your device**
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - Or press `a` for Android emulator
   - Or press `i` for iOS simulator
   - Or press `w` for web browser

## 📱 Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run in web browser
- `npm run lint` - Run ESLint for code quality

## 📂 Project Structure

```
weather-app/
├── app/
│   ├── _layout.tsx          # Root layout with navigation
│   └── index.tsx            # Main weather screen
├── components/
│   └── ui/
│       ├── CityPicker.tsx   # City selection dropdown
│       └── WeatherDetails.tsx # Weather information display
├── utils/
│   ├── constants.ts         # City coordinates & weather codes
│   └── types.ts             # TypeScript type definitions
├── hooks/
│   └── use-color-scheme.ts  # Theme detection hook
├── assets/
│   └── images/              # App icons and images
├── app.json                 # Expo configuration
├── package.json             # Dependencies
└── tsconfig.json            # TypeScript configuration
```

## 🌐 API Reference

This app uses the [Open-Meteo API](https://open-meteo.com/) - a free, open-source weather API that requires no authentication.

**Endpoint Used:**
```
https://api.open-meteo.com/v1/forecast
```

**Parameters:**
- `latitude` - Geographic coordinate
- `longitude` - Geographic coordinate
- `current_weather=true` - Include current weather data
- `daily=sunrise,sunset` - Include daily astronomical data
- `timezone=Asia/Colombo` - Local timezone

## 🏙️ Supported Cities

The app includes weather data for major Sri Lankan cities including:
- Colombo, Kandy, Jaffna, Galle, Trincomalee
- Batticaloa, Anuradhapura, Nuwara Eliya, Negombo
- Ratnapura, Matara, Polonnaruwa, Badulla
- And 25+ more cities

## 🎨 Weather Conditions

The app displays various weather conditions with emoji icons:
- ☀️ Clear sky
- 🌤️ Mainly clear
- ⛅ Partly cloudy
- ☁️ Overcast
- 🌫️ Fog
- 🌧️ Rain
- ❄️ Snow
- ⛈️ Thunderstorm

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Imalka Dilakshan**
- GitHub: [@ImalkaDilakshan99](https://github.com/ImalkaDilakshan99)

## 🙏 Acknowledgments

- [Open-Meteo](https://open-meteo.com/) for providing free weather data
- [Expo](https://expo.dev/) for the amazing development platform
- [React Native](https://reactnative.dev/) community for excellent documentation

## 📞 Support

If you encounter any issues or have questions:
- Open an [issue](https://github.com/ImalkaDilakshan99/React-Native-Weather-App/issues)
- Star ⭐ this repository if you find it helpful!

---

**Made with ❤️ using React Native & Expo**
