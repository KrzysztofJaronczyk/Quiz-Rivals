/**
 * Quiz Rivals - Landing Screen
 * Ekran główny aplikacji z hero section i quick start
 */

import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { Alert, Dimensions, Pressable, ScrollView, StyleSheet, View } from 'react-native'
import Animated, { FadeInDown, FadeInUp, useSharedValue, withSequence, withTiming } from 'react-native-reanimated'

import { ThemedText } from '@components/ThemedText'
import { UserToolbar } from '@components/quiz'
import { QuizArenaColors } from '@constants/Colors'
import { useColorScheme } from '@hooks/useColorScheme'

const { width } = Dimensions.get('window')

export default function LandingScreen() {
	const { t } = useTranslation('quiz')
	const router = useRouter()
	const colorScheme = useColorScheme() ?? 'light'
	const colors = QuizArenaColors[colorScheme]

	// Animacja dla pulsującego przycisku
	const scale = useSharedValue(1)

	const handleStartPress = () => {
		scale.value = withSequence(withTiming(0.95, { duration: 100 }), withTiming(1, { duration: 100 }))
		// TODO: Navigate to category selection screen
		// router.push('/categories')
		Alert.alert(t('common.comingSoon'), 'Wybór kategorii będzie dostępny wkrótce!', [{ text: 'OK' }])
	}

	const handleSettingsPress = () => {
		router.push('/settings')
	}

	return (
		<View style={[styles.wrapper, { backgroundColor: colors.background }]}>
			{/* User Toolbar */}
			<UserToolbar onSettingsPress={handleSettingsPress} />

			<ScrollView
				style={styles.container}
				contentContainerStyle={styles.scrollContent}
				showsVerticalScrollIndicator={false}>
				{/* Hero Section */}
				<Animated.View entering={FadeInUp.duration(800).delay(200)} style={styles.heroSection}>
					{/* Logo / App Icon */}
					<View style={[styles.logoContainer, { backgroundColor: colors.primary }]}>
						<Ionicons name='trophy' size={64} color={colors.buttonText} />
					</View>

					{/* App Name & Tagline */}
					<ThemedText style={[styles.appName, { color: colors.primary }]} type='title'>
						{t('appName')}
					</ThemedText>
					<ThemedText style={[styles.tagline, { color: colors.textSecondary }]} type='subtitle'>
						{t('tagline')}
					</ThemedText>

					{/* Hero Title */}
					<ThemedText style={[styles.heroTitle, { color: colors.text }]} type='title'>
						{t('landing.heroTitle')}
					</ThemedText>
					<ThemedText style={[styles.heroSubtitle, { color: colors.textSecondary }]}>
						{t('landing.heroSubtitle')}
					</ThemedText>
				</Animated.View>

				{/* Main CTA Button */}
				<Animated.View entering={FadeInUp.duration(800).delay(400)} style={styles.ctaContainer}>
					<Pressable
						onPress={handleStartPress}
						style={({ pressed }) => [
							styles.ctaButton,
							{
								backgroundColor: colors.primary,
								transform: [{ scale: pressed ? 0.97 : 1 }],
							},
						]}>
						<Ionicons name='play-circle' size={28} color={colors.buttonText} style={styles.buttonIcon} />
						<ThemedText style={[styles.ctaButtonText, { color: colors.buttonText }]} type='defaultSemiBold'>
							{t('buttons.playNow')}
						</ThemedText>
					</Pressable>
				</Animated.View>

				{/* Features Grid */}
				<Animated.View entering={FadeInDown.duration(800).delay(600)} style={styles.featuresSection}>
					<ThemedText style={[styles.sectionTitle, { color: colors.text }]} type='subtitle'>
						{t('landing.featuresTitle')}
					</ThemedText>

					<View style={styles.featuresGrid}>
						<FeatureCard
							icon='library'
							title={t('landing.feature1Title')}
							description={t('landing.feature1Desc')}
							color={colors.categoryScience}
							colorScheme={colorScheme}
						/>
						<FeatureCard
							icon='timer'
							title={t('landing.feature2Title')}
							description={t('landing.feature2Desc')}
							color={colors.timerMedium}
							colorScheme={colorScheme}
						/>
						<FeatureCard
							icon='trophy'
							title={t('landing.feature3Title')}
							description={t('landing.feature3Desc')}
							color={colors.primary}
							colorScheme={colorScheme}
						/>
						<FeatureCard
							icon='create'
							title={t('landing.feature4Title')}
							description={t('landing.feature4Desc')}
							color={colors.secondary}
							colorScheme={colorScheme}
						/>
					</View>
				</Animated.View>

				{/* Quick Action Buttons */}
				<Animated.View entering={FadeInDown.duration(800).delay(800)} style={styles.quickActionsSection}>
					<QuickActionButton
						icon='podium'
						label={t('buttons.leaderboard')}
						color={colors.warning}
						onPress={() => console.log('Leaderboard - TODO')}
						colorScheme={colorScheme}
					/>
					<QuickActionButton
						icon='person-circle'
						label={t('buttons.profile')}
						color={colors.info}
						onPress={() => console.log('Profile - TODO')}
						colorScheme={colorScheme}
					/>
					<QuickActionButton
						icon='add-circle'
						label={t('buttons.createQuiz')}
						color={colors.success}
						onPress={() => console.log('Create Quiz - TODO')}
						colorScheme={colorScheme}
					/>
				</Animated.View>

				{/* Footer Spacer */}
				<View style={styles.footer} />
			</ScrollView>
		</View>
	)
}

// Feature Card Component
interface FeatureCardProps {
	icon: keyof typeof Ionicons.glyphMap
	title: string
	description: string
	color: string
	colorScheme: 'light' | 'dark'
}

function FeatureCard({ icon, title, description, color, colorScheme }: FeatureCardProps) {
	const colors = QuizArenaColors[colorScheme]

	return (
		<View
			style={[
				styles.featureCard,
				{
					backgroundColor: colors.card,
					borderColor: colors.cardBorder,
				},
			]}>
			<View style={[styles.featureIconContainer, { backgroundColor: color }]}>
				<Ionicons name={icon} size={24} color='#FFFFFF' />
			</View>
			<ThemedText style={[styles.featureTitle, { color: colors.text }]} type='defaultSemiBold'>
				{title}
			</ThemedText>
			<ThemedText style={[styles.featureDescription, { color: colors.textSecondary }]}>{description}</ThemedText>
		</View>
	)
}

// Quick Action Button Component
interface QuickActionButtonProps {
	icon: keyof typeof Ionicons.glyphMap
	label: string
	color: string
	onPress: () => void
	colorScheme: 'light' | 'dark'
}

function QuickActionButton({ icon, label, color, onPress, colorScheme }: QuickActionButtonProps) {
	const colors = QuizArenaColors[colorScheme]

	return (
		<Pressable
			onPress={onPress}
			style={({ pressed }) => [
				styles.quickActionButton,
				{
					backgroundColor: colors.card,
					borderColor: colors.cardBorder,
					transform: [{ scale: pressed ? 0.95 : 1 }],
				},
			]}>
			<View style={[styles.quickActionIcon, { backgroundColor: color }]}>
				<Ionicons name={icon} size={20} color='#FFFFFF' />
			</View>
			<ThemedText style={[styles.quickActionLabel, { color: colors.text }]}>{label}</ThemedText>
		</Pressable>
	)
}

const styles = StyleSheet.create({
	wrapper: {
		flex: 1,
	},
	container: {
		flex: 1,
	},
	scrollContent: {
		paddingBottom: 40,
	},
	heroSection: {
		alignItems: 'center',
		paddingTop: 20,
		paddingHorizontal: 20,
		marginBottom: 20,
	},
	logoContainer: {
		width: 120,
		height: 120,
		borderRadius: 60,
		justifyContent: 'center',
		alignItems: 'center',
		marginBottom: 24,
		// Shadow
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 8 },
		shadowOpacity: 0.2,
		shadowRadius: 16,
		elevation: 8,
	},
	appName: {
		fontSize: 42,
		fontWeight: '900',
		letterSpacing: -1,
		marginBottom: 8,
	},
	tagline: {
		fontSize: 16,
		fontWeight: '500',
		marginBottom: 32,
		letterSpacing: 0.5,
	},
	heroTitle: {
		fontSize: 28,
		fontWeight: '700',
		textAlign: 'center',
		marginBottom: 12,
		lineHeight: 36,
	},
	heroSubtitle: {
		fontSize: 16,
		textAlign: 'center',
		lineHeight: 24,
		paddingHorizontal: 20,
	},
	ctaContainer: {
		paddingHorizontal: 20,
		marginTop: 32,
		marginBottom: 40,
	},
	ctaButton: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		paddingVertical: 18,
		paddingHorizontal: 32,
		borderRadius: 16,
		// Shadow
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.3,
		shadowRadius: 8,
		elevation: 6,
	},
	buttonIcon: {
		marginRight: 12,
	},
	ctaButtonText: {
		fontSize: 20,
		letterSpacing: 0.5,
	},
	featuresSection: {
		paddingHorizontal: 20,
		marginBottom: 32,
	},
	sectionTitle: {
		fontSize: 22,
		fontWeight: '700',
		marginBottom: 20,
		textAlign: 'center',
	},
	featuresGrid: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'space-between',
		gap: 16,
	},
	featureCard: {
		width: (width - 56) / 2, // 2 columns with gaps
		padding: 16,
		borderRadius: 16,
		borderWidth: 1,
		// Shadow
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.08,
		shadowRadius: 8,
		elevation: 3,
	},
	featureIconContainer: {
		width: 48,
		height: 48,
		borderRadius: 12,
		justifyContent: 'center',
		alignItems: 'center',
		marginBottom: 12,
	},
	featureTitle: {
		fontSize: 16,
		marginBottom: 6,
		lineHeight: 20,
	},
	featureDescription: {
		fontSize: 13,
		lineHeight: 18,
	},
	quickActionsSection: {
		paddingHorizontal: 20,
		flexDirection: 'row',
		justifyContent: 'space-between',
		gap: 12,
	},
	quickActionButton: {
		flex: 1,
		alignItems: 'center',
		padding: 16,
		borderRadius: 12,
		borderWidth: 1,
		// Shadow
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 4,
		elevation: 2,
	},
	quickActionIcon: {
		width: 40,
		height: 40,
		borderRadius: 10,
		justifyContent: 'center',
		alignItems: 'center',
		marginBottom: 8,
	},
	quickActionLabel: {
		fontSize: 12,
		textAlign: 'center',
		fontWeight: '600',
	},
	footer: {
		height: 20,
	},
})
