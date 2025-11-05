/**
 * Custom hook that returns the current color scheme from ThemeContext
 * This overrides the system color scheme with user preference
 */
import { useThemeContext } from '@contexts/theme'

export function useColorScheme() {
	const { theme } = useThemeContext()
	return theme
}
