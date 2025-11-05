import { Tabs } from 'expo-router'

import { ProtectedProvider } from '@/src/providers/protected'
import { TabBarIcon } from '@components/navigation/TabBarIcon'
import { Colors } from '@constants/Colors'
import { useColorScheme } from '@hooks/useColorScheme'

export default function TabLayout() {
	const colorScheme = useColorScheme()

	return (
		<ProtectedProvider>
			<Tabs
				screenOptions={{
					tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
					headerShown: false,
				}}>
				<Tabs.Screen
					name='index'
					options={{
						title: 'QuizArena',
						tabBarIcon: ({ color, focused }) => (
							<TabBarIcon name={focused ? 'trophy' : 'trophy-outline'} color={color} />
						),
					}}
				/>
				<Tabs.Screen
					name='explore'
					options={{
						title: 'Explore',
						tabBarIcon: ({ color, focused }) => (
							<TabBarIcon name={focused ? 'code-slash' : 'code-slash-outline'} color={color} />
						),
					}}
				/>
			</Tabs>
		</ProtectedProvider>
	)
}
