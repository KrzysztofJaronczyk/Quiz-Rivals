/**
 * Quiz Rivals - TimerDisplay Component
 * Licznik czasu dla quizu z wizualną reprezentacją
 */

import { Ionicons } from '@expo/vector-icons'
import { StyleSheet, View } from 'react-native'
import Animated from 'react-native-reanimated'

import { ThemedText } from '@components/ThemedText'
import { QuizArenaColors } from '@constants/Colors'

interface TimerDisplayProps {
	timeRemaining: number // seconds
	totalTime: number // seconds
	colorScheme: 'light' | 'dark'
	size?: 'small' | 'medium' | 'large'
	showIcon?: boolean
}

export function TimerDisplay({
	timeRemaining,
	totalTime,
	colorScheme,
	size = 'medium',
	showIcon = true,
}: TimerDisplayProps) {
	const colors = QuizArenaColors[colorScheme]

	// Calculate percentage
	const percentage = (timeRemaining / totalTime) * 100

	// Get color based on time remaining
	const getTimerColor = () => {
		if (percentage > 50) return colors.timerHigh
		if (percentage > 25) return colors.timerMedium
		return colors.timerLow
	}

	const timerColor = getTimerColor()

	// Get size styles
	const getSizeStyles = () => {
		switch (size) {
			case 'small':
				return {
					containerWidth: 60,
					containerHeight: 32,
					fontSize: 14,
					iconSize: 16,
				}
			case 'medium':
				return {
					containerWidth: 80,
					containerHeight: 40,
					fontSize: 18,
					iconSize: 20,
				}
			case 'large':
				return {
					containerWidth: 100,
					containerHeight: 48,
					fontSize: 22,
					iconSize: 24,
				}
			default:
				return {
					containerWidth: 80,
					containerHeight: 40,
					fontSize: 18,
					iconSize: 20,
				}
		}
	}

	const sizeStyles = getSizeStyles()

	// Format time as MM:SS
	const formatTime = (seconds: number) => {
		const mins = Math.floor(seconds / 60)
		const secs = seconds % 60
		return `${mins}:${secs.toString().padStart(2, '0')}`
	}

	return (
		<View
			style={[
				styles.container,
				{
					backgroundColor: colors.card,
					borderColor: timerColor,
					width: sizeStyles.containerWidth,
					height: sizeStyles.containerHeight,
				},
			]}>
			{showIcon && <Ionicons name='time' size={sizeStyles.iconSize} color={timerColor} style={styles.icon} />}

			<ThemedText
				style={[
					styles.timeText,
					{
						color: timerColor,
						fontSize: sizeStyles.fontSize,
					},
				]}
				type='defaultSemiBold'>
				{formatTime(timeRemaining)}
			</ThemedText>

			{/* Progress bar */}
			<View style={[styles.progressBarBackground, { backgroundColor: colors.backgroundTertiary }]}>
				<Animated.View
					style={[
						styles.progressBarFill,
						{
							backgroundColor: timerColor,
							width: `${percentage}%`,
						},
					]}
				/>
			</View>
		</View>
	)
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		paddingHorizontal: 12,
		borderRadius: 12,
		borderWidth: 2,
		position: 'relative',
		overflow: 'hidden',
		// Shadow
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 3,
	},
	icon: {
		marginRight: 6,
	},
	timeText: {
		fontWeight: '700',
		letterSpacing: 0.5,
	},
	progressBarBackground: {
		position: 'absolute',
		bottom: 0,
		left: 0,
		right: 0,
		height: 3,
	},
	progressBarFill: {
		height: '100%',
	},
})
