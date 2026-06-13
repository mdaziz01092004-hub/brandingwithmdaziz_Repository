# Branding With MD Aziz - Development Guide

## Quick Start

### Start Both Servers
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Project Overview

This is a full-stack digital marketing website built with:

### Frontend Stack
- **React 18** - UI library
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - React animations
- **Zustand** - State management
- **Axios** - HTTP client
- **React Router** - Routing

### Backend Stack
- **Express.js** - Web framework
- **PostgreSQL** - Database
- **Node.js** - Runtime environment
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

## Database Setup

### Create PostgreSQL Database
```sql
CREATE DATABASE branding_db;
```

### Run Migrations
```bash
cd backend
npm run migrate
```

### Seed Data (Optional)
```bash
cd backend
npm run seed
```

## API Integration

The frontend communicates with the backend via Axios at `/api/v1/*` endpoints.

### API Services Location
- `frontend/src/services/api.js` - All API calls
- `frontend/src/context/store.js` - Global state management

## Components Architecture

### Folder Structure
```
frontend/src/
├── components/
│   ├── common/       # Reusable components (Navigation, Footer, etc.)
│   └── sections/     # Page sections (Hero, Services, etc.)
├── pages/            # Full page components
├── layouts/          # Layout wrappers
├── hooks/            # Custom React hooks
├── services/         # API services
├── context/          # Global state (Zustand stores)
├── utils/            # Utility functions and animations
└── styles/           # Global CSS and Tailwind config
```

## Adding New Pages

1. Create page component in `src/pages/PageName.jsx`
2. Add route in `src/App.jsx`
3. Update navigation links in `src/components/common/Navigation.jsx`

## Adding New API Endpoints

1. Create controller in `backend/src/controllers/`
2. Create model in `backend/src/models/`
3. Create routes in `backend/src/routes/`
4. Add API service in `frontend/src/services/api.js`
5. Create Zustand store in `frontend/src/context/store.js`

## Environment Variables

### Backend `.env`
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=branding_db
DB_USER=postgres
DB_PASSWORD=yourpassword
NODE_ENV=development
PORT=5000
JWT_SECRET=your_secret_key
CORS_ORIGIN=http://localhost:3000
```

### Frontend `.env`
```
VITE_API_URL=http://localhost:5000/api/v1
VITE_APP_NAME=Branding With MD Aziz
VITE_APP_URL=http://localhost:3000
```

## Performance Tips

1. **Code Splitting**: Vite automatically splits code by route
2. **Image Optimization**: Use placeholder images or optimize with tools
3. **Lazy Loading**: Use React.lazy() for components
4. **Caching**: Implement HTTP caching headers
5. **Database**: Use indexes on frequently queried columns

## Common Tasks

### Add Animation to Component
```jsx
import { motion } from 'framer-motion';
import { fadeInUpVariants } from '../utils/animations';

<motion.div variants={fadeInUpVariants}>
  Content here
</motion.div>
```

### Fetch Data in Component
```jsx
import { useServicesStore } from '../context/store';

const MyComponent = () => {
  const { services, fetchServices } = useServicesStore();
  
  useEffect(() => {
    fetchServices();
  }, []);
};
```

### Add New Service to API
```bash
POST /api/v1/services
{
  "title": "Service Name",
  "description": "Description",
  "icon": "🎯",
  "features": ["Feature 1", "Feature 2"],
  "price": 1500,
  "duration": "Monthly"
}
```

## Debugging

### Debug Backend
```bash
cd backend
npm run dev
# Check console output for API requests
```

### Debug Frontend
```bash
cd frontend
npm run dev
# Open browser DevTools (F12)
# Check Network tab for API calls
# Check Console for errors
```

## Production Build

### Backend
```bash
cd backend
npm start
# Server runs on PORT (default 5000)
```

### Frontend
```bash
cd frontend
npm run build
# Creates optimized build in dist/
npm run preview
# Preview production build locally
```

## Troubleshooting

### Database Connection Error
- Check PostgreSQL is running
- Verify DB credentials in `.env`
- Run migrations: `npm run migrate`

### API Not Responding
- Verify backend is running on port 5000
- Check CORS_ORIGIN in backend `.env`
- Check API URL in frontend `.env`

### Frontend Not Loading Data
- Check browser Network tab for 404s
- Verify API endpoints in `frontend/src/services/api.js`
- Check backend controllers for errors

## Resources

- [React Docs](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Express Docs](https://expressjs.com)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

## Support

For questions or issues, contact: hello@mdaziz.com
