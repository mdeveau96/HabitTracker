package main

// TODO: Import necessary packages
// - "net/http"
// - "log"
// - "os"
// - "github.com/go-chi/chi/v5"
// - "github.com/go-chi/chi/v5/middleware"
// - "github.com/go-chi/cors"
// - your internal packages for handlers, database, etc.

func main() {
	// TODO: Initialize database connection
	// db := database.Connect()
	// defer db.Close()

	// TODO: Initialize router
	// r := chi.NewRouter()

	// TODO: Add middleware
	// r.Use(middleware.Logger)
	// r.Use(middleware.Recoverer)
	// r.Use(cors.Handler(cors.Options{
	//     AllowedOrigins:   []string{"http://localhost:3000"}, // React dev server
	//     AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
	//     AllowedHeaders:   []string{"Accept", "Authorization", "Content-Type", "X-CSRF-Token"},
	//     ExposedHeaders:   []string{"Link"},
	//     AllowCredentials: true,
	//     MaxAge:           300, // Maximum value not ignored by any of major browsers
	// }))

	// TODO: Set up routes
	// r.Route("/api/v1", func(r chi.Router) {
	//     // Auth routes
	//     r.Post("/auth/register", handlers.Register)
	//     r.Post("/auth/login", handlers.Login)
	//
	//     // Protected routes
	//     r.Group(func(r chi.Router) {
	//         r.Use(auth.JWTMiddleware) // Apply JWT auth to these routes
	//
	//         // Habit routes
	//         r.Get("/habits", handlers.GetHabits)
	//         r.Post("/habits", handlers.CreateHabit)
	//         r.Get("/habits/{habitID}", handlers.GetHabit)
	//         r.Put("/habits/{habitID}", handlers.UpdateHabit)
	//         r.Delete("/habits/{habitID}", handlers.DeleteHabit)
	//         r.Post("/habits/{habitID}/logs", handlers.LogHabit)
	//         r.Get("/habits/{habitID}/logs", handlers.GetHabitLogs)
	//
	//         // Challenge routes
	//         r.Get("/challenges", handlers.GetChallenges)
	//         r.Post("/challenges", handlers.CreateChallenge)
	//         r.Post("/challenges/{challengeID}/join", handlers.JoinChallenge)
	//         r.Get("/challenges/{challengeID}/leaderboard", handlers.GetLeaderboard)
	//     })
	// })

	// TODO: WebSocket endpoint for real-time notifications
	// r.Get("/ws/notifications", handlers.WebSocketHandler)

	// TODO: Start server
	// port := os.Getenv("PORT")
	// if port == "" {
	//     port = "8080"
	// }
	//
	// log.Printf("Starting server on port %s", port)
	// log.Fatal(http.ListenAndServe(":"+port, r))
}

// IMPLEMENTATION TASKS:
// 1. Set up Go module: `go mod init habit-tracker`
// 2. Install dependencies: `go get github.com/go-chi/chi/v5 github.com/lib/pq github.com/golang-jwt/jwt/v4`
// 3. Create .env file for database configuration
// 4. Implement each TODO section above
// 5. Test server starts and responds to basic requests
