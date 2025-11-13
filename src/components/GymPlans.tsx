import React, { useState, useEffect } from 'react';
import '../styles/GymPlans.css';

interface WorkoutEntry {
  id: string;
  date: string;
  exercise: string;
  sets: number;
  reps: number;
  duration: number;
  notes: string;
}

const GymPlans: React.FC = () => {
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>([]);
  const [date, setDate] = useState('');
  const [exercise, setExercise] = useState('');
  const [sets, setSets] = useState('3');
  const [reps, setReps] = useState('10');
  const [duration, setDuration] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  // Load workouts from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('workouts');
    if (stored) {
      setWorkouts(JSON.parse(stored));
    }
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
    setSelectedDate(today);
  }, []);

  // Save workouts to localStorage
  useEffect(() => {
    localStorage.setItem('workouts', JSON.stringify(workouts));
  }, [workouts]);

  const handleAddWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exercise.trim() || !duration) {
      alert('Please fill in exercise and duration');
      return;
    }

    const newWorkout: WorkoutEntry = {
      id: Date.now().toString(),
      date,
      exercise,
      sets: parseInt(sets) || 0,
      reps: parseInt(reps) || 0,
      duration: parseInt(duration),
      notes,
    };

    setWorkouts([...workouts, newWorkout]);
    setExercise('');
    setSets('3');
    setReps('10');
    setDuration('');
    setNotes('');
  };

  const deleteWorkout = (id: string) => {
    setWorkouts(workouts.filter((workout) => workout.id !== id));
  };

  const getTodayStats = () => {
    const todayWorkouts = workouts.filter((w) => w.date === selectedDate);
    const totalDuration = todayWorkouts.reduce((sum, w) => sum + w.duration, 0);
    const totalExercises = todayWorkouts.length;

    return { todayWorkouts, totalDuration, totalExercises };
  };

  const getWeeklyStats = () => {
    const today = new Date(selectedDate);
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay());

    let workoutDays = 0;
    let totalMinutes = 0;

    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      const dayWorkouts = workouts.filter((w) => w.date === dateStr);
      if (dayWorkouts.length > 0) {
        workoutDays++;
        totalMinutes += dayWorkouts.reduce((sum, w) => sum + w.duration, 0);
      }
    }

    return { workoutDays, totalMinutes };
  };

  const { todayWorkouts, totalDuration, totalExercises } = getTodayStats();
  const { workoutDays, totalMinutes } = getWeeklyStats();

  return (
    <div className="gym-container">
      <div className="gym-form-section">
        <h2>Log Your Workout</h2>
        <form onSubmit={handleAddWorkout} className="gym-form">
          <div className="form-row">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="form-input"
            />
            <input
              type="text"
              placeholder="Exercise (e.g., Bench Press)"
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-row">
            <input
              type="number"
              placeholder="Sets"
              value={sets}
              onChange={(e) => setSets(e.target.value)}
              className="form-input"
              min="1"
            />
            <input
              type="number"
              placeholder="Reps"
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              className="form-input"
              min="1"
            />
            <input
              type="number"
              placeholder="Duration (minutes)"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="form-input"
              min="1"
            />
          </div>
          <div className="form-row">
            <textarea
              placeholder="Notes (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="form-textarea"
              rows={2}
            />
          </div>
          <button type="submit" className="btn-primary">
            Add Workout
          </button>
        </form>
      </div>

      <div className="gym-stats-section">
        <div className="stats-container">
          <div className="stats-box">
            <h3>Today's Stats</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{totalDuration}</div>
                <div className="stat-label">Minutes</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{totalExercises}</div>
                <div className="stat-label">Exercises</div>
              </div>
            </div>
          </div>

          <div className="stats-box">
            <h3>This Week</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-value">{workoutDays}</div>
                <div className="stat-label">Workout Days</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{totalMinutes}</div>
                <div className="stat-label">Total Minutes</div>
              </div>
            </div>
          </div>
        </div>

        <div className="date-selector">
          <label>View date: </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="form-input"
          />
        </div>
      </div>

      <div className="workouts-section">
        <h3>Workouts for {selectedDate}</h3>
        {todayWorkouts.length === 0 ? (
          <p className="empty-message">No workouts logged for this date</p>
        ) : (
          <div className="workouts-list">
            {todayWorkouts.map((workout) => (
              <div key={workout.id} className="workout-card">
                <div className="workout-header">
                  <h4>💪 {workout.exercise}</h4>
                  <button
                    onClick={() => deleteWorkout(workout.id)}
                    className="btn-icon btn-delete"
                  >
                    ✕
                  </button>
                </div>
                <div className="workout-details">
                  <div className="detail">
                    <span className="label">Sets:</span>
                    <span className="value">{workout.sets}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Reps:</span>
                    <span className="value">{workout.reps}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Duration:</span>
                    <span className="value">{workout.duration} min</span>
                  </div>
                </div>
                {workout.notes && (
                  <div className="workout-notes">
                    <strong>Notes:</strong> {workout.notes}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GymPlans;
