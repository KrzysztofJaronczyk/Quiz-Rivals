/**
 * Quiz Rivals - QuizButton Component
 * Uniwersalny przycisk używany w aplikacji quizowej
 */

import { Ionicons } from '@expo/vector-icons'
import { Pressable, StyleSheet, type ViewStyle } from 'react-native'

import { ThemedText } from '@components/ThemedText'
import { QuizArenaColors } from '@constants/Colors'

type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'outline'
type ButtonSize = 'small' | 'medium' | 'large'

interface QuizButtonProps {
	label: string
	onPress: () => void
	variant?: ButtonVariant
	size?: ButtonSize
	icon?: keyof typeof Ionicons.glyphMap
	iconPosition?: 'left' | 'right'
	disabled?: boolean
	fullWidth?: boolean
	colorScheme: 'light' | 'dark'
	style?: ViewStyle
}

export function QuizButton({
	label,
	onPress,
	variant = 'primary',
	size = 'medium',
	icon,
	iconPosition = 'left',
	disabled = false,
	fullWidth = false,
	colorScheme,
	style,
}: QuizButtonProps) {
	const colors = QuizArenaColors[colorScheme]

	// Get colors based on variant
	const getButtonColors = () => {
		switch (variant) {
			case 'primary':
				return {
					background: colors.primary,
					text: colors.buttonText,
				}
			case 'secondary':
				return {
					background: colors.secondary,
					text: colors.buttonText,
				}
			case 'success':
				return {
					background: colors.success,
					text: colors.buttonText,
				}
			case 'danger':
				return {
					background: colors.danger,
					text: colors.buttonText,
				}
			case 'outline':
				return {
					background: 'transparent',
					text: colors.text,
				}
			default:
				return {
					background: colors.primary,
					text: colors.buttonText,
				}
		}
	}

	const buttonColors = getButtonColors()

	// Get sizes
	const getSizeStyles = () => {
		switch (size) {
			case 'small':
				return {
					paddingVertical: 10,
					paddingHorizontal: 16,
					fontSize: 14,
					iconSize: 18,
				}
			case 'medium':
				return {
					paddingVertical: 14,
					paddingHorizontal: 24,
					fontSize: 16,
					iconSize: 20,
				}
			case 'large':
				return {
					paddingVertical: 18,
					paddingHorizontal: 32,
					fontSize: 18,
					iconSize: 24,
				}
			default:
				return {
					paddingVertical: 14,
					paddingHorizontal: 24,
					fontSize: 16,
					iconSize: 20,
				}
		}
	}

	const sizeStyles = getSizeStyles()

	return (
		<Pressable
			onPress={onPress}
			disabled={disabled}
			style={({ pressed }) => [
				styles.button,
				{
					backgroundColor: disabled ? colors.buttonDisabled : buttonColors.background,
					paddingVertical: sizeStyles.paddingVertical,
					paddingHorizontal: sizeStyles.paddingHorizontal,
					borderWidth: variant === 'outline' ? 2 : 0,
					borderColor: variant === 'outline' ? colors.primary : 'transparent',
					opacity: pressed && !disabled ? 0.8 : 1,
					transform: [{ scale: pressed && !disabled ? 0.98 : 1 }],
				},
				fullWidth && styles.fullWidth,
				style,
			]}>
			{icon && iconPosition === 'left' && (
				<Ionicons
					name={icon}
					size={sizeStyles.iconSize}
					color={disabled ? colors.textTertiary : buttonColors.text}
					style={styles.iconLeft}
				/>
			)}

			<ThemedText
				style={[
					styles.label,
					{
						color: disabled ? colors.textTertiary : buttonColors.text,
						fontSize: sizeStyles.fontSize,
					},
				]}
				type='defaultSemiBold'>
				{label}
			</ThemedText>

			{icon && iconPosition === 'right' && (
				<Ionicons
					name={icon}
					size={sizeStyles.iconSize}
					color={disabled ? colors.textTertiary : buttonColors.text}
					style={styles.iconRight}
				/>
			)}
		</Pressable>
	)
}

const styles = StyleSheet.create({
	button: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		borderRadius: 12,
		// Shadow
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.15,
		shadowRadius: 4,
		elevation: 3,
	},
	fullWidth: {
		width: '100%',
	},
	label: {
		letterSpacing: 0.5,
	},
	iconLeft: {
		marginRight: 8,
	},
	iconRight: {
		marginLeft: 8,
	},
})
