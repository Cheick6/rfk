import '../global.css';
import '../theme/motion';

import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Header } from '@/components/layout/Header';
import { SkipLink } from '@/components/layout/SkipLink';
import { useScrollToTopOnNavigation } from '@/hooks/useScrollToTopOnNavigation';

// Garde l'écran de démarrage natif jusqu'au chargement des polices.
void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    BarlowCondensed_600SemiBold: require('@/assets/fonts/BarlowCondensed_600SemiBold.ttf'),
    Manrope_400Regular: require('@/assets/fonts/Manrope_400Regular.ttf'),
    Manrope_600SemiBold: require('@/assets/fonts/Manrope_600SemiBold.ttf'),
    Manrope_700Bold: require('@/assets/fonts/Manrope_700Bold.ttf'),
  });
  useScrollToTopOnNavigation();

  const isReady = fontsLoaded || fontError !== null || Platform.OS === 'web';
  useEffect(() => {
    if (isReady) void SplashScreen.hideAsync();
  }, [isReady]);

  // Sur le web, le texte s'affiche tout de suite avec une police de secours.
  if (!isReady) return null;

  return (
    <SafeAreaProvider>
      <View className="min-h-screen flex-1 bg-background">
        <StatusBar style="light" />
        <SkipLink />
        <Header />
        <Slot />
      </View>
    </SafeAreaProvider>
  );
}
