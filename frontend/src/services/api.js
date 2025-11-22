import axios from "axios";

// Create axios instance with base configuration
const api = axios.create({
  baseURL: "/api/v1", // Uses proxy in package.json for development
  timeout: 10000, // 10 second timeout
});

// TODO: Add request interceptor to include auth token
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('token');
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => {
//     return Promise.reject(error);
//   }
// );

// TODO: Add response interceptor for error handling
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // Handle common errors
//     if (error.response?.status === 401) {
//       // Unauthorized - redirect to login
//       localStorage.removeItem('token');
//       window.location.href = '/login';
//     }
//     return Promise.reject(error);
//   }
// );

// Authentication API
export const authAPI = {
  // TODO: Implement auth endpoints
  // login: (credentials) => api.post('/auth/login', credentials),
  // register: (userData) => api.post('/auth/register', userData),
  // refresh: () => api.post('/auth/refresh'),
  // validateToken: (token) => api.get('/auth/validate', {
  //   headers: { Authorization: `Bearer ${token}` }
  // }),
};

// Habits API
export const habitsAPI = {
  // TODO: Implement habit endpoints
  // getAll: () => api.get('/habits'),
  // getById: (id) => api.get(`/habits/${id}`),
  // create: (habitData) => api.post('/habits', habitData),
  // update: (id, updates) => api.put(`/habits/${id}`, updates),
  // delete: (id) => api.delete(`/habits/${id}`),
  // getLogs: (habitId, fromDate, toDate) => {
  //   const params = new URLSearchParams();
  //   if (fromDate) params.append('from', fromDate);
  //   if (toDate) params.append('to', toDate);
  //   return api.get(`/habits/${habitId}/logs?${params}`);
  // },
  // logCompletion: (habitId, logData) => api.post(`/habits/${habitId}/logs`, logData),
};

// Challenges API
export const challengesAPI = {
  // TODO: Implement challenge endpoints
  // getAll: () => api.get('/challenges'),
  // getById: (id) => api.get(`/challenges/${id}`),
  // create: (challengeData) => api.post('/challenges', challengeData),
  // join: (challengeId) => api.post(`/challenges/${challengeId}/join`),
  // getLeaderboard: (challengeId) => api.get(`/challenges/${challengeId}/leaderboard`),
};

// WebSocket connection for real-time notifications
export class NotificationService {
  constructor() {
    this.ws = null;
    this.listeners = new Set();
  }

  // TODO: Implement WebSocket connection
  // connect() {
  //   const token = localStorage.getItem('token');
  //   if (!token) return;
  //
  //   const wsUrl = `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.host}/ws/notifications?token=${token}`;
  //   this.ws = new WebSocket(wsUrl);
  //
  //   this.ws.onopen = () => {
  //     console.log('WebSocket connected');
  //   };
  //
  //   this.ws.onmessage = (event) => {
  //     const notification = JSON.parse(event.data);
  //     this.notifyListeners(notification);
  //   };
  //
  //   this.ws.onclose = () => {
  //     console.log('WebSocket disconnected');
  //     // Attempt to reconnect after 3 seconds
  //     setTimeout(() => this.connect(), 3000);
  //   };
  //
  //   this.ws.onerror = (error) => {
  //     console.error('WebSocket error:', error);
  //   };
  // }

  // TODO: Implement listener management
  // addListener(callback) {
  //   this.listeners.add(callback);
  //   return () => this.listeners.delete(callback); // Return unsubscribe function
  // }

  // notifyListeners(notification) {
  //   this.listeners.forEach(callback => {
  //     try {
  //       callback(notification);
  //     } catch (error) {
  //       console.error('Error in notification listener:', error);
  //     }
  //   });
  // }

  // disconnect() {
  //   if (this.ws) {
  //     this.ws.close();
  //     this.ws = null;
  //   }
  // }
}

// Create singleton instance
export const notificationService = new NotificationService();

// Utility functions for API requests
export const apiUtils = {
  // TODO: Add utility functions
  // formatDate: (date) => {
  //   return new Date(date).toISOString().split('T')[0]; // YYYY-MM-DD format
  // },
  // handleApiError: (error) => {
  //   if (error.response) {
  //     // Server responded with error status
  //     return error.response.data?.message || 'Server error occurred';
  //   } else if (error.request) {
  //     // Request was made but no response received
  //     return 'Network error - please check your connection';
  //   } else {
  //     // Something else happened
  //     return 'An unexpected error occurred';
  //   }
  // },
};

// Export configured axios instance
export { api };

// IMPLEMENTATION TASKS:
// 1. Uncomment and implement all TODO sections
// 2. Add proper error handling and retry logic
// 3. Implement request/response logging for development
// 4. Add caching layer for frequently accessed data
// 5. Implement offline support with service workers
// 6. Add request deduplication to prevent duplicate API calls
// 7. Implement proper WebSocket reconnection with exponential backoff
// 8. Add API rate limiting and queue management
// 9. Write integration tests for API functions
// 10. Add request/response data validation
