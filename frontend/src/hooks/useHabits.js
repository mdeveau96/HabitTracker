import { useState, useEffect } from "react";
import { api } from "../services/api";
import toast from "react-hot-toast";

// TODO: Implement useHabits hook for managing habits
export function useHabits() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all habits
  const fetchHabits = async () => {
    // TODO: Implement habit fetching
    // try {
    //   setLoading(true);
    //   const response = await api.getHabits();
    //   setHabits(response.data);
    //   setError(null);
    // } catch (err) {
    //   setError(err.response?.data?.message || 'Failed to fetch habits');
    //   toast.error('Failed to load habits');
    // } finally {
    //   setLoading(false);
    // }
  };

  // Create new habit
  const createHabit = async (habitData) => {
    // TODO: Implement habit creation
    // try {
    //   const response = await api.createHabit(habitData);
    //   setHabits(prev => [...prev, response.data]);
    //   toast.success('Habit created successfully!');
    //   return { success: true, data: response.data };
    // } catch (err) {
    //   const message = err.response?.data?.message || 'Failed to create habit';
    //   toast.error(message);
    //   return { success: false, error: message };
    // }
  };

  // Update habit
  const updateHabit = async (habitId, updates) => {
    // TODO: Implement habit update
    // try {
    //   const response = await api.updateHabit(habitId, updates);
    //   setHabits(prev => prev.map(habit =>
    //     habit.id === habitId ? response.data : habit
    //   ));
    //   toast.success('Habit updated successfully!');
    //   return { success: true, data: response.data };
    // } catch (err) {
    //   const message = err.response?.data?.message || 'Failed to update habit';
    //   toast.error(message);
    //   return { success: false, error: message };
    // }
  };

  // Delete habit
  const deleteHabit = async (habitId) => {
    // TODO: Implement habit deletion
    // try {
    //   await api.deleteHabit(habitId);
    //   setHabits(prev => prev.filter(habit => habit.id !== habitId));
    //   toast.success('Habit deleted successfully!');
    //   return { success: true };
    // } catch (err) {
    //   const message = err.response?.data?.message || 'Failed to delete habit';
    //   toast.error(message);
    //   return { success: false, error: message };
    // }
  };

  // Log habit completion
  const logHabit = async (habitId, logData) => {
    // TODO: Implement habit logging
    // try {
    //   const response = await api.logHabit(habitId, logData);
    //   // Update the habit in state to reflect completion
    //   setHabits(prev => prev.map(habit =>
    //     habit.id === habitId ? { ...habit, completed_today: logData.completed } : habit
    //   ));
    //   toast.success(logData.completed ? 'Habit completed!' : 'Habit unchecked');
    //   return { success: true, data: response.data };
    // } catch (err) {
    //   const message = err.response?.data?.message || 'Failed to log habit';
    //   toast.error(message);
    //   return { success: false, error: message };
    // }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  return {
    habits,
    loading,
    error,
    createHabit,
    updateHabit,
    deleteHabit,
    logHabit,
    refetch: fetchHabits,
  };
}

// TODO: Implement useHabitLogs hook for fetching habit history
export function useHabitLogs(habitId, fromDate, toDate) {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLogs = async () => {
    // TODO: Implement habit logs fetching
    // if (!habitId) return;
    //
    // try {
    //   setLoading(true);
    //   const response = await api.getHabitLogs(habitId, fromDate, toDate);
    //   setLogs(response.data);
    //   setError(null);
    // } catch (err) {
    //   setError(err.response?.data?.message || 'Failed to fetch habit logs');
    // } finally {
    //   setLoading(false);
    // }
  };

  useEffect(() => {
    fetchLogs();
  }, [habitId, fromDate, toDate]);

  return { logs, loading, error, refetch: fetchLogs };
}

// TODO: Implement useChallenges hook for managing challenges
export function useChallenges() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch challenges
  const fetchChallenges = async () => {
    // TODO: Implement challenges fetching
    // try {
    //   setLoading(true);
    //   const response = await api.getChallenges();
    //   setChallenges(response.data);
    //   setError(null);
    // } catch (err) {
    //   setError(err.response?.data?.message || 'Failed to fetch challenges');
    //   toast.error('Failed to load challenges');
    // } finally {
    //   setLoading(false);
    // }
  };

  // Create challenge
  const createChallenge = async (challengeData) => {
    // TODO: Implement challenge creation
    // Similar to createHabit implementation
  };

  // Join challenge
  const joinChallenge = async (challengeId) => {
    // TODO: Implement joining challenge
    // try {
    //   const response = await api.joinChallenge(challengeId);
    //   // Update challenges state to reflect membership
    //   toast.success('Successfully joined challenge!');
    //   return { success: true, data: response.data };
    // } catch (err) {
    //   const message = err.response?.data?.message || 'Failed to join challenge';
    //   toast.error(message);
    //   return { success: false, error: message };
    // }
  };

  useEffect(() => {
    fetchChallenges();
  }, []);

  return {
    challenges,
    loading,
    error,
    createChallenge,
    joinChallenge,
    refetch: fetchChallenges,
  };
}

// IMPLEMENTATION TASKS:
// 1. Uncomment and implement all TODO sections
// 2. Add proper error handling and loading states
// 3. Implement optimistic updates for better UX
// 4. Add caching and data synchronization
// 5. Implement real-time updates with WebSockets
// 6. Add pagination for large datasets
// 7. Implement local storage backup for offline usage
// 8. Add retry logic for failed requests
// 9. Write unit tests for each hook
