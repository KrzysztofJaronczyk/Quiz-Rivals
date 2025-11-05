/**
 * Quiz Rivals - Type Definitions
 * Definicje typów dla aplikacji quizowej
 */

// ============================================
// KATEGORIE QUIZÓW
// ============================================

export type QuizCategory = 'science' | 'history' | 'movies' | 'games' | 'sports' | 'geography' | 'music' | 'general'

export interface Category {
	id: string
	name: QuizCategory
	displayName: string
	icon: string // Nazwa ikony z @expo/vector-icons
	color: string
	description: string
}

// ============================================
// PYTANIA I ODPOWIEDZI
// ============================================

export type DifficultyLevel = 'easy' | 'medium' | 'hard' | 'expert'

export interface Answer {
	id: string
	text: string
	isCorrect: boolean
}

export interface Question {
	id: string
	category: QuizCategory
	difficulty: DifficultyLevel
	question: string
	answers: Answer[] // Zawsze 4 odpowiedzi
	timeLimit: number // Czas w sekundach (domyślnie 30s)
	points: number // Punkty bazowe za poprawną odpowiedź
	explanation?: string // Wyjaśnienie poprawnej odpowiedzi
	imageUrl?: string // Opcjonalny obrazek do pytania
}

// ============================================
// QUIZ
// ============================================

export interface Quiz {
	id: string
	title: string
	description: string
	category: QuizCategory
	difficulty: DifficultyLevel
	questions: Question[]
	createdBy?: string // ID użytkownika (dla custom quizów)
	createdAt: Date
	totalPoints: number // Suma punktów ze wszystkich pytań
	estimatedTime: number // Szacowany czas w minutach
	thumbnailUrl?: string
	isPublic: boolean // Czy quiz jest dostępny publicznie
	playCount: number // Ile razy quiz był rozegrany
	averageScore: number // Średni wynik graczy
}

// ============================================
// STAN GRY
// ============================================

export interface GameState {
	quizId: string
	currentQuestionIndex: number
	answers: PlayerAnswer[] // Historia odpowiedzi gracza
	score: number
	timeRemaining: number // Pozostały czas na aktualne pytanie
	isActive: boolean
	isPaused: boolean
	startTime: Date
	endTime?: Date
}

export interface PlayerAnswer {
	questionId: string
	selectedAnswerId: string
	isCorrect: boolean
	timeSpent: number // Ile sekund zajęło odpowiedzenie
	pointsEarned: number // Punkty za to pytanie (uwzględniające bonus za czas)
	answeredAt: Date
}

// ============================================
// WYNIKI I RANKINGI
// ============================================

export interface GameResult {
	id: string
	quizId: string
	playerId: string
	playerName: string
	score: number
	totalQuestions: number
	correctAnswers: number
	accuracy: number // Procent poprawnych odpowiedzi
	totalTime: number // Całkowity czas gry w sekundach
	averageTimePerQuestion: number
	completedAt: Date
	answers: PlayerAnswer[]
}

export interface LeaderboardEntry {
	rank: number
	playerId: string
	playerName: string
	playerAvatar?: string
	score: number
	accuracy: number
	totalGamesPlayed: number
	createdAt: Date
}

// ============================================
// USER PROFILE
// ============================================

export interface UserProfile {
	id: string
	name: string
	email: string
	avatarUrl?: string
	level: number // Poziom gracza (1-100)
	totalPoints: number
	gamesPlayed: number
	gamesWon: number
	averageScore: number
	favoriteCategory?: QuizCategory
	achievements: Achievement[]
	createdQuizzes: string[] // IDs quizów stworzonych przez użytkownika
	joinedAt: Date
}

export interface Achievement {
	id: string
	name: string
	description: string
	icon: string
	unlockedAt?: Date
	isUnlocked: boolean
}

// ============================================
// STATISTICS
// ============================================

export interface QuizStatistics {
	totalGamesPlayed: number
	totalQuestionsAnswered: number
	correctAnswers: number
	wrongAnswers: number
	averageAccuracy: number
	bestScore: number
	worstScore: number
	totalTimeSpent: number // w minutach
	categoryStats: CategoryStatistics[]
}

export interface CategoryStatistics {
	category: QuizCategory
	gamesPlayed: number
	accuracy: number
	bestScore: number
	totalPoints: number
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T> {
	success: boolean
	data?: T
	error?: string
	message?: string
}

export interface PaginatedResponse<T> {
	items: T[]
	total: number
	page: number
	pageSize: number
	hasMore: boolean
}
