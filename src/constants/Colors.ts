/**
 * Quiz Rivals - Color Palette
 * Paleta kolorów dla aplikacji quizowej z obsługą dark mode
 */

const tintColorLight = '#0a7ea4'
const tintColorDark = '#fff'

// Quiz Rivals Brand Colors
const quizArenaPrimary = '#FF6B35' // Energetyczny pomarańczowy
const quizArenaSecondary = '#4ECDC4' // Turkusowy
const quizArenaAccent = '#FFD93D' // Żółty (dla poprawnych odpowiedzi)
const quizArenaDanger = '#F72585' // Różowy (dla błędnych odpowiedzi)
const quizArenaSuccess = '#06FFA5' // Zielony neon

export const Colors = {
	light: {
		text: '#11181C',
		background: '#fff',
		tint: tintColorLight,
		icon: '#687076',
		tabIconDefault: '#687076',
		tabIconSelected: tintColorLight,
	},
	dark: {
		text: '#ECEDEE',
		background: '#151718',
		tint: tintColorDark,
		icon: '#9BA1A6',
		tabIconDefault: '#9BA1A6',
		tabIconSelected: tintColorDark,
	},
}

// Quiz Rivals Theme Colors
export const QuizArenaColors = {
	light: {
		primary: quizArenaPrimary,
		secondary: quizArenaSecondary,
		accent: quizArenaAccent,
		success: '#10B981', // Zielony
		danger: quizArenaDanger,
		warning: '#F59E0B', // Pomarańczowy
		info: '#3B82F6', // Niebieski

		// Backgrounds
		background: '#FFFFFF',
		backgroundSecondary: '#F9FAFB',
		backgroundTertiary: '#F3F4F6',

		// Cards & Surfaces
		card: '#FFFFFF',
		cardBorder: '#E5E7EB',
		cardShadow: 'rgba(0, 0, 0, 0.08)',

		// Text
		text: '#111827',
		textSecondary: '#6B7280',
		textTertiary: '#9CA3AF',
		textInverse: '#FFFFFF',

		// Interactive elements
		buttonPrimary: quizArenaPrimary,
		buttonSecondary: quizArenaSecondary,
		buttonDisabled: '#D1D5DB',
		buttonText: '#FFFFFF',

		// Quiz specific
		correctAnswer: quizArenaSuccess,
		wrongAnswer: quizArenaDanger,
		neutralAnswer: '#E5E7EB',
		selectedAnswer: quizArenaSecondary,

		// Timer
		timerLow: '#EF4444', // Czerwony gdy mało czasu
		timerMedium: '#F59E0B', // Pomarańczowy
		timerHigh: '#10B981', // Zielony

		// Category colors
		categoryScience: '#8B5CF6', // Fioletowy
		categoryHistory: '#D97706', // Brązowy
		categoryMovies: '#EC4899', // Różowy
		categoryGames: '#06B6D4', // Cyan
		categorySports: '#EF4444', // Czerwony
		categoryGeography: '#10B981', // Zielony
		categoryMusic: '#F59E0B', // Pomarańczowy
		categoryGeneral: '#6366F1', // Indygo
	},
	dark: {
		primary: quizArenaPrimary,
		secondary: quizArenaSecondary,
		accent: quizArenaAccent,
		success: '#34D399',
		danger: quizArenaDanger,
		warning: '#FBBF24',
		info: '#60A5FA',

		// Backgrounds
		background: '#0F172A', // Slate 900
		backgroundSecondary: '#1E293B', // Slate 800
		backgroundTertiary: '#334155', // Slate 700

		// Cards & Surfaces
		card: '#1E293B',
		cardBorder: '#334155',
		cardShadow: 'rgba(0, 0, 0, 0.3)',

		// Text
		text: '#F1F5F9',
		textSecondary: '#CBD5E1',
		textTertiary: '#94A3B8',
		textInverse: '#0F172A',

		// Interactive elements
		buttonPrimary: quizArenaPrimary,
		buttonSecondary: quizArenaSecondary,
		buttonDisabled: '#475569',
		buttonText: '#FFFFFF',

		// Quiz specific
		correctAnswer: quizArenaSuccess,
		wrongAnswer: quizArenaDanger,
		neutralAnswer: '#475569',
		selectedAnswer: quizArenaSecondary,

		// Timer
		timerLow: '#F87171',
		timerMedium: '#FBBF24',
		timerHigh: '#34D399',

		// Category colors
		categoryScience: '#A78BFA',
		categoryHistory: '#F59E0B',
		categoryMovies: '#F472B6',
		categoryGames: '#22D3EE',
		categorySports: '#F87171',
		categoryGeography: '#34D399',
		categoryMusic: '#FBBF24',
		categoryGeneral: '#818CF8',
	},
}

// Helper type dla lepszej autocomplete
export type QuizArenaColorScheme = keyof typeof QuizArenaColors
