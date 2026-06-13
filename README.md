# Branding With MD Aziz - Digital Marketing Website

A production-ready, fully animated digital marketing website built with the PERN stack (PostgreSQL, Express, React, Node.js).

## 🚀 Features

- **Premium Design**: Modern UI with 3D effects, smooth animations, and interactive hover states
- **Fully Responsive**: Mobile-first design that works on all devices
- **Fast Performance**: Optimized loading times and SEO best practices
- **Scalable Architecture**: Modular and cohesive code structure for easy maintenance
- **RESTful API**: Clean, secure backend with meaningful endpoints
- **Real-time Data**: Connected frontend with dynamic API integration
- **Animations**: Framer Motion, GSAP, and custom CSS animations
- **Type Safety**: TypeScript support for better development experience

## 📁 Project Structure

```
brandingwithmdaziz.com/
├── backend/                 # Express.js API server
│   ├── src/
│   │   ├── config/         # Database and environment config
│   │   ├── controllers/    # Business logic for each route
│   │   ├── models/         # Database models
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Custom middleware
│   │   ├── migrations/     # Database migrations
│   │   └── server.js       # Main server entry point
│   ├── package.json
│   └── .env.example
│
├── frontend/                # React + Vite application
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── layouts/        # Layout components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services
│   │   ├── context/        # Global state management
│   │   ├── utils/          # Utility functions
│   │   ├── styles/         # Global styles
│   │   ├── App.jsx         # Main App component
│   │   └── main.jsx        # Entry point
│   ├── public/             # Static assets
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 🛠️ Installation

### Prerequisites
- Node.js 16+ and npm/yarn
- PostgreSQL 12+

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Run database migrations**
   ```bash
   npm run migrate
   ```

5. **Seed initial data** (optional)
   ```bash
   npm run seed
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

The backend will be available at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Update VITE_API_URL if backend is running on different port
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:3000`

## 🚀 Production Build

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 📚 API Endpoints

### Services
- `GET /api/v1/services` - Get all services
- `GET /api/v1/services/:id` - Get service by ID
- `POST /api/v1/services` - Create new service
- `PUT /api/v1/services/:id` - Update service
- `DELETE /api/v1/services/:id` - Delete service

### Portfolio
- `GET /api/v1/portfolio` - Get portfolio items
- `GET /api/v1/portfolio/:id` - Get portfolio item by ID
- `POST /api/v1/portfolio` - Create portfolio item
- `PUT /api/v1/portfolio/:id` - Update portfolio item
- `DELETE /api/v1/portfolio/:id` - Delete portfolio item

### Testimonials
- `GET /api/v1/testimonials` - Get all testimonials
- `GET /api/v1/testimonials/:id` - Get testimonial by ID
- `POST /api/v1/testimonials` - Create testimonial
- `PUT /api/v1/testimonials/:id` - Update testimonial
- `DELETE /api/v1/testimonials/:id` - Delete testimonial

### Blog
- `GET /api/v1/blog` - Get blog posts
- `GET /api/v1/blog/slug/:slug` - Get post by slug
- `GET /api/v1/blog/:id` - Get post by ID
- `POST /api/v1/blog` - Create blog post
- `PUT /api/v1/blog/:id` - Update blog post
- `DELETE /api/v1/blog/:id` - Delete blog post

### Contact
- `POST /api/v1/contact` - Submit contact form
- `GET /api/v1/contact` - Get all contacts
- `PATCH /api/v1/contact/:id/read` - Mark as read
- `DELETE /api/v1/contact/:id` - Delete contact

## 🎨 Styling & Animations

### Tailwind CSS
The project uses Tailwind CSS for utility-first styling with custom configurations for:
- Custom color palette (primary, secondary, accent)
- Custom animations (fade-in, slide-up, float, etc.)
- Responsive typography
- Dark mode support

### Animation Libraries
- **Framer Motion**: Smooth React component animations
- **GSAP**: Advanced JavaScript animations
- **Lenis**: Smooth scroll experience
- **Three.js**: 3D graphics capabilities

## 🔒 Security Features

- CORS configuration
- Helmet.js for security headers
- Rate limiting on API endpoints
- Input validation and sanitization
- JWT authentication ready
- SQL injection protection
- XSS prevention

## 📊 Performance Optimization

- Code splitting and lazy loading
- Image optimization
- Compression middleware
- Database query optimization
- CSS and JS minification
- CDN-ready structure
- SEO meta tags and structured data

## 🧪 Testing

### Run Tests
```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## 📝 Environment Variables

### Backend (.env)
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=branding_db
DB_USER=postgres
DB_PASSWORD=your_password
NODE_ENV=development
PORT=5000
JWT_SECRET=your_jwt_secret
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api/v1
VITE_APP_NAME=Branding With MD Aziz
VITE_APP_URL=http://localhost:3000
```

## 🚢 Deployment

### Deploy Backend (Heroku/Railway)
1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

### Deploy Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Connect repository to hosting platform
3. Set `VITE_API_URL` environment variable
4. Deploy

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/new-feature`
2. Commit changes: `git commit -m 'Add new feature'`
3. Push to branch: `git push origin feature/new-feature`
4. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💼 Author

**MD Aziz** - Digital Marketing & Web Development Expert

- Website: [brandingwithmdaziz.com](https://brandingwithmdaziz.com)
- Email: hello@mdaziz.com
- LinkedIn: [/in/mdaziz](https://linkedin.com/in/mdaziz)

## 🎯 Roadmap

- [ ] Add user authentication and admin panel
- [ ] Implement real-time notifications
- [ ] Add payment processing (Stripe integration)
- [ ] Implement advanced analytics dashboard
- [ ] Add multi-language support
- [ ] Dark mode toggle
- [ ] Email notification system
- [ ] Advanced search and filtering

## 📞 Support

For support, email hello@mdaziz.com or create an issue on GitHub.

---

**Built with ❤️ using PERN Stack**
