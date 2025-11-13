import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar'; // adjust top bar with battery/time
import { StyleSheet, View } from 'react-native';
import 'react-native-reanimated';
import NetworkComponent from '../components/NetworkComponent';

import { SkillsProvider } from '../context/skillsContext';

import AuthProvider from '../context/AuthContext';


export default function RootLayout() {
  const [loaded] = useFonts({
    JosefinSans: require('../assets/fonts/JosefinSans-VariableFont_wght.ttf'),
  });

  // Pauses rendering your app’s UI until your custom fonts are fully loaded 
  // so users see the right font immediately and avoid ugly font flashes.
  if (!loaded) {
    return null;
  }
  
  return (
     <AuthProvider>

        <SkillsProvider>

    <View style={styles.container}>
      <NetworkComponent />
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="newSkill" options={{ headerShown: false }} />
        <Stack.Screen name="editSkill" options={{ headerShown: false }} />
        <Stack.Screen name="focus" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
        <Stack.Screen name="Settings" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </View>

        </SkillsProvider>
    </AuthProvider>


  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040726', // 🎨 replace with your custom background color
  },
});
