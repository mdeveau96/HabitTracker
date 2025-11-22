package auth

import (
	"time"
	// TODO: Import JWT library
	// "github.com/golang-jwt/jwt/v4"
	// "golang.org/x/crypto/bcrypt"
)

// JWT configuration
type JWTConfig struct {
	Secret     string
	Expiration time.Duration
}

// Claims represents JWT claims
type Claims struct {
	UserID string `json:"user_id"`
	Email  string `json:"email"`
	// TODO: Embed jwt.RegisteredClaims
	// jwt.RegisteredClaims
}

// TODO: Implement JWT functions

// GenerateToken creates a new JWT token for a user
// func GenerateToken(userID, email string, config JWTConfig) (string, error) {
//     claims := Claims{
//         UserID: userID,
//         Email:  email,
//         RegisteredClaims: jwt.RegisteredClaims{
//             ExpiresAt: jwt.NewNumericDate(time.Now().Add(config.Expiration)),
//             IssuedAt:  jwt.NewNumericDate(time.Now()),
//         },
//     }
//
//     token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
//     return token.SignedString([]byte(config.Secret))
// }

// ValidateToken validates and parses a JWT token
// func ValidateToken(tokenString string, secret string) (*Claims, error) {
//     token, err := jwt.ParseWithClaims(tokenString, &Claims{}, func(token *jwt.Token) (interface{}, error) {
//         return []byte(secret), nil
//     })
//
//     if err != nil {
//         return nil, err
//     }
//
//     if claims, ok := token.Claims.(*Claims); ok && token.Valid {
//         return claims, nil
//     }
//
//     return nil, err
// }

// TODO: Implement password hashing functions

// HashPassword hashes a plain text password
// func HashPassword(password string) (string, error) {
//     bytes, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
//     return string(bytes), err
// }

// CheckPassword compares a hashed password with a plain text password
// func CheckPassword(hashedPassword, password string) error {
//     return bcrypt.CompareHashAndPassword([]byte(hashedPassword), []byte(password))
// }

// TODO: Implement JWT middleware for Chi router

// JWTMiddleware is a Chi middleware that validates JWT tokens
// func JWTMiddleware(next http.Handler) http.Handler {
//     return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
//         // Extract token from Authorization header
//         authHeader := r.Header.Get("Authorization")
//         if authHeader == "" {
//             http.Error(w, "Authorization header required", http.StatusUnauthorized)
//             return
//         }
//
//         // Remove "Bearer " prefix
//         if len(authHeader) < 7 || authHeader[:7] != "Bearer " {
//             http.Error(w, "Bearer token required", http.StatusUnauthorized)
//             return
//         }
//
//         tokenString := authHeader[7:]
//
//         // Validate token
//         claims, err := ValidateToken(tokenString, os.Getenv("JWT_SECRET"))
//         if err != nil {
//             http.Error(w, "Invalid token", http.StatusUnauthorized)
//             return
//         }
//
//         // Add user info to request context
//         ctx := context.WithValue(r.Context(), "userID", claims.UserID)
//         ctx = context.WithValue(ctx, "email", claims.Email)
//
//         next.ServeHTTP(w, r.WithContext(ctx))
//     })
// }

// TODO: Helper functions to extract user info from context

// GetUserIDFromContext extracts user ID from request context
// func GetUserIDFromContext(ctx context.Context) (string, bool) {
//     userID, ok := ctx.Value("userID").(string)
//     return userID, ok
// }

// GetEmailFromContext extracts email from request context
// func GetEmailFromContext(ctx context.Context) (string, bool) {
//     email, ok := ctx.Value("email").(string)
//     return email, ok
// }

// IMPLEMENTATION TASKS:
// 1. Install dependencies: `go get github.com/golang-jwt/jwt/v4 golang.org/x/crypto/bcrypt`
// 2. Uncomment and implement all TODO functions
// 3. Add JWT secret to environment variables (.env file)
// 4. Add proper error handling and logging
// 5. Consider adding refresh token functionality
// 6. Write unit tests for auth functions
// 7. Add rate limiting for auth endpoints
