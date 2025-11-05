/**
 * Quiz Rivals - User Toolbar Component
 * Toolbar z opcjami użytkownika: wybór języka, motyw, ustawienia
 */

import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal, Platform, Pressable, StatusBar, StyleSheet, View } from 'react-native'
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated'

import { ThemedText } from '@components/ThemedText'
import { QuizArenaColors } from '@constants/Colors'
import { useColorScheme } from '@hooks/useColorScheme'

interface UserToolbarProps {
	onSettingsPress?: () => void
}

export function UserToolbar({ onSettingsPress }: UserToolbarProps) {
	const { t, i18n } = useTranslation('quiz')
	const colorScheme = useColorScheme() ?? 'light'
	const colors = QuizArenaColors[colorScheme]
	const [showLanguageMenu, setShowLanguageMenu] = useState(false)

	const currentLanguage = i18n.language || 'en'

	const changeLanguage = (lang: string) => {
		i18n.changeLanguage(lang)
		setShowLanguageMenu(false)
	}

	const languages = [
		{ code: 'en', name: t('languages.en'), flag: '🇬🇧' },
		{ code: 'pl', name: t('languages.pl'), flag: '🇵🇱' },
		{ code: 'es', name: t('languages.es'), flag: '🇪🇸' },
		{ code: 'de', name: t('languages.de'), flag: '🇩🇪' },
		{ code: 'fr', name: t('languages.fr'), flag: '🇫🇷' },
	]

	return (
		<>
			<View
				style={[
					styles.container,
					{
						backgroundColor: colors.background,
						borderBottomColor: colors.cardBorder,
					},
				]}>
				{/* Left Side - App Title */}
				<View style={styles.leftSection}>
					<Ionicons name='trophy' size={24} color={colors.primary} />
					<ThemedText style={[styles.appTitle, { color: colors.text }]} type='defaultSemiBold'>
						Quiz Rivals
					</ThemedText>
				</View>

				{/* Right Side - Actions */}
				<View style={styles.rightSection}>
					{/* Language Selector */}
					<Pressable
						onPress={() => setShowLanguageMenu(true)}
						style={({ pressed }) => [
							styles.toolbarButton,
							{
								backgroundColor: pressed ? colors.backgroundTertiary : colors.backgroundSecondary,
							},
						]}>
						<ThemedText style={[styles.languageText, { color: colors.text }]} type='defaultSemiBold'>
							{currentLanguage.toUpperCase()}
						</ThemedText>
						<Ionicons name='chevron-down' size={16} color={colors.textSecondary} />
					</Pressable>

					{/* Settings Button */}
					<Pressable
						onPress={onSettingsPress}
						style={({ pressed }) => [
							styles.iconButton,
							{
								backgroundColor: pressed ? colors.backgroundTertiary : colors.backgroundSecondary,
							},
						]}>
						<Ionicons name='settings-outline' size={22} color={colors.text} />
					</Pressable>
				</View>
			</View>

			{/* Language Selection Modal */}
			<Modal
				visible={showLanguageMenu}
				transparent
				animationType='fade'
				onRequestClose={() => setShowLanguageMenu(false)}>
				<Pressable style={styles.modalOverlay} onPress={() => setShowLanguageMenu(false)}>
					<Animated.View
						entering={FadeIn.duration(200)}
						exiting={FadeOut.duration(200)}
						style={[
							styles.languageMenu,
							{
								backgroundColor: colors.card,
								borderColor: colors.cardBorder,
							},
						]}>
						<View style={styles.menuHeader}>
							<ThemedText style={[styles.menuTitle, { color: colors.text }]} type='defaultSemiBold'>
								{t('settings.language')}
							</ThemedText>
						</View>

						{languages.map(lang => (
							<Pressable
								key={lang.code}
								onPress={() => changeLanguage(lang.code)}
								style={({ pressed }) => [
									styles.languageOption,
									{
										backgroundColor: pressed ? colors.backgroundSecondary : 'transparent',
									},
									currentLanguage === lang.code && {
										backgroundColor: colors.backgroundTertiary,
									},
								]}>
								<View style={styles.languageInfo}>
									<ThemedText style={styles.flagEmoji}>{lang.flag}</ThemedText>
									<ThemedText style={[styles.languageName, { color: colors.text }]}>{lang.name}</ThemedText>
								</View>
								{currentLanguage === lang.code && <Ionicons name='checkmark' size={24} color={colors.primary} />}
							</Pressable>
						))}
					</Animated.View>
				</Pressable>
			</Modal>
		</>
	)
}

const styles = StyleSheet.create({
	container: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		paddingHorizontal: 16,
		paddingTop: Platform.OS === 'ios' ? StatusBar.currentHeight || 44 : 12,
		paddingBottom: 12,
		borderBottomWidth: 1,
	},
	leftSection: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
	},
	appTitle: {
		fontSize: 18,
		letterSpacing: 0.5,
	},
	rightSection: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
	},
	toolbarButton: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 4,
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 8,
	},
	languageText: {
		fontSize: 14,
	},
	iconButton: {
		width: 36,
		height: 36,
		borderRadius: 8,
		justifyContent: 'center',
		alignItems: 'center',
	},
	modalOverlay: {
		flex: 1,
		backgroundColor: 'rgba(0, 0, 0, 0.5)',
		justifyContent: 'center',
		alignItems: 'center',
		padding: 20,
	},
	languageMenu: {
		width: '100%',
		maxWidth: 320,
		borderRadius: 16,
		borderWidth: 1,
		overflow: 'hidden',
		// Shadow
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.3,
		shadowRadius: 12,
		elevation: 8,
	},
	menuHeader: {
		padding: 16,
		borderBottomWidth: 1,
		borderBottomColor: 'rgba(0, 0, 0, 0.1)',
	},
	menuTitle: {
		fontSize: 18,
		textAlign: 'center',
	},
	languageOption: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
		padding: 16,
	},
	languageInfo: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
	},
	flagEmoji: {
		fontSize: 28,
	},
	languageName: {
		fontSize: 16,
	},
})
