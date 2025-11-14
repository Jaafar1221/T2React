# Tradesman Pro - Professional Website Template

A **turnkey, full-stack web application** designed for tradesmen (plumbers, electricians, landscapers, HVAC, carpenters, etc.). This is a production-ready, highly customizable platform built with modern technologies and best practices.

## 🎯 Project Overview

**Tradesman Pro** is a complete business website solution that includes:

- 📅 **Online Appointment Booking System** with calendar integration
- 🖼️ **Before/After Photo Gallery** with interactive slider
- ⭐ **Client Testimonials** management
- 📱 **Mobile-First Responsive Design** with sticky CTA
- 🔍 **SEO Optimization** with JSON-LD structured data for local search
- 🎨 **3 Customizable Color Themes** (Bold, Trusted, Eco)
- ⚡ **High Performance** with modern optimization techniques

---

## 🏗️ Tech Stack

### **Frontend**
- **React 18** with TypeScript
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for smooth animations
- **React Router** for navigation
- **Axios** for API communication
- **React Day Picker** for calendar
- **Swiper** for carousels
- **React Helmet** for SEO

### **Backend**
- **Laravel 12** (PHP 8.2)
- **MySQL 8.0** database
- **RESTful API** architecture
- **Eloquent ORM** for database operations

### **DevOps**
- **Docker** & **Docker Compose** for containerization
- **Nginx** for frontend production serving
- **Git** for version control

---

## 📁 Project Structure

```
tradesman-pro/
├── backend/                    # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/Api/   # API Controllers
│   │   └── Models/                 # Eloquent Models
│   ├── database/
│   │   ├── migrations/             # Database schema
│   │   └── seeders/                # Sample data
│   ├── routes/
│   │   └── api.php                 # API routes
│   └── Dockerfile
│
├── frontend/                   # React Application
│   ├── src/
│   │   ├── components/
│   │   │   ├── atoms/              # Basic UI elements
│   │   │   ├── molecules/          # Compound components
│   │   │   ├── organisms/          # Complex components
│   │   │   └── seo/                # SEO components
│   │   ├── pages/                  # Page components
│   │   ├── api/                    # API client
│   │   └── types/                  # TypeScript definitions
│   ├── Dockerfile
│   └── nginx.conf
│
├── docker-compose.yml          # Docker orchestration
└── README.md                   # This file
```

---

## 🚀 Quick Start

### **Prerequisites**

- **Docker** & **Docker Compose** installed
- **Git** installed
- **Node.js 18+** (for local development)
- **PHP 8.2+** & **Composer** (for local development)

### **1. Clone the Repository**

```bash
git clone <repository-url>
cd tradesman-pro
```

### **2. Environment Configuration**

#### **Backend (.env)**

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=tradesman_pro
DB_USERNAME=tradesman_user
DB_PASSWORD=tradesman_pass
```

#### **Frontend (.env)**

```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_SITE_URL=http://localhost:3000
```

### **3. Start with Docker (Recommended)**

```bash
# From project root
docker-compose up -d
```

This will start:
- **MySQL** on port `3306`
- **Laravel Backend** on port `8000`
- **React Frontend** on port `3000`

### **4. Initialize Database**

```bash
# Run migrations
docker-compose exec backend php artisan migrate

# Seed sample data
docker-compose exec backend php artisan db:seed
```

### **5. Access the Application**

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api
- **API Docs**: http://localhost:8000/api/services

---

## 🛠️ Local Development (Without Docker)

### **Backend Setup**

```bash
cd backend

# Install dependencies
composer install

# Generate application key
php artisan key:generate

# Run migrations
php artisan migrate

# Seed database
php artisan db:seed

# Start Laravel server
php artisan serve
```

### **Frontend Setup**

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

---

## 🎨 Customization Guide

### **1. Business Information**

Update business details in the database `business_info` table or via seeder:

- Business name
- Phone number
- Email
- Address
- Logo
- Business hours
- Social media links

### **2. Color Themes**

Edit `frontend/tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* Your primary colors */ },
      secondary: { /* Your secondary colors */ },
    },
  },
}
```

Three pre-configured themes:
- **Bold** (Yellow/Black) - default
- **Trusted** (Blue/White)
- **Eco** (Green/Tan)

### **3. Services**

Add/edit services in the database `services` table:
- Title, slug, description
- Pricing and duration
- Service images
- Display order

### **4. Logo & Branding**

Replace logo in:
- Database: `business_info.logo` field
- Physical file: `frontend/public/logo.png`

---

## 📋 Core Features Implementation

### **1. Service Management**
- **Location**: `backend/app/Models/Service.php`
- **API**: `/api/services`
- **Frontend**: `frontend/src/components/molecules/ServiceCard.tsx`

### **2. Appointment Booking**
- **Backend**: `backend/app/Http/Controllers/Api/AppointmentController.php`
- **API**: `/api/appointments`
- **Frontend**: `frontend/src/components/organisms/BookingForm.tsx`
- **Features**:
  - Multi-step form
  - Real-time availability checking
  - Date/time slot selection
  - Customer information collection

### **3. Before/After Gallery**
- **Model**: `backend/app/Models/GalleryItem.php`
- **API**: `/api/gallery`
- **Component**: `frontend/src/components/organisms/BeforeAfterSlider.tsx`
- **Features**:
  - Interactive slider with drag
  - Before/after image comparison
  - Service categorization

### **4. Client Testimonials**
- **Model**: `backend/app/Models/Testimonial.php`
- **API**: `/api/testimonials`
- **Component**: `frontend/src/components/organisms/TestimonialSlider.tsx`
- **Features**:
  - 5-star rating display
  - Carousel slider
  - Featured testimonials

### **5. Click-to-Call & Mobile CTA**
- **Component**: `frontend/src/components/organisms/FloatingCtaBar.tsx`
- **Features**:
  - Sticky mobile CTA bar
  - One-tap calling
  - Auto-hide on scroll

### **6. Local SEO Optimization**
- **Component**: `frontend/src/components/seo/LocalSeo.tsx`
- **API**: `/api/business/structured-data`
- **Features**:
  - JSON-LD structured data
  - LocalBusiness schema
  - Dynamic meta tags
  - OpenGraph tags

---

## 🗄️ Database Schema

### **Core Tables**

- **`services`** - Service offerings
- **`service_areas`** - Geographic coverage
- **`appointments`** - Booking records
- **`gallery_items`** - Before/after photos
- **`testimonials`** - Customer reviews
- **`business_info`** - Business settings (singleton)

### **Relationships**

- Service → Appointments (1:Many)
- Service → GalleryItems (1:Many)
- Service → Testimonials (1:Many)

---

## 🔌 API Endpoints

### **Services**
- `GET /api/services` - List all services
- `GET /api/services/{slug}` - Get service by slug
- `GET /api/services/with-gallery` - Services with gallery items
- `GET /api/services/with-testimonials` - Services with testimonials

### **Appointments**
- `GET /api/appointments/available-slots` - Get available time slots
- `POST /api/appointments` - Create appointment
- `GET /api/appointments/{id}` - Get appointment details

### **Gallery**
- `GET /api/gallery` - List gallery items
- `GET /api/gallery/featured` - Featured items only
- `GET /api/gallery/{id}` - Get gallery item

### **Testimonials**
- `GET /api/testimonials` - List testimonials
- `GET /api/testimonials/featured` - Featured testimonials
- `GET /api/testimonials/{id}` - Get testimonial

### **Business**
- `GET /api/business` - Get business info
- `GET /api/business/structured-data` - Get SEO structured data

---

## 🎯 Design Philosophy

### **Atomic Design Pattern**

Components are organized in a hierarchical structure:

1. **Atoms** - Basic building blocks (Button, Input, Logo, StarRating)
2. **Molecules** - Simple combinations (ServiceCard, TestimonialBlock)
3. **Organisms** - Complex components (Header, Footer, BookingForm, Gallery)
4. **Templates** - Page layouts
5. **Pages** - Complete pages with data

### **Mobile-First Approach**

All components are designed mobile-first with responsive breakpoints:
- Mobile: `< 640px`
- Tablet: `640px - 1024px`
- Desktop: `> 1024px`

### **Performance Optimization**

- Code splitting
- Lazy loading
- Image optimization
- API request caching
- Gzip compression

---

## 🧪 Testing

### **Backend Tests**

```bash
cd backend
php artisan test
```

### **Frontend Tests**

```bash
cd frontend
npm test
```

---

## 🚢 Production Deployment

### **1. Build for Production**

```bash
# Frontend build
cd frontend
npm run build

# Backend optimization
cd backend
composer install --optimize-autoloader --no-dev
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### **2. Docker Production Deploy**

```bash
docker-compose -f docker-compose.prod.yml up -d
```

### **3. Environment Variables**

Ensure production `.env` files have:
- `APP_ENV=production`
- `APP_DEBUG=false`
- Strong `APP_KEY`
- Secure database credentials
- HTTPS URLs

---

## 📦 Adding New Features

### **Adding a New Service**

1. Database: Insert into `services` table
2. Image: Add to `backend/public/images/services/`
3. Frontend: Automatically fetched via API

### **Adding a New Page**

1. Create page component in `frontend/src/pages/`
2. Add route in `frontend/src/App.tsx`
3. Add navigation link in `frontend/src/components/organisms/Header.tsx`

### **Extending the API**

1. Create controller in `backend/app/Http/Controllers/Api/`
2. Add routes in `backend/routes/api.php`
3. Create API service function in `frontend/src/api/services.ts`

---

## 🔒 Security Considerations

- **CORS** configured for frontend-backend communication
- **Input validation** on all API endpoints
- **SQL injection protection** via Eloquent ORM
- **XSS protection** via React's JSX escaping
- **Rate limiting** on API routes
- **CSRF protection** for state-changing operations

---

## 📊 Sample Data

The seeder includes:
- 4 sample services (Plumbing, Electrical, HVAC, Carpentry)
- 3 service areas
- 4 gallery items with before/after photos
- 5 testimonials
- Complete business information

---

## 🐛 Troubleshooting

### **Database Connection Error**

```bash
# Check MySQL is running
docker-compose ps

# Restart services
docker-compose restart mysql backend
```

### **Port Already in Use**

Edit `docker-compose.yml` to change port mappings.

### **Frontend Not Loading API Data**

Check `REACT_APP_API_URL` in `frontend/.env`

### **Migrations Failing**

```bash
# Reset database
docker-compose exec backend php artisan migrate:fresh --seed
```

---

## 📚 Additional Resources

- [Laravel Documentation](https://laravel.com/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Docker Documentation](https://docs.docker.com)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 🙋 Support

For questions or issues:
- Open a GitHub issue
- Check the troubleshooting section
- Review API documentation

---

## ✨ Credits

**Developed by Synapse** - 10x Principal Full-Stack Architect

Built with ❤️ for tradesmen who want a professional online presence.

---

**Version**: 1.0.0
**Last Updated**: November 2024
**Status**: Production Ready ✅
