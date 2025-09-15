# 🌱 Energy Leak Detector (Virtual Twin)

A modern React frontend application for detecting energy overconsumption and building a sustainable future. Built with React, TailwindCSS, Framer Motion, and Recharts.

## ✨ Features

### Welcome Page
- Full-screen gradient background with industrial/sustainability imagery
- Floating animated icons (energy bolts, leaf, plug, factory) using Framer Motion
- Smooth animations and transitions
- Responsive design

### Dashboard Page
- **Summary Cards**: Total energy consumption, expected vs actual comparison, leak detection count
- **Interactive Charts**: 
  - Line chart showing baseline vs actual consumption trends
  - Bar chart displaying per-appliance usage
  - Heatmap visualization of daily consumption patterns
- **Alerts Panel**: Scrollable list of flagged appliances with detailed information
- **Savings Widget**: Estimated cost and energy savings potential
- **Real-time Notifications**: Pop-up alerts for energy leaks with pulsing animations

## 🎨 Design System

- **Theme**: Blue-green gradient (#11998E → #38EF7D)
- **Alerts**: Strong red (#E63946) with pulsing glow effects
- **Typography**: Inter font family for modern, clean appearance
- **Animations**: Smooth Framer Motion transitions and hover effects
- **Responsive**: Mobile-first design with TailwindCSS

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm start
   ```

3. **Open your browser** and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── WelcomePage.js          # Landing page with animations
│   ├── Dashboard.js            # Main dashboard container
│   ├── SummaryCards.js         # Energy consumption summary
│   ├── ChartsSection.js        # Charts container
│   ├── AlertsPanel.js          # Energy leak alerts
│   ├── SavingsWidget.js        # Savings potential widget
│   ├── AlertNotification.js    # Pop-up notifications
│   └── charts/
│       ├── LineChart.js        # Recharts line chart
│       ├── BarChart.js         # Recharts bar chart
│       └── HeatmapChart.js     # Custom heatmap component
├── App.js                      # Main app with routing
├── index.js                    # React entry point
└── index.css                   # Global styles with TailwindCSS
```

## 🛠️ Technologies Used

- **React 18** - UI library
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Recharts** - Chart library
- **React Scripts** - Build tooling

## 🎯 Key Features Implemented

### Animations
- Floating icons on welcome page
- Smooth page transitions
- Hover effects on interactive elements
- Pulsing glow for critical alerts
- Pop-up notification animations

### Data Visualization
- Interactive line charts for consumption trends
- Bar charts for appliance-specific usage
- Color-coded heatmap for daily patterns
- Real-time data updates simulation

### Alert System
- Severity-based color coding (high/medium/low)
- Scrollable alerts panel
- Pop-up notifications for critical issues
- Progress bars showing overconsumption levels

### Responsive Design
- Mobile-first approach
- Grid layouts that adapt to screen size
- Touch-friendly interactive elements
- Optimized typography scaling

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to modify the color scheme:
```javascript
colors: {
  'teal': '#11998E',
  'green': '#38EF7D',
  'alert-red': '#E63946',
  // Add your custom colors
}
```

### Animations
Modify animation timings in `tailwind.config.js` or component files:
```javascript
animation: {
  'float': 'float 6s ease-in-out infinite',
  'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
  // Add custom animations
}
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ for a sustainable future 🌱