import React, { useState, useEffect } from 'react';
import '../styles/DietPlans.css';

interface DietEntry {
  id: string;
  date: string;
  meal: string;
  items: string;
  calories: number;
}

const DietPlans: React.FC = () => {
  const [dietEntries, setDietEntries] = useState<DietEntry[]>([]);
  const [date, setDate] = useState('');
  const [meal, setMeal] = useState('breakfast');
  const [items, setItems] = useState('');
  const [calories, setCalories] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  // Load diet entries from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('dietEntries');
    if (stored) {
      setDietEntries(JSON.parse(stored));
    }
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
    setSelectedDate(today);
  }, []);

  // Save diet entries to localStorage
  useEffect(() => {
    localStorage.setItem('dietEntries', JSON.stringify(dietEntries));
  }, [dietEntries]);

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!items.trim() || !calories) {
      alert('Please fill in items and calories');
      return;
    }

    const newEntry: DietEntry = {
      id: Date.now().toString(),
      date,
      meal,
      items,
      calories: parseInt(calories),
    };

    setDietEntries([...dietEntries, newEntry]);
    setItems('');
    setCalories('');
  };

  const deleteEntry = (id: string) => {
    setDietEntries(dietEntries.filter((entry) => entry.id !== id));
  };

  const getTodayStats = () => {
    const todayEntries = dietEntries.filter((entry) => entry.date === selectedDate);
    const totalCalories = todayEntries.reduce((sum, entry) => sum + entry.calories, 0);
    const mealCounts = {
      breakfast: todayEntries.filter((e) => e.meal === 'breakfast').length,
      lunch: todayEntries.filter((e) => e.meal === 'lunch').length,
      dinner: todayEntries.filter((e) => e.meal === 'dinner').length,
      snacks: todayEntries.filter((e) => e.meal === 'snacks').length,
    };

    return { todayEntries, totalCalories, mealCounts };
  };

  const { todayEntries, totalCalories, mealCounts } = getTodayStats();

  return (
    <div className="diet-container">
      <div className="diet-form-section">
        <h2>Log Your Meal</h2>
        <form onSubmit={handleAddEntry} className="diet-form">
          <div className="form-row">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="form-input"
            />
            <select
              value={meal}
              onChange={(e) => setMeal(e.target.value)}
              className="form-input"
            >
              <option value="breakfast">🌅 Breakfast</option>
              <option value="lunch">🌤️ Lunch</option>
              <option value="dinner">🌙 Dinner</option>
              <option value="snacks">🍿 Snacks</option>
            </select>
          </div>
          <div className="form-row">
            <input
              type="text"
              placeholder="What did you eat? (e.g., Chicken rice with vegetables)"
              value={items}
              onChange={(e) => setItems(e.target.value)}
              className="form-input"
            />
            <input
              type="number"
              placeholder="Calories"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              className="form-input"
              min="0"
            />
          </div>
          <button type="submit" className="btn-primary">
            Log Meal
          </button>
        </form>
      </div>

      <div className="diet-content">
        <div className="diet-stats">
          <h3>Daily Stats for {selectedDate}</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{totalCalories}</div>
              <div className="stat-label">Total Calories</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{mealCounts.breakfast}</div>
              <div className="stat-label">🌅 Breakfasts</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{mealCounts.lunch}</div>
              <div className="stat-label">🌤️ Lunches</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{mealCounts.dinner}</div>
              <div className="stat-label">🌙 Dinners</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{mealCounts.snacks}</div>
              <div className="stat-label">🍿 Snacks</div>
            </div>
          </div>
        </div>

        <div className="diet-date-selector">
          <label>View date: </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="form-input"
          />
        </div>

        <div className="diet-entries-section">
          <h3>Meals for {selectedDate}</h3>
          {todayEntries.length === 0 ? (
            <p className="empty-message">No meals logged for this date</p>
          ) : (
            <div className="meals-list">
              {['breakfast', 'lunch', 'dinner', 'snacks'].map((mealType) => {
                const mealEntries = todayEntries.filter((e) => e.meal === mealType);
                if (mealEntries.length === 0) return null;

                const mealEmojis: { [key: string]: string } = {
                  breakfast: '🌅',
                  lunch: '🌤️',
                  dinner: '🌙',
                  snacks: '🍿',
                };

                return (
                  <div key={mealType} className="meal-section">
                    <h4>{mealEmojis[mealType]} {mealType.charAt(0).toUpperCase() + mealType.slice(1)}</h4>
                    {mealEntries.map((entry) => (
                      <div key={entry.id} className="meal-card">
                        <div className="meal-content">
                          <p className="meal-items">{entry.items}</p>
                          <p className="meal-calories">🔥 {entry.calories} kcal</p>
                        </div>
                        <button
                          onClick={() => deleteEntry(entry.id)}
                          className="btn-icon btn-delete"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DietPlans;
