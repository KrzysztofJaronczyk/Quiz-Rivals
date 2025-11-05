import { theme } from '@theme/.'
import { setBackgroundColorAsync } from 'expo-system-ui'
import { useEffect } from 'react'
import { I18nextProvider } from 'react-i18next'
import { StatusBar as NativeStatusBar } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { RootSiblingParent } from 'react-native-root-siblings'
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from 'react-native-safe-area-context'
import { Provider } from 'react-redux'
import { SessionProvider } from '../contexts/session'
import { ThemeProvider, useThemeContext } from '../contexts/theme'
import { store } from '../store'
import i18n from '../utils/i18n'
import { RQProvider } from './react-query'

export function Providers({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { theme: currentTheme } = useThemeContext()
  const barStyle = currentTheme === 'dark' ? 'light' : 'dark'

  // Keep the root view background color in sync with the current theme
  useEffect(() => {
    setBackgroundColorAsync(
      currentTheme === 'dark'
        ? theme.colors.dark.background
        : theme.colors.light.background
    )
    setTimeout(() => {
      NativeStatusBar.setBarStyle(`${barStyle}-content`)
    }, 0)
  }, [currentTheme, barStyle])

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SessionProvider>
          <RQProvider>
            <Provider store={store}>
              <ThemeProvider>
                <RootSiblingParent>
                  <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
                </RootSiblingParent>
              </ThemeProvider>
            </Provider>
          </RQProvider>
        </SessionProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  )
}
