import React, { useState } from "react";
import { useHabits } from "../hooks/useHabits";
import { useAuth } from "../hooks/useAuth";
import { format, startOfWeek, endOfWeek } from "date-fns";

// TODO: Import additional components
// import HabitCard from '../components/HabitCard';
// import CreateHabitModal from '../components/CreateHabitModal';
// import StreakChart from '../components/StreakChart';

function Dashboard() {
  const { user } = useAuth();
  const { habits, loading, logHabit } = useHabits();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const today = new Date();

  // TODO: Calculate dashboard statistics
  const stats = {
    // totalHabits: habits.length,
    // completedToday: habits.filter(h => h.completed_today).length,
    // currentStreaks: habits.reduce((total, h) => total + (h.current_streak || 0), 0),
    // weeklyProgress: calculateWeeklyProgress(habits)
  };

  // TODO: Implement habit completion toggle
  const handleHabitToggle = async (habitId, completed) => {
    // const today = format(new Date(), 'yyyy-MM-dd');
    // await logHabit(habitId, {
    //   date: today,
    //   completed: !completed,
    //   note: ''
    // });
  };

  // TODO: Show loading state
  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner">Loading your habits...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Header section */}
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back, {user?.display_name}!</h1>
          <p>{format(today, "EEEE, MMMM do, yyyy")}</p>
        </div>

        <button
          className="create-habit-btn"
          onClick={() => setShowCreateModal(true)}
        >
          + Create Habit
        </button>
      </div>

      {/* Stats overview */}
      <div className="stats-grid">
        {/* TODO: Implement stat cards */}
        <div className="stat-card">
          <h3>Total Habits</h3>
          <p className="stat-number">{stats.totalHabits || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Completed Today</h3>
          <p className="stat-number">{stats.completedToday || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Active Streaks</h3>
          <p className="stat-number">{stats.currentStreaks || 0}</p>
        </div>

        <div className="stat-card">
          <h3>Weekly Progress</h3>
          <p className="stat-number">{stats.weeklyProgress || 0}%</p>
        </div>
      </div>

      {/* Today's habits section */}
      <div className="todays-habits">
        <h2>Today's Habits</h2>

        {habits.length === 0 ? (
          <div className="empty-state">
            <h3>No habits yet!</h3>
            <p>Create your first habit to start tracking your progress.</p>
            <button
              className="create-first-habit-btn"
              onClick={() => setShowCreateModal(true)}
            >
              Create Your First Habit
            </button>
          </div>
        ) : (
          <div className="habits-grid">
            {habits.map((habit) => (
              <div key={habit.id} className="habit-card">
                {/* TODO: Implement HabitCard component */}
                <div className="habit-header">
                  <h3>{habit.title}</h3>
                  <label className="habit-checkbox">
                    <input
                      type="checkbox"
                      checked={habit.completed_today || false}
                      onChange={() =>
                        handleHabitToggle(habit.id, habit.completed_today)
                      }
                    />
                    <span className="checkmark"></span>
                  </label>
                </div>

                <div className="habit-stats">
                  <span className="streak">
                    🔥 {habit.current_streak || 0} day streak
                  </span>
                  <span className="goal">
                    {habit.goal_type} goal: {habit.goal_value}x
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Weekly progress chart */}
      <div className="weekly-progress">
        <h2>This Week's Progress</h2>
        {/* TODO: Implement StreakChart component */}
        <div className="chart-placeholder">
          Chart will be implemented with recharts library
        </div>
      </div>

      {/* Quick actions */}
      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-btn">📊 View All Habits</button>
          <button className="action-btn">🏆 Join Challenges</button>
          <button className="action-btn">📈 View Analytics</button>
          <button className="action-btn">⚙️ Settings</button>
        </div>
      </div>

      {/* TODO: Implement CreateHabitModal */}
      {showCreateModal && (
        <div
          className="modal-backdrop"
          onClick={() => setShowCreateModal(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Habit</h2>
            <p>Modal content will be implemented</p>
            <button onClick={() => setShowCreateModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

// TODO: Helper function to calculate weekly progress
// function calculateWeeklyProgress(habits) {
//   const weekStart = startOfWeek(new Date());
//   const weekEnd = endOfWeek(new Date());
//
//   // Calculate completion percentage for this week
//   // This would require fetching habit logs for the week
//   return 0;
// }

export default Dashboard;

// IMPLEMENTATION TASKS:
// 1. Implement all TODO sections and components
// 2. Add CSS styling for responsive design
// 3. Create HabitCard component with animations
// 4. Implement CreateHabitModal with form validation
// 5. Add StreakChart using recharts library
// 6. Implement weekly progress calculation
// 7. Add drag-and-drop for habit reordering
// 8. Implement habit filtering and search
// 9. Add motivational quotes and achievements
// 10. Implement dark/light theme toggle
