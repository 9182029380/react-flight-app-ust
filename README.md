# SharathAirline Flight Booking App

A modern, production-minded React flight booking application that demonstrates comprehensive React patterns including hooks, routing, forms, error boundaries, and more. Built as a learning-friendly example for developers new to React.

## 🎯 Project Overview

SharathAirline is a comprehensive flight booking application that showcases modern React development practices. It features a clean, responsive design with full booking functionality, demonstrating real-world React patterns that every developer should know.

## ✨ Core Features

- **Flight Search & Booking**: Search flights across major Indian cities with instant booking
- **User-Friendly Interface**: Clean, responsive design optimized for all devices
- **Real-time Data**: JSON server provides realistic flight data and booking management
- **Form Validation**: Robust form handling with Formik + Yup validation
- **State Management**: Demonstrates useState, useReducer, and custom hooks
- **Error Handling**: Comprehensive error boundaries and user-friendly error states
- **Local Storage**: Persistent booking data stored locally
- **Testing**: Unit tests demonstrating React Testing Library usage

## 🛠 Technology Stack

- **React 18+** - Modern React with hooks and concurrent features
- **React Router DOM** - Client-side routing and navigation
- **Formik + Yup** - Form handling and validation
- **Tailwind CSS** - Utility-first CSS framework
- **JSON Server** - Mock REST API for development
- **PropTypes** - Runtime type checking for React props
- **Vite** - Fast development build tool
- **Vitest + React Testing Library** - Testing framework

## 🏗 Project Structure

```
sharathairline/
├── db.json                 # JSON server database
├── package.json
├── README.md
├── vite.config.ts
├── tailwind.config.js
└── src/
    ├── main.tsx            # App entry with StrictMode
    ├── App.tsx             # Main app with routing
    ├── components/         # Reusable components
    │   ├── Header.tsx
    │   ├── Footer.tsx
    │   ├── FlightCard.tsx
    │   ├── ErrorBoundary.tsx
    │   └── QuickBookingPanel.tsx
    ├── hooks/              # Custom React hooks
    │   ├── useFetch.js
    │   └── useDebounce.js
    ├── pages/              # Route components
    │   ├── Home.tsx
    │   ├── Flights.tsx
    │   ├── FlightDetails.tsx
    │   ├── Bookings.tsx
    │   └── About.tsx
    └── test/               # Unit tests
        ├── setup.ts
        └── BookingForm.test.tsx
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation & Setup

1. **Clone and install dependencies**:
   ```bash
   git clone <repository-url>
   cd sharathairline
   npm install
   ```

2. **Start the JSON server** (in one terminal):
   ```bash
   npm run server
   ```
   This starts the API server at `http://localhost:3001`

3. **Start the React development server** (in another terminal):
   ```bash
   npm run dev
   ```
   This starts the app at `http://localhost:5173`

4. **Open your browser** and navigate to `http://localhost:5173`

### Alternative: Run both servers concurrently
```bash
npm run dev:full
```

## 📊 Sample Data

The `db.json` file contains realistic Indian flight data:

```json
{
  "flights": [
    {
      "id": 1,
      "airline": "SharathAirline",
      "flightNo": "SH100",
      "from": "Delhi (DEL)",
      "to": "Mumbai (BOM)",
      "departure": "2025-02-15T08:30:00",
      "arrival": "2025-02-15T10:15:00",
      "price": 4200,
      "seats": 120
    }
  ]
}
```

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run tests with UI:
```bash
npm run test:ui
```

## 🏗 Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🎓 Learning Highlights

This application demonstrates key React concepts:

### React Hooks Usage
- **useState**: Form state, UI state management
- **useEffect**: Data fetching, side effects, cleanup
- **useReducer**: Complex state management in useFetch
- **useMemo**: Performance optimization for filtered data
- **useRef**: DOM manipulation and focus management
- **Custom Hooks**: useFetch for data fetching, useDebounce for performance

### React Patterns
- **StrictMode**: Enabled in `main.tsx` - helps identify unsafe lifecycles and deprecated APIs
- **Error Boundaries**: Class component in `ErrorBoundary.tsx` catches rendering errors
- **Synthetic Events**: All event handlers use React's SyntheticEvent system
- **Conditional Rendering**: Loading states, empty states, error states throughout
- **Methods as Props**: Parent components pass handler functions to children
- **PropTypes**: Type validation for all reusable components

### Advanced Features
- **React Router**: Browser routing with useParams, useNavigate, useSearchParams
- **Form Handling**: Formik + Yup for robust form validation
- **Local Storage**: Persistent data storage for bookings
- **Error Handling**: Network errors, validation errors, and fallback UIs
- **Performance**: Debounced search, memoized computations

## 🎨 Styling Notes

The app uses Tailwind CSS for styling. To switch to plain CSS:

1. Remove Tailwind from `tailwind.config.js`
2. Replace `src/index.css` with custom CSS
3. Update component className props with regular CSS classes
4. Remove Tailwind dependencies from `package.json`

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px  
- Desktop: > 1024px

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start JSON server
- `npm run dev:full` - Start both servers concurrently
- `npm test` - Run test suite
- `npm run test:ui` - Run tests with UI

## 🎯 Key Learning Takeaways

1. **React StrictMode**: Notice duplicate console logs in development - this is intentional behavior to help identify side effects
2. **Synthetic Events**: All event handlers receive React's SyntheticEvent objects, not native events
3. **Error Boundaries**: Only catch errors during rendering - not in event handlers or async code
4. **Custom Hooks**: Reusable stateful logic that can be shared between components
5. **Performance**: useDebounce prevents excessive API calls, useMemo optimizes expensive computations

## 🤝 Contributing

This is an educational project. Feel free to:
- Add new features to practice React concepts
- Improve the UI/UX design
- Add more comprehensive tests
- Enhance accessibility features

## 📄 License

MIT License - feel free to use this code for learning and educational purposes.

---

**Happy Learning!** 🚀

This project demonstrates production-ready React patterns in a beginner-friendly way. Each component and hook is well-documented with comments explaining the "why" behind implementation choices.