# React Native and Expo Guidelines

- **Styling System Parity**: Inspect existing project style setup first (NativeWind `className` Tailwind utilities vs. typed `StyleSheet.create` vs. Uniwind) and match it strictly without mixing competing styling engines in one screen.
- **Safe Areas & Navigation**: Wrap top-level routes cleanly with `SafeAreaView` / `useSafeAreaInsets` and Expo Router native stack/tab headers rather than manual top margin magic numbers.
- **UI-Thread Animations**: Drive interactive sheets, swipe cards, and scroll-linked headers with `react-native-reanimated` (`useSharedValue`, `useAnimatedStyle`) and `react-native-gesture-handler`, keeping animations off the JS bridge at 60/120fps.
- **Haptics & Keyboard**: Use `expo-haptics` only on verified tactile transitions and wrap form screens in `KeyboardAvoidingView` / keyboard-aware scroll containers with `keyboardDismissMode="interactive"`.
- **Optional External Screen Generation (Sleek)**: When `SLEEK_API_KEY` is configured and the user asks to design screens via Sleek before native conversion, capture both a phone-viewport **user shot** for review and a `fullHeight: true` **review shot** per component, then convert cleanly to idiomatic React Native components while preserving project tokens and navigation. Never block local Expo/React Native work when Sleek is not configured.
