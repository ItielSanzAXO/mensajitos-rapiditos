import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    createContext,
    PropsWithChildren,
    useContext,
    useEffect,
    useMemo,
    useState,
} from 'react';
import { useColorScheme as useNativeColorScheme } from 'react-native';

import { APP_CONFIG } from '@/constants/resources';

type AppThemeContextValue = {
  colorScheme: 'light' | 'dark';
  darkModeEnabled: boolean;
  setDarkModeEnabled: (enabled: boolean) => void;
  username: string;
  setUsername: (value: string) => void;
};

const AppThemeContext = createContext<AppThemeContextValue | undefined>(undefined);

export function AppThemeProvider({ children }: PropsWithChildren) {
  const nativeScheme = useNativeColorScheme();
  const [darkModeEnabled, setDarkModeEnabled] = useState(nativeScheme === 'dark');
  const [username, setUsername] = useState(APP_CONFIG.demoUserName);
  const [hasLoadedPreference, setHasLoadedPreference] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadPreference = async () => {
      try {
        const stored = await AsyncStorage.getItem(APP_CONFIG.themeStorageKey);
        if (mounted && stored != null) {
          setDarkModeEnabled(stored === 'true');
        }

        const storedUsername = await AsyncStorage.getItem(APP_CONFIG.userNameStorageKey);
        if (mounted && storedUsername) {
          setUsername(storedUsername);
        }
      } finally {
        if (mounted) {
          setHasLoadedPreference(true);
        }
      }
    };

    loadPreference();

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hasLoadedPreference) {
      return;
    }

    AsyncStorage.setItem(APP_CONFIG.themeStorageKey, String(darkModeEnabled)).catch(() => {
      // A persistence error should not block the app.
    });

    AsyncStorage.setItem(APP_CONFIG.userNameStorageKey, username).catch(() => {
      // A persistence error should not block the app.
    });
  }, [darkModeEnabled, hasLoadedPreference, username]);

  const value = useMemo<AppThemeContextValue>(
    () => ({
      colorScheme: darkModeEnabled ? 'dark' : 'light',
      darkModeEnabled,
      setDarkModeEnabled,
      username,
      setUsername,
    }),
    [darkModeEnabled, username]
  );

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
}

export function useAppTheme() {
  const context = useContext(AppThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used inside AppThemeProvider');
  }
  return context;
}

export function useAppThemeContextOptional() {
  return useContext(AppThemeContext);
}
