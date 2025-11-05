import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import * as Localization from 'react-native-localize'

import explore from '@traduction/explore.en.json'
import home from '@traduction/home.en.json'
import quizDe from '@traduction/quiz.de.json'
import quizEn from '@traduction/quiz.en.json'
import quizEs from '@traduction/quiz.es.json'
import quizFr from '@traduction/quiz.fr.json'
import quizPl from '@traduction/quiz.pl.json'
import signIn from '@traduction/sign-in.en.json'

// Define your resources here
const resources = {
	en: {
		signIn,
		home,
		explore,
		quiz: quizEn,
	},
	pl: {
		quiz: quizPl,
	},
	es: {
		quiz: quizEs,
	},
	de: {
		quiz: quizDe,
	},
	fr: {
		quiz: quizFr,
	},
} as const

// Function to get the best available language
const findBestAvailableLanguage = (): string => {
	const bestLanguage = Localization.findBestLanguageTag(Object.keys(resources))
	return bestLanguage?.languageTag || 'en'
}

// Initialize i18next
i18n.use(initReactI18next).init({
	compatibilityJSON: 'v3',
	resources,
	lng: findBestAvailableLanguage(),
	fallbackLng: 'en',
	debug: true,
	defaultNS: 'translation',
	interpolation: {
		escapeValue: false, // not needed for react as it escapes by default
	},
	react: {
		useSuspense: false,
	},
})

export default i18n
