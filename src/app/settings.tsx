/**
 * Quiz Rivals - Settings Screen
 * Pełny ekran ustawień z dark/light mode toggle, wybór języka, dźwięk
 */

import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Alert, Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native'

import { ThemedText } from '@components/ThemedText'
import { QuizArenaColors } from '@constants/Colors'
import { useThemeContext } from '@contexts/theme'
import { useColorScheme } from '@hooks/useColorScheme'

export default function SettingsScreen() {
	const { t, i18n } = useTranslation('quiz')
	const router = useRouter()
	const colorScheme = useColorScheme() ?? 'light'
	const colors = QuizArenaColors[colorScheme]
	const { theme, toggleTheme } = useThemeContext()

	// Local state for settings
	const [soundEnabled, setSoundEnabled] = useState(true)
	const [notificationsEnabled, setNotificationsEnabled] = useState(true)

	const currentLanguage = i18n.language || 'en'

	const languages = [
		{ code: 'en', name: t('languages.en'), flag: '🇬🇧' },
		{ code: 'pl', name: t('languages.pl'), flag: '🇵🇱' },
		{ code: 'es', name: t('languages.es'), flag: '🇪🇸' },
		{ code: 'de', name: t('languages.de'), flag: '🇩🇪' },
		{ code: 'fr', name: t('languages.fr'), flag: '🇫🇷' },
	]

	const handleLanguageChange = (langCode: string) => {
		i18n.changeLanguage(langCode)
	}

	const handleThemeToggle = () => {
		toggleTheme()
	}

	return (
		<View style={[styles.container, { backgroundColor: colors.background }]}>
			{/* Header */}
			<View
				style={[
					styles.header,
					{
						backgroundColor: colors.background,
						borderBottomColor: colors.cardBorder,
					},
				]}>
				<Pressable onPress={() => router.back()} style={styles.backButton}>
					<Ionicons name='arrow-back' size={24} color={colors.text} />
				</Pressable>
				<ThemedText style={[styles.headerTitle, { color: colors.text }]} type='title'>
					{t('settings.title')}
				</ThemedText>
				<View style={styles.headerSpacer} />
			</View>

			<ScrollView
				style={styles.content}
				contentContainerStyle={styles.scrollContent}
				showsVerticalScrollIndicator={false}>
				{/* Theme Section */}
				<View style={styles.section}>
					<ThemedText style={[styles.sectionTitle, { color: colors.textSecondary }]} type='defaultSemiBold'>
						{t('settings.theme')}
					</ThemedText>

					<SettingItem
						icon='moon'
						label={t('settings.darkMode')}
						colors={colors}
						rightComponent={
							<Switch
								value={theme === 'dark'}
								onValueChange={handleThemeToggle}
								trackColor={{
									false: colors.neutralAnswer,
									true: colors.primary,
								}}
								thumbColor={colors.buttonText}
							/>
						}
					/>
				</View>

				{/* Language Section */}
				<View style={styles.section}>
					<ThemedText style={[styles.sectionTitle, { color: colors.textSecondary }]} type='defaultSemiBold'>
						{t('settings.language')}
					</ThemedText>

					{languages.map(lang => (
						<SettingItem
							key={lang.code}
							icon='language'
							label={`${lang.flag} ${lang.name}`}
							colors={colors}
							onPress={() => handleLanguageChange(lang.code)}
							isSelected={currentLanguage === lang.code}
							rightComponent={
								currentLanguage === lang.code ? <Ionicons name='checkmark' size={24} color={colors.primary} /> : null
							}
						/>
					))}
				</View>

				{/* Audio Section */}
				<View style={styles.section}>
					<ThemedText style={[styles.sectionTitle, { color: colors.textSecondary }]} type='defaultSemiBold'>
						{t('settings.sound')}
					</ThemedText>

					<SettingItem
						icon='volume-high'
						label={t('settings.sound')}
						colors={colors}
						rightComponent={
							<Switch
								value={soundEnabled}
								onValueChange={setSoundEnabled}
								trackColor={{
									false: colors.neutralAnswer,
									true: colors.primary,
								}}
								thumbColor={colors.buttonText}
							/>
						}
					/>
				</View>

				{/* Notifications Section */}
				<View style={styles.section}>
					<ThemedText style={[styles.sectionTitle, { color: colors.textSecondary }]} type='defaultSemiBold'>
						{t('settings.notifications')}
					</ThemedText>

					<SettingItem
						icon='notifications'
						label={t('settings.notifications')}
						colors={colors}
						rightComponent={
							<Switch
								value={notificationsEnabled}
								onValueChange={setNotificationsEnabled}
								trackColor={{
									false: colors.neutralAnswer,
									true: colors.primary,
								}}
								thumbColor={colors.buttonText}
							/>
						}
					/>
				</View>

				{/* About Section */}
				<View style={styles.section}>
					<ThemedText style={[styles.sectionTitle, { color: colors.textSecondary }]} type='defaultSemiBold'>
						{t('settings.about')}
					</ThemedText>

					<SettingItem
						icon='information-circle'
						label={t('settings.version')}
						colors={colors}
						rightComponent={<ThemedText style={[styles.versionText, { color: colors.textTertiary }]}>1.0.0</ThemedText>}
					/>

					<SettingItem
						icon='shield-checkmark'
						label={t('settings.privacyPolicy')}
						colors={colors}
						onPress={() => Alert.alert(t('settings.privacyPolicy'), t('common.comingSoon'), [{ text: 'OK' }])}
						showChevron
					/>

					<SettingItem
						icon='document-text'
						label={t('settings.termsOfService')}
						colors={colors}
						onPress={() => Alert.alert(t('settings.termsOfService'), t('common.comingSoon'), [{ text: 'OK' }])}
						showChevron
					/>
				</View>
			</ScrollView>
		</View>
	)
}

// Setting Item Component
interface SettingItemProps {
	icon: keyof typeof Ionicons.glyphMap
	label: string
	colors: typeof QuizArenaColors.light | typeof QuizArenaColors.dark
	onPress?: () => void
	rightComponent?: React.ReactNode
	showChevron?: boolean
	isSelected?: boolean
}

function SettingItem({
	icon,
	label,
	colors,
	onPress,
	rightComponent,
	showChevron = false,
	isSelected = false,
}: SettingItemProps) {
	const content = (
		<View
			style={[
				styles.settingItem,
				{
					backgroundColor: isSelected ? colors.backgroundTertiary : colors.card,
					borderColor: colors.cardBorder,
				},
			]}>
			<View style={styles.settingLeft}>
				<View style={[styles.iconContainer, { backgroundColor: colors.backgroundSecondary }]}>
					<Ionicons name={icon} size={20} color={colors.text} />
				</View>
				<ThemedText style={[styles.settingLabel, { color: colors.text }]}>{label}</ThemedText>
			</View>

			<View style={styles.settingRight}>
				{rightComponent}
				{showChevron && (
					<Ionicons name='chevron-forward' size={20} color={colors.textTertiary} style={{ marginLeft: 8 }} />
				)}
			</View>
		</View>
	)

	if (onPress) {
		return (
			<Pressable onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}>
				{content}
			</Pressable>
		)
	}

	return content
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
	},
	header: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: 16,
		paddingTop: 60,
		paddingBottom: 16,
		borderBottomWidth: 1,
	},
	backButton: {
		width: 40,
		height: 40,
		justifyContent: 'center',
		alignItems: 'flex-start',
	},
	headerTitle: {
		fontSize: 20,
		fontWeight: '700',
	},
	headerSpacer: {
		width: 40,
	},
	content: {
		flex: 1,
	},
	scrollContent: {
		paddingVertical: 20,
	},
	section: {
		marginBottom: 32,
		paddingHorizontal: 16,
	},
	sectionTitle: {
		fontSize: 14,
		textTransform: 'uppercase',
		letterSpacing: 1,
		marginBottom: 12,
		marginLeft: 4,
	},
	settingItem: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		padding: 16,
		borderRadius: 12,
		borderWidth: 1,
		marginBottom: 8,
	},
	settingLeft: {
		flexDirection: 'row',
		alignItems: 'center',
		flex: 1,
	},
	iconContainer: {
		width: 36,
		height: 36,
		borderRadius: 8,
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 12,
	},
	settingLabel: {
		fontSize: 16,
		flex: 1,
	},
	settingRight: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	versionText: {
		fontSize: 14,
	},
})
