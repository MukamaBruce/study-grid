# Nexus Grid - Enterprise Energy Dashboard

## 🎨 Design Philosophy

**Style**: Fallon Carrington luxury meets Tony Stark futuristic tech with subtle Rwandan geometric inspiration

**Color Palette**:
- Base: Obsidian Black (`#0A0A0B`)
- Surface: Dark Gray (`#121214`)
- Accent: Electric Blue (`#3B82F6`)
- Luxury: Gold (`#D4AF37`)
- Text: White (`#FFFFFF`) / Muted Gray (`#A1A1AA`)

**Typography**:
- Headings: Orbitron Bold (futuristic)
- Body: Inter (clean & readable)
- Metrics: Monospace (energy stats)

**Layout**: 8px grid system, 8px border radius

---

## 📁 Project Structure

```
/src/app/
├── components/
│   ├── CircularGauge.tsx       # Circular progress indicators
│   ├── GeometricBackground.tsx # Animated Rwandan-inspired patterns
│   ├── LoadingScreen.tsx       # Splash screen with animation
│   ├── NotificationPanel.tsx   # Slide-in notification panel
│   ├── Sidebar.tsx             # Navigation sidebar with animated tabs
│   ├── StatCard.tsx            # Dashboard metric cards with hover effects
│   ├── TileComponent.tsx       # Interactive walkway tiles
│   └── TopBar.tsx              # Global stats and user info
├── pages/
│   ├── Analytics.tsx           # Reports with multiple chart types
│   ├── DashboardHub.tsx        # Main dashboard with real-time data
│   ├── DesignSystem.tsx        # Component showcase (bonus)
│   ├── Settings.tsx            # User management & configuration
│   └── WalkwayDetail.tsx       # Detailed tile map view
├── App.tsx                     # Router provider
├── Layout.tsx                  # Main layout with sidebar + topbar
└── routes.tsx                  # Route configuration
```

---

## 🚀 Pages Overview

### 1. Dashboard Hub (`/`)
- **Real-time Stats**: Energy output, foot traffic, tile health, peak power
- **Charts**: Line chart (energy + traffic), pie chart (distribution), bar chart (efficiency)
- **Mini Tile Map**: Interactive 40-tile grid with status indicators
- **Circular Gauges**: Overall health, active walkways

### 2. Walkway Detail (`/walkways`)
- **Interactive Tile Map**: 60-tile grid with click-to-select
- **Tile Details Panel**: Status, output, maintenance dates
- **Historical Performance**: Area chart with daily/weekly/monthly views
- **Maintenance Logs**: Recent maintenance history
- **Cumulative Stats**: Daily, weekly, monthly output + efficiency

### 3. Analytics (`/analytics`)
- **Time Range Tabs**: Daily, Weekly, Monthly
- **Walkway Selector**: Global view or specific walkway
- **Multiple Charts**:
  - Energy trends (area chart)
  - Efficiency rate (line chart)
  - Traffic correlation (bar chart)
  - Walkway comparison (horizontal bar chart)
- **Top Performers**: Badge system (gold/silver/bronze)
- **Export Options**: PDF and CSV download buttons
- **Summary Stats**: Average output, peak efficiency, total traffic, active walkways

### 4. Settings (`/settings`)
- **User Management Tab**:
  - User list with roles (Admin, Operator, Analyst)
  - Permission matrix
  - Add/Edit/Delete users
- **Walkway Config Tab**:
  - Configure walkway locations
  - Add/Remove walkways
  - Status indicators
- **Notifications Tab**:
  - Toggle preferences for alerts
  - Critical alerts, maintenance reminders, reports
- **Theme Tab**:
  - Accent color customization
  - Live preview

---

## ✨ Key Features

### Animations & Interactions
- **Hover Effects**: Cards lift with glow on hover
- **Page Transitions**: Smooth fade-in animations
- **Tile Interactions**: Pulse for critical status, glow when selected
- **Chart Animations**: Animated entry transitions
- **Navigation**: Active tab indicator with smooth transition
- **Loading States**: Animated progress bars

### Visual Design
- **Geometric Patterns**: Subtle Rwandan-inspired diamond motifs
- **Gold Accents**: Minimal use on active items and badges
- **Glow Effects**: Blue glow on hover, animated shine overlays
- **Color-Coded Tiles**:
  - 🟢 Green: Excellent (95-100%)
  - 🔵 Blue: Good (70-94%)
  - 🟡 Yellow: Warning (40-69%)
  - 🔴 Red: Critical (<40%)
  - ⚫ Gray: Offline

### Data Visualization
- **Recharts Integration**: Line, Area, Bar, and Pie charts
- **Gradient Fills**: Blue-to-green gradients for energy data
- **Custom Tooltips**: Dark themed with blue borders
- **Responsive Charts**: Auto-sizing with ResponsiveContainer

### User Experience
- **8px Grid System**: Consistent spacing throughout
- **Accessible Navigation**: Clear active states
- **Search Functionality**: Expandable search bar in top bar
- **Live Indicators**: Pulsing dots for real-time status
- **Custom Scrollbars**: Blue-themed, minimal design

---

## 🎯 Component Highlights

### StatCard
- Multiple variants (default, success, warning, danger)
- Trend indicators with percentage change
- Hover animation with shadow glow
- Geometric pattern overlay
- Animated shimmer effect

### TileComponent
- 5 status levels with unique colors
- Pulse animation for critical tiles
- Click interaction with selection state
- Tooltip with tile info
- Inner glow for active tiles

### CircularGauge
- SVG-based progress circle
- Gradient stroke (blue to green)
- Animated entry transition
- Customizable size and max value
- Center value display

### NotificationPanel
- Slide-in from right with backdrop
- 4 notification types (info, warning, success, error)
- Color-coded icons and borders
- Timestamp and walkway links
- Smooth animations with Motion

---

## 🛠 Technical Stack

- **React 18.3.1** - UI library
- **React Router 7** - Multi-page navigation
- **Motion (Framer Motion)** - Animations
- **Recharts** - Charts and graphs
- **Lucide React** - Icons
- **Tailwind CSS v4** - Styling
- **TypeScript** - Type safety

---

## 📊 Mock Data Structure

All data is currently mocked with realistic values:
- Energy output ranges: 280-1,240 kWh
- Efficiency: 85-97%
- Traffic: 45-680 people
- Tiles: 60 per walkway, 5 status levels
- Users: 3 roles with different permissions
- Walkways: 5 configured locations

---

## 🎨 Design Tokens

```css
--color-obsidian: #0A0A0B
--color-surface: #121214
--color-electric-blue: #3B82F6
--color-gold: #D4AF37
--color-white: #FFFFFF
--color-muted-gray: #A1A1AA
--radius: 8px
--font-heading: 'Orbitron', sans-serif
--font-body: 'Inter', sans-serif
--font-mono: 'Courier New', monospace
```

---

## 🚦 Status & Health Indicators

Throughout the dashboard:
- 🟢 Live dot (pulsing): System operational
- 🔵 Blue accent: Primary actions
- 🟡 Yellow: Warnings and maintenance needed
- 🔴 Red: Critical alerts
- ⚡ Lightning icon: Energy/power related
- 👤 User icon: Profile and permissions

---

## 🎬 Animation Details

- **Entry Animations**: Staggered with 0.1s delays
- **Hover Scale**: 1.02-1.05x on cards
- **Transition Duration**: 300ms for colors, 200ms for transforms
- **Easing**: cubic-bezier(0.4, 0, 0.2, 1)
- **Infinite Rotations**: Logo (20s), geometric shapes (20-30s)

---

## 💡 Future Enhancements (Optional)

- Real-time WebSocket integration
- User authentication system
- Advanced filtering and sorting
- Historical data export
- Mobile responsive optimizations
- Dark/light mode toggle
- Multi-language support
- Advanced analytics with AI insights

---

**Built with ⚡ energy and 💎 precision for enterprise-grade performance monitoring.**
