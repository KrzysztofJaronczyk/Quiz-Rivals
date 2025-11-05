/**
 * Quiz Rivals - CategoryCard Component
 * Karta kategorii quizu z ikoną, nazwą i opisem
 */

import { Ionicons } from '@expo/vector-icons'
import { Pressable, StyleSheet, View } from 'react-native'

import { ThemedText } from '@components/ThemedText'
import { QuizArenaColors } from '@constants/Colors'
import type { QuizCategory } from '../../types/quiz'

interface CategoryCardProps {
	category: QuizCategory
	displayName: string
	icon: keyof typeof Ionicons.glyphMap
	color: string
	description?: string
	colorScheme: 'light' | 'dark'
	onPress: () => void
	quizCount?: number
}

export function CategoryCard({
	displayName,
	icon,
	color,
	description,
	colorScheme,
	onPress,
	quizCount = 0,
}: CategoryCardProps) {
	const colors = QuizArenaColors[colorScheme]

	return (
		<Pressable
			onPress={onPress}
			style={({ pressed }) => [
				styles.container,
				{
					backgroundColor: colors.card,
					borderColor: colors.cardBorder,
					transform: [{ scale: pressed ? 0.98 : 1 }],
				},
			]}>
			{/* Icon Container */}
			<View style={[styles.iconContainer, { backgroundColor: color }]}>
				<Ionicons name={icon} size={32} color='#FFFFFF' />
			</View>

			{/* Content */}
			<View style={styles.content}>
				<ThemedText style={[styles.title, { color: colors.text }]} type='defaultSemiBold'>
					{displayName}
				</ThemedText>

				{description && (
					<ThemedText style={[styles.description, { color: colors.textSecondary }]} numberOfLines={2}>
						{description}
					</ThemedText>
				)}

				{quizCount > 0 && (
					<View style={[styles.badge, { backgroundColor: colors.backgroundTertiary }]}>
						<ThemedText style={[styles.badgeText, { color: colors.textSecondary }]}>{quizCount} quizzes</ThemedText>
					</View>
				)}
			</View>

			{/* Arrow */}
			<Ionicons name='chevron-forward' size={20} color={colors.textTertiary} style={styles.arrow} />
		</Pressable>
	)
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		padding: 16,
		borderRadius: 16,
		borderWidth: 1,
		marginBottom: 12,
		// Shadow
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.08,
		shadowRadius: 8,
		elevation: 3,
	},
	iconContainer: {
		width: 56,
		height: 56,
		borderRadius: 14,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 16,
	},
	content: {
		flex: 1,
	},
	title: {
		fontSize: 18,
		marginBottom: 4,
	},
	description: {
		fontSize: 14,
		lineHeight: 20,
		marginBottom: 8,
	},
	badge: {
		alignSelf: 'flex-start',
		paddingHorizontal: 8,
		paddingVertical: 4,
		borderRadius: 6,
	},
	badgeText: {
		fontSize: 12,
		fontWeight: '600',
	},
	arrow: {
		marginLeft: 8,
	},
})
