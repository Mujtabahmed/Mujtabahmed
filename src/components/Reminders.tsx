import React, { useState, useEffect } from 'react';
import '../styles/Reminders.css';

interface Reminder {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  completed: boolean;
}

const Reminders: React.FC = () => {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  // Load reminders from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('reminders');
    if (stored) {
      setReminders(JSON.parse(stored));
    }
  }, []);

  // Save reminders to localStorage
  useEffect(() => {
    localStorage.setItem('reminders', JSON.stringify(reminders));
  }, [reminders]);

  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) {
      alert('Please fill in title and date');
      return;
    }

    const newReminder: Reminder = {
      id: Date.now().toString(),
      title,
      description,
      date,
      time,
      completed: false,
    };

    setReminders([...reminders, newReminder]);
    setTitle('');
    setDescription('');
    setDate('');
    setTime('');
  };

  const toggleComplete = (id: string) => {
    setReminders(
      reminders.map((rem) =>
        rem.id === id ? { ...rem, completed: !rem.completed } : rem
      )
    );
  };

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter((rem) => rem.id !== id));
  };

  const upcomingReminders = reminders
    .filter((rem) => !rem.completed)
    .sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime());

  const completedReminders = reminders.filter((rem) => rem.completed);

  return (
    <div className="reminders-container">
      <div className="reminders-form-section">
        <h2>Add New Reminder</h2>
        <form onSubmit={handleAddReminder} className="reminder-form">
          <div className="form-row">
            <input
              type="text"
              placeholder="Reminder title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-row">
            <textarea
              placeholder="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="form-textarea"
              rows={2}
            />
          </div>
          <div className="form-row">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="form-input"
            />
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="form-input"
            />
          </div>
          <button type="submit" className="btn-primary">
            Add Reminder
          </button>
        </form>
      </div>

      <div className="reminders-list-section">
        <div className="reminders-column">
          <h3>📌 Upcoming Reminders ({upcomingReminders.length})</h3>
          <div className="reminders-list">
            {upcomingReminders.length === 0 ? (
              <p className="empty-message">No upcoming reminders</p>
            ) : (
              upcomingReminders.map((reminder) => (
                <div key={reminder.id} className="reminder-card">
                  <div className="reminder-content">
                    <h4>{reminder.title}</h4>
                    {reminder.description && <p>{reminder.description}</p>}
                    <div className="reminder-datetime">
                      <span>📅 {reminder.date}</span>
                      {reminder.time && <span>🕐 {reminder.time}</span>}
                    </div>
                  </div>
                  <div className="reminder-actions">
                    <button
                      onClick={() => toggleComplete(reminder.id)}
                      className="btn-icon btn-complete"
                      title="Mark complete"
                    >
                      ✓
                    </button>
                    <button
                      onClick={() => deleteReminder(reminder.id)}
                      className="btn-icon btn-delete"
                      title="Delete"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="reminders-column">
          <h3>✅ Completed ({completedReminders.length})</h3>
          <div className="reminders-list">
            {completedReminders.length === 0 ? (
              <p className="empty-message">No completed reminders</p>
            ) : (
              completedReminders.map((reminder) => (
                <div key={reminder.id} className="reminder-card completed">
                  <div className="reminder-content">
                    <h4>{reminder.title}</h4>
                    {reminder.description && <p>{reminder.description}</p>}
                  </div>
                  <button
                    onClick={() => deleteReminder(reminder.id)}
                    className="btn-icon btn-delete"
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reminders;
