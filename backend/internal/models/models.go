package models

import (
	"time"
	// TODO: Add database driver
	// _ "github.com/lib/pq"
)

// User represents a user in the system
type User struct {
	ID           string    `json:"id" db:"id"`
	Email        string    `json:"email" db:"email"`
	PasswordHash string    `json:"-" db:"password_hash"` // Never return password in JSON
	DisplayName  string    `json:"display_name" db:"display_name"`
	CreatedAt    time.Time `json:"created_at" db:"created_at"`
}

// Habit represents a user's habit
type Habit struct {
	ID        string    `json:"id" db:"id"`
	UserID    string    `json:"user_id" db:"user_id"`
	Title     string    `json:"title" db:"title"`
	GoalType  string    `json:"goal_type" db:"goal_type"`   // "daily" or "weekly"
	GoalValue int       `json:"goal_value" db:"goal_value"` // How many times per period
	Timezone  string    `json:"timezone" db:"timezone"`
	IsPublic  bool      `json:"is_public" db:"is_public"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`

	// Computed fields (not stored in DB)
	CurrentStreak  int  `json:"current_streak,omitempty"`
	CompletedToday bool `json:"completed_today,omitempty"`
}

// HabitLog represents a single completion log for a habit
type HabitLog struct {
	ID        string    `json:"id" db:"id"`
	HabitID   string    `json:"habit_id" db:"habit_id"`
	Date      string    `json:"date" db:"date"` // YYYY-MM-DD format
	Completed bool      `json:"completed" db:"completed"`
	Note      string    `json:"note" db:"note"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
}

// Challenge represents a social challenge
type Challenge struct {
	ID          string    `json:"id" db:"id"`
	OwnerUserID string    `json:"owner_user_id" db:"owner_user_id"`
	Title       string    `json:"title" db:"title"`
	Description string    `json:"description" db:"description"`
	StartDate   string    `json:"start_date" db:"start_date"` // YYYY-MM-DD
	EndDate     string    `json:"end_date" db:"end_date"`     // YYYY-MM-DD
	Goal        string    `json:"goal" db:"goal"`             // e.g., "complete habit 20 times"
	CreatedAt   time.Time `json:"created_at" db:"created_at"`
}

// ChallengeMember represents a user's participation in a challenge
type ChallengeMember struct {
	ID          string    `json:"id" db:"id"`
	ChallengeID string    `json:"challenge_id" db:"challenge_id"`
	UserID      string    `json:"user_id" db:"user_id"`
	Progress    int       `json:"progress" db:"progress"` // Current progress toward goal
	JoinedAt    time.Time `json:"joined_at" db:"joined_at"`

	// For leaderboard responses
	User *User `json:"user,omitempty"`
}

// TODO: Implement database operations for each model
// Each model should have methods like:

// UserRepository interface
type UserRepository interface {
	// Create(user *User) error
	// GetByID(id string) (*User, error)
	// GetByEmail(email string) (*User, error)
	// Update(user *User) error
	// Delete(id string) error
}

// HabitRepository interface
type HabitRepository interface {
	// Create(habit *Habit) error
	// GetByID(id string) (*Habit, error)
	// GetByUserID(userID string) ([]*Habit, error)
	// Update(habit *Habit) error
	// Delete(id string) error
	// CalculateStreak(habitID string) (int, error)
	// IsCompletedToday(habitID string, timezone string) (bool, error)
}

// HabitLogRepository interface
type HabitLogRepository interface {
	// Create(log *HabitLog) error
	// GetByHabitID(habitID string, from, to string) ([]*HabitLog, error)
	// GetByHabitIDAndDate(habitID string, date string) (*HabitLog, error)
	// Update(log *HabitLog) error
	// Delete(id string) error
}

// ChallengeRepository interface
type ChallengeRepository interface {
	// Create(challenge *Challenge) error
	// GetByID(id string) (*Challenge, error)
	// GetActive() ([]*Challenge, error)
	// Update(challenge *Challenge) error
	// Delete(id string) error
}

// ChallengeMemberRepository interface
type ChallengeMemberRepository interface {
	// Create(member *ChallengeMember) error
	// GetByChallengeID(challengeID string) ([]*ChallengeMember, error)
	// GetLeaderboard(challengeID string) ([]*ChallengeMember, error)
	// UpdateProgress(memberID string, progress int) error
	// Delete(id string) error
}

// IMPLEMENTATION TASKS:
// 1. Install UUID library: `go get github.com/google/uuid`
// 2. Implement concrete repository structs that satisfy these interfaces
// 3. Use database/sql or an ORM like GORM for database operations
// 4. Add proper error handling and validation
// 5. Write unit tests for each repository method
// 6. Consider adding database connection pooling
