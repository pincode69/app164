import { useFonts } from 'expo-font';
import 'react-native-reanimated';
import AppNavigator from './AppNavigator';

export default function RootLayout() {
  const [loaded] = useFonts({
    AfacadRegular: require('../assets/fonts/Afacad-Regular.ttf'),
    AfacadMedium: require('../assets/fonts/Afacad-Medium.ttf'),
    AfacadSemiBold: require('../assets/fonts/Afacad-SemiBold.ttf'),
    AfacadBold: require('../assets/fonts/Afacad-Bold.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <AppNavigator/>
    // <ANDROID_PINUP_MANAGER/>
  );
}
