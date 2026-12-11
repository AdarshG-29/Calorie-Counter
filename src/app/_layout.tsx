import { useEffect } from 'react';
import { useColorScheme } from 'react-native';

import Header from '@/components/header/Header';
import { Colors } from '@/constants/theme';
import { pruneOlderThan } from '@/db/foodEntries';
import { migrateDbIfNeeded } from '@/db/schema';
import { APP_TIMEZONE, getLogDate } from '@/utils/dates';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { SpaceGrotesk_600SemiBold, SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk';
import { SpaceMono_400Regular, SpaceMono_700Bold } from '@expo-google-fonts/space-mono';
import dayjs from 'dayjs';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SQLiteDatabase, SQLiteProvider } from 'expo-sqlite';

// Keep the native splash screen visible until fonts are ready,
// so no screen ever renders with unstyled fallback text.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded, fontError] = useFonts({
    SpaceGrotesk_600SemiBold,
    SpaceGrotesk_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    SpaceMono_400Regular,
    SpaceMono_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  const LightNavTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: Colors.light.background,
      card: Colors.light.background,
    },
  };

  const DarkNavTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: Colors.dark.background,
      card: Colors.dark.background,
    },
  };

  async function initDatabase(db: SQLiteDatabase) {
    await migrateDbIfNeeded(db);
    const cutoff = getLogDate(dayjs().tz(APP_TIMEZONE).subtract(30, 'day'));
    await pruneOlderThan(db, cutoff);
  }

  return (
    <SQLiteProvider databaseName="calories.db" onInit={initDatabase}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkNavTheme : LightNavTheme}>
        <Stack screenOptions={{ header: () => <Header /> }} />
      </ThemeProvider>
    </SQLiteProvider>
  );
}
