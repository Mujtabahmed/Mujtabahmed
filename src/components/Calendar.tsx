import React, { useState, useEffect } from 'react';
import '../styles/Calendar.css';

interface Reminder {
  id: string;
  date: string;
  [key: string]: any;
}

interface WorkoutEntry {
  date: string;
  [key: string]: any;
}

interface DietEntry {
  date: string;
  [key: string]: any;
}

const Calendar: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [workouts, setWorkouts] = useState<WorkoutEntry[]>([]);
  const [dietEntries, setDietEntries] = useState<DietEntry[]>([]);

  // Load data from localStorage
  useEffect(() => {
    const storedReminders = localStorage.getItem('reminders');
    const storedWorkouts = localStorage.getItem('workouts');
    const storedDiet = localStorage.getItem('dietEntries');

    if (storedReminders) setReminders(JSON.parse(storedReminders));
    if (storedWorkouts) setWorkouts(JSON.parse(storedWorkouts));
    if (storedDiet) setDietEntries(JSON.parse(storedDiet));
  }, []);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getDateString = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.toISOString().split('T')[0];
  };

  const getActivityCount = (dateStr: string) => {
    let count = 0;
    if (reminders.some((r) => r.date === dateStr && !r.completed)) count++;
    if (workouts.some((w) => w.date === dateStr)) count++;
    if (dietEntries.some((d) => d.date === dateStr)) count++;
    return count;
  };

  const getActivityDetails = (dateStr: string) => {
    const details: { type: string; count: number }[] = [];

    const reminderCount = reminders.filter((r) => r.date === dateStr && !r.completed).length;
    if (reminderCount > 0) details.push({ type: 'Reminders', count: reminderCount });

    const workoutCount = workouts.filter((w) => w.date === dateStr).length;
    if (workoutCount > 0) details.push({ type: 'Workouts', count: workoutCount });

    const dietCount = dietEntries.filter((d) => d.date === dateStr).length;
    if (dietCount > 0) details.push({ type: 'Meals', count: dietCount });

    return details;
  };

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const days = [];

  // Empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Cells for each day of the month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const goToToday = () => {
    setCurrentMonth(new Date());
  };

  const monthName = currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={previousMonth} className="nav-btn">
          ← Previous
        </button>
        <div className="month-info">
          <h2>{monthName}</h2>
          <button onClick={goToToday} className="today-btn">
            Today
          </button>
        </div>
        <button onClick={nextMonth} className="nav-btn">
          Next →
        </button>
      </div>

      <div className="calendar-legend">
        <div className="legend-item">
          <div className="legend-color free"></div>
          <span>Free Day</span>
        </div>
        <div className="legend-item">
          <div className="legend-color busy"></div>
          <span>Busy (Has Activities)</span>
        </div>
        <div className="legend-item">
          <div className="legend-color very-busy"></div>
          <span>Very Busy (Multiple Activities)</span>
        </div>
      </div>

      <div className="calendar-wrapper">
        <div className="calendar-grid">
          {/* Weekday headers */}
          <div className="weekday-header">Sun</div>
          <div className="weekday-header">Mon</div>
          <div className="weekday-header">Tue</div>
          <div className="weekday-header">Wed</div>
          <div className="weekday-header">Thu</div>
          <div className="weekday-header">Fri</div>
          <div className="weekday-header">Sat</div>

          {/* Calendar days */}
          {days.map((day, index) => {
            if (!day) {
              return <div key={`empty-${index}`} className="calendar-day empty"></div>;
            }

            const dateStr = getDateString(day);
            const activityCount = getActivityCount(dateStr);
            const details = getActivityDetails(dateStr);
            const isToday =
              day === new Date().getDate() &&
              currentMonth.getMonth() === new Date().getMonth() &&
              currentMonth.getFullYear() === new Date().getFullYear();

            let dayClass = 'calendar-day';
            if (isToday) dayClass += ' today';
            if (activityCount === 0) dayClass += ' free';
            else if (activityCount === 1) dayClass += ' busy';
            else dayClass += ' very-busy';

            return (
              <div key={day} className={dayClass}>
                <div className="day-number">{day}</div>
                {activityCount > 0 && (
                  <div className="activity-indicator">
                    {activityCount > 1 && <span className="count">{activityCount}</span>}
                  </div>
                )}
                {details.length > 0 && (
                  <div className="activity-details">
                    {details.map((detail, i) => (
                      <div key={i} className="detail-item">
                        {detail.type === 'Reminders' && '📝'}
                        {detail.type === 'Workouts' && '💪'}
                        {detail.type === 'Meals' && '🥗'}
                        {' '}
                        {detail.count}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="calendar-stats">
        <div className="stats-card">
          <h4>📊 This Month Stats</h4>
          <div className="stats-details">
            <p>
              <strong>Free Days:</strong>{' '}
              {days.filter((day) => day && getActivityCount(getDateString(day)) === 0).length}
            </p>
            <p>
              <strong>Busy Days:</strong>{' '}
              {days.filter((day) => day && getActivityCount(getDateString(day)) > 0).length}
            </p>
            <p>
              <strong>Total Reminders:</strong>{' '}
              {reminders.filter((r) => {
                const rDate = new Date(r.date);
                return (
                  rDate.getMonth() === currentMonth.getMonth() &&
                  rDate.getFullYear() === currentMonth.getFullYear() &&
                  !r.completed
                );
              }).length}
            </p>
            <p>
              <strong>Total Workouts:</strong>{' '}
              {workouts.filter((w) => {
                const wDate = new Date(w.date);
                return (
                  wDate.getMonth() === currentMonth.getMonth() &&
                  wDate.getFullYear() === currentMonth.getFullYear()
                );
              }).length}
            </p>
          </div>
        </div>

        <div className="stats-card">
          <h4>💡 Recommendations</h4>
          <div className="recommendations">
            <p>🎯 You have {days.filter((day) => day && getActivityCount(getDateString(day)) === 0).length} free days</p>
            <p>✨ Stay consistent with your fitness routine</p>
            <p>🥗 Plan your meals in advance for better diet management</p>
            <p>📌 Set reminders for important tasks</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
