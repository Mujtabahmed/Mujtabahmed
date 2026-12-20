# 📱 Memory Reminder App

A comprehensive web application to help you manage reminders, maintain diet plans, track gym workouts, and visualize your schedule with an interactive calendar.

## Features

### 📝 **Reminders**
- Create, manage, and track reminders with titles and descriptions
- Set dates and times for important tasks
- Mark reminders as complete
- View upcoming and completed reminders separately
- All data persists in browser's local storage

### 🥗 **Diet Plans**
- Log meals and track calorie intake
- Track meals by type: Breakfast, Lunch, Dinner, and Snacks
- View daily nutrition statistics
- Monitor total calories consumed
- View meal history by date

### 💪 **Gym Plans**
- Log workouts with exercise details
- Track sets, reps, and duration
- Add notes to workouts for tracking progress
- View daily and weekly workout statistics
- Monitor total workout time and frequency

### 📅 **Calendar**
- Visual calendar showing free and busy days
- Color-coded days based on activity level:
  - 🟢 **Green (Free)**: No activities scheduled
  - 🟡 **Yellow (Busy)**: One or more activities
  - 🔴 **Red (Very Busy)**: Multiple activities
- View all activities on a specific date
- Navigate between months
- Monthly statistics and insights

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Mujtabahmed
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to that URL

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Project Structure

```
Mujtabahmed/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── Reminders.tsx       # Reminders feature component
│   │   ├── DietPlans.tsx       # Diet tracking component
│   │   ├── GymPlans.tsx        # Gym workouts component
│   │   └── Calendar.tsx        # Calendar with schedule view
│   ├── styles/
│   │   ├── Reminders.css       # Reminders styles
│   │   ├── DietPlans.css       # Diet plans styles
│   │   ├── GymPlans.css        # Gym plans styles
│   │   └── Calendar.css        # Calendar styles
│   ├── App.tsx                 # Main app component with navigation
│   ├── App.css                 # Main app styles
│   └── index.tsx               # React entry point
├── package.json                # Project dependencies
├── tsconfig.json               # TypeScript configuration
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

## Usage

### Adding a Reminder
1. Navigate to the **Reminders** tab
2. Fill in the reminder title and optional description
3. Select a date and optionally a time
4. Click "Add Reminder"
5. Your reminder appears in the "Upcoming Reminders" section

### Logging a Meal
1. Navigate to the **Diet Plans** tab
2. Select a date and meal type
3. Enter what you ate and the calorie count
4. Click "Log Meal"
5. View your daily statistics and meal history

### Logging a Workout
1. Navigate to the **Gym Plans** tab
2. Select a date and enter exercise details
3. Specify sets, reps, and duration
4. Optionally add workout notes
5. Click "Add Workout"
6. View your daily and weekly statistics

### Checking Your Schedule
1. Navigate to the **Calendar** tab
2. Browse through months using Previous/Next buttons
3. View color-coded days to see busy and free dates
4. Click on any date to see details of activities
5. Review monthly statistics and recommendations

## Data Storage

All data is stored in your browser's **localStorage**. This means:
- ✅ Data persists across sessions
- ✅ No account login required
- ✅ Private - data stays on your device
- ⚠️ Clearing browser cache will delete data

### Data Keys
- `reminders`: Array of reminder entries
- `dietEntries`: Array of meal logs
- `workouts`: Array of workout logs

## Technologies Used

- **React 18**: UI framework
- **TypeScript**: Type-safe JavaScript
- **CSS3**: Modern styling with gradients and animations
- **LocalStorage API**: Client-side data persistence

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers supported

## Features Overview

### Smart Statistics
- **Daily Tracking**: Monitor your progress each day
- **Weekly Analysis**: See workout frequency and consistency
- **Calendar Insights**: Identify patterns in your schedule

### User-Friendly Design
- Intuitive navigation with tab-based interface
- Responsive design works on mobile and desktop
- Color-coded indicators for quick visual understanding
- Smooth animations and transitions

### Data Management
- Add, view, and delete entries
- Mark reminders as complete
- Browse historical data
- Filter by date

## Tips for Best Experience

1. **Mobile Friendly**: Use on your phone for on-the-go logging
2. **Daily Habit**: Check reminders and log activities daily
3. **Calendar Review**: Weekly calendar review helps identify patterns
4. **Goal Setting**: Use statistics to set realistic fitness and diet goals
5. **Backup**: Periodically screenshot important data as backup

## Keyboard Shortcuts (Future Enhancement)

Currently not implemented, but planned:
- `Ctrl+N`: New reminder
- `Ctrl+L`: Log meal
- `Ctrl+W`: Log workout

## Known Limitations

- No cloud sync (local storage only)
- No multi-device sync
- No recurring reminders/events
- No export/import functionality

## Future Enhancements

- [ ] Cloud synchronization
- [ ] Multi-device support
- [ ] Data export (CSV, PDF)
- [ ] Recurring reminders and workouts
- [ ] Social sharing
- [ ] Dark mode theme
- [ ] Goal tracking and analytics
- [ ] Notifications and alerts
- [ ] Recipe suggestions based on logged meals
- [ ] Workout program templates

## Troubleshooting

### App not loading?
- Clear browser cache and reload
- Try a different browser
- Check browser console for errors

### Data disappeared?
- Check if localStorage is enabled in your browser
- Private/Incognito mode may not persist data
- Try clearing specific site data instead of all cache

### Performance issues?
- If you have many entries, consider archiving old data
- Close other browser tabs
- Restart your browser

## Contributing

Feel free to fork and create pull requests with improvements!

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, bugs, or feature requests, please create an issue in the repository.

---

**Happy organizing! 🎉**

Made with ❤️ to help you stay productive and healthy.
