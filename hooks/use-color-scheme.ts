import { useColorScheme as useNativeColorScheme } from 'react-native';

import { useAppThemeContextOptional } from '@/providers/app-theme-provider';

export function useColorScheme() {
	const context = useAppThemeContextOptional();
	const nativeScheme = useNativeColorScheme();

	if (context) {
		return context.colorScheme;
	}

	return nativeScheme ?? 'light';
}
