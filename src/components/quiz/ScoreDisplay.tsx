/**
 * Quiz Rivals - ScoreDisplay Component
 * Wyświetlanie wyniku gracza z animacją
 */

import { Ionicons } from '@expo/vector-icons'
import { useEffect } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated'

import { ThemedText } from '@components/ThemedText'
import { QuizArenaColors } from '@constants/Colors'

interface ScoreDisplayProps {
	score: number
	maxScore?: number
	label?: string
	showPercentage?: boolean
	size?: 'small' | 'medium' | 'large'
	colorScheme: 'light' | 'dark'
	animated?: boolean
}

export function ScoreDisplay({
	score,
	maxScore,
	label = 'Score',
	showPercentage = false,
	size = 'medium',
	colorScheme,
	animated = true,
}: ScoreDisplayProps) {
	const colors = QuizArenaColors[colorScheme]

	// Animation values
	const scale = useSharedValue(0)
	const opacity = useSharedValue(0)

	// biome-ignore lint/correctness/useExhaustiveDependencies: scale and opacity are Reanimated shared values
	useEffect(() => {
		if (animated) {
			scale.value = withSpring(1, {
				damping: 12,
				stiffness: 100,
			})
			opacity.value = withTiming(1, { duration: 400 })
		} else {
			scale.value = 1
			opacity.value = 1
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [animated])

	const animatedStyle = useAnimatedStyle(() => {
		return {
			transform: [{ scale: scale.value }],
			opacity: opacity.value,
		}
	})

	// Calculate percentage if maxScore provided
	const percentage = maxScore ? Math.round((score / maxScore) * 100) : null

	// Get color based on percentage or score
	const getScoreColor = () => {
		if (percentage !== null) {
			if (percentage >= 80) return colors.success
			if (percentage >= 60) return colors.warning
			return colors.danger
		}
		return colors.primary
	}

	const scoreColor = getScoreColor()

	// Get size styles
	const getSizeStyles = () => {
		switch (size) {
			case 'small':
				return {
					containerSize: 80,
					scoreSize: 24,
					labelSize: 12,
					iconSize: 20,
				}
			case 'medium':
				return {
					containerSize: 120,
					scoreSize: 36,
					labelSize: 14,
					iconSize: 28,
				}
			case 'large':
				return {
					containerSize: 160,
					scoreSize: 48,
					labelSize: 16,
					iconSize: 36,
				}
			default:
				return {
					containerSize: 120,
					scoreSize: 36,
					labelSize: 14,
					iconSize: 28,
				}
		}
	}

	const sizeStyles = getSizeStyles()

	return (
		<Animated.View style={[styles.container, animatedStyle]}>
			{/* Score Circle */}
			<View
				style={[
					styles.circle,
					{
						width: sizeStyles.containerSize,
						height: sizeStyles.containerSize,
						borderRadius: sizeStyles.containerSize / 2,
						backgroundColor: colors.card,
						borderColor: scoreColor,
					},
				]}>
				{/* Trophy Icon */}
				<View style={[styles.iconContainer, { backgroundColor: scoreColor }]}>
					<Ionicons name='trophy' size={sizeStyles.iconSize} color={colors.buttonText} />
				</View>

				{/* Score */}
				<ThemedText
					style={[
						styles.score,
						{
							color: scoreColor,
							fontSize: sizeStyles.scoreSize,
						},
					]}
					type='title'>
					{score}
				</ThemedText>

				{/* Max Score or Percentage */}
				{maxScore && (
					<ThemedText
						style={[
							styles.maxScore,
							{
								color: colors.textSecondary,
								fontSize: sizeStyles.labelSize,
							},
						]}>
						/ {maxScore}
					</ThemedText>
				)}

				{showPercentage && percentage !== null && (
					<ThemedText
						style={[
							styles.percentage,
							{
								color: scoreColor,
								fontSize: sizeStyles.labelSize,
							},
						]}
						type='defaultSemiBold'>
						{percentage}%
					</ThemedText>
				)}
			</View>

			{/* Label */}
			<ThemedText
				style={[
					styles.label,
					{
						color: colors.textSecondary,
						fontSize: sizeStyles.labelSize,
						marginTop: 12,
					},
				]}
				type='defaultSemiBold'>
				{label}
			</ThemedText>
		</Animated.View>
	)
}

const styles = StyleSheet.create({
	container: {
		alignItems: 'center',
		justifyContent: 'center',
	},
	circle: {
		alignItems: 'center',
		justifyContent: 'center',
		borderWidth: 3,
		// Shadow
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.15,
		shadowRadius: 12,
		elevation: 6,
	},
	iconContainer: {
		position: 'absolute',
		top: -16,
		width: 40,
		height: 40,
		borderRadius: 20,
		alignItems: 'center',
		justifyContent: 'center',
		// Shadow
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.2,
		shadowRadius: 4,
		elevation: 4,
	},
	score: {
		fontWeight: '900',
		marginTop: 8,
	},
	maxScore: {
		fontWeight: '600',
		marginTop: -4,
	},
	percentage: {
		marginTop: 4,
	},
	label: {
		textTransform: 'uppercase',
		letterSpacing: 1,
	},
})
