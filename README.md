# 🍳 RECETARIO

> A modern step-by-step recipe platform, designed so anyone can cook without complications.

## About the Project

**Recetario** is a complete web application to discover, save, and manage recipes. It was created with the goal of providing users with a simple yet complete experience: from browsing a diverse recipe catalog to saving your favorites and, if you're an administrator, creating and managing your own culinary content.

It works perfectly on mobile and desktop devices, and is optimized for fast loading thanks to Next.js and its intelligent rendering system.

## ✨ Key Features

- **🔑 Secure Authentication**: Login/registration system with password hashing and sessions managed by NextAuth.
- **❤️ Favorites System**: Save your favorite recipes and access them easily from your profile.
- **📱 Responsive Design**: Perfectly adapted for mobile, tablets, and desktop.
- **🖼️ Image Management**: Upload and optimize images using Cloudinary.
- **👨‍💼 Admin Panel**: Admins can create, edit, and delete recipes in real-time.
- **🔍 Organized Catalog**: Recipes categorized by type (breakfasts, main courses, desserts, etc.).
- **📧 Email Notifications**: Email sending system for confirmations and notifications.
- **⚡ Optimized Performance**: Compilation with Turbopack for ultra-fast development.

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework with SSR/SSG
- **React 19** - Component library
- **TypeScript** - Type safety throughout the code
- **Tailwind CSS** - Utility-first styles and responsive
- **Material-UI** - Professional UI components
- **Emotion** - CSS-in-JS for dynamic styles

### Backend
- **Next.js API Routes** - Serverless endpoints
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **NextAuth.js** - Authentication and session management

### Utilities
- **Cloudinary** - Image storage and processing
- **Nodemailer** - Email sending
- **bcryptjs** - Secure password hashing
- **ESLint** - Linting and code quality

## 📋 Prerequisites

Before getting started, make sure you have installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (local or atlas)
- **Cloudinary account** (for image management)
- **Email account** (for nodemailer)

## 🚀 Installation

### 1. Clone the repository

```bash
git clone <https://github.com/marespi21/Recetario-Examen-Next>
cd recetarioexamen
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root and add:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/recetario

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-very-long-secret-key-here

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Admin
ADMIN_EMAIL=admin@recetario.com
ADMIN_PASSWORD=admin123
```

> **Note**: For Gmail, use an [app password](https://support.google.com/accounts/answer/185833) instead of your actual password.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The server will automatically restart with changes.

## 📚 Usage

### For Regular Users

1. **Explore recipes**: Browse the catalog on the home page.
2. **Register or login**: Create an account or use the demo credentials.
3. **Save your favorites**: Click the heart to save recipes.
4. **View your favorites**: Go to `/favorites` to see all your saved recipes.

### For Administrators

1. **Access the panel**: Go to `/dashboard` after logging in as admin.
2. **Create recipes**: Fill out the form with name, time, difficulty, ingredients, and steps.
3. **Upload images**: Drag or select a photo for each recipe.
4. **Manage the catalog**: Edit or delete existing recipes from the table.

### Quick Demo

If you want to test without configuration:

1. Go to `/login`
2. Click "Prepare demo admin account"
3. Credentials will be pre-filled automatically
4. Click "Log in"

## 📂 Project Structure

```
recetarioexamen/
├── src/
│   ├── app/                          # Next.js app router
│   │   ├── page.tsx                  # Home page
│   │   ├── layout.tsx                # Root layout
│   │   ├── global.css                # Global styles
│   │   ├── api/                      # API routes (endpoints)
│   │   │   ├── auth/                 # Authentication
│   │   │   ├── favorites/            # Favorites management
│   │   │   ├── recipes/              # Recipe CRUD
│   │   │   ├── register/             # User registration
│   │   │   └── seed/                 # Seed data (initial data)
│   │   ├── dashboard/                # Admin panel
│   │   ├── login/                    # Login page
│   │   ├── register/                 # Registration page
│   │   ├── favorites/                # Favorites page
│   │   └── recipes/                  # Recipe detail page
│   ├── components/                   # Reusable React components
│   │   ├── RecipeCard.tsx            # Recipe card
│   │   ├── RecipeList.tsx            # Recipe list
│   │   ├── FavoriteButton.tsx        # Favorite button
│   │   ├── RecipeDetail.tsx          # Detail view
│   │   ├── auth/                     # Authentication components
│   │   ├── dashboard/                # Dashboard components
│   │   └── landing/                  # Landing page components
│   ├── lib/                          # Functions and utilities
│   │   ├── auth.ts                   # NextAuth configuration
│   │   ├── mongodb.ts                # MongoDB connection
│   │   ├── cloudinary.ts             # Cloudinary configuration
│   │   └── email.ts                  # Email utilities
│   ├── models/                       # Mongoose schemas
│   │   ├── User.ts                   # User model
│   │   ├── Recipe.ts                 # Recipe model
│   │   └── Favorite.ts               # Favorites model
│   ├── services/                     # Business logic
│   │   ├── userService.ts            # User operations
│   │   ├── recipeService.ts          # Recipe operations
│   │   ├── favoriteService.ts        # Favorites operations
│   │   └── emailService.ts           # Email sending
│   └── data/                         # Static data
│       ├── recetas.ts                # Default recipes
│       └── landing.ts                # Landing content
├── public/                           # Static files
├── package.json                      # Dependencies and scripts
├── tsconfig.json                     # TypeScript configuration
├── tailwind.config.js                # Tailwind configuration
├── next.config.ts                    # Next.js configuration
└── README.md                         # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signin` - Login
- `POST /api/auth/signup` - Registration
- `GET /api/auth/session` - Get current session
- `POST /api/auth/signout` - Logout

### Recipes
- `GET /api/recipes` - Get all recipes
- `GET /api/recipes/[id]` - Get recipe by ID
- `POST /api/recipes` - Create recipe (admin)
- `PUT /api/recipes/[id]` - Edit recipe (admin)
- `DELETE /api/recipes/[id]` - Delete recipe (admin)

### Favorites
- `GET /api/favorites` - Get user's favorites
- `POST /api/favorites` - Toggle favorite (add/remove)

### Images
- `POST /api/cloudinary/recipe-image` - Upload image to Cloudinary

## 🐛 Development and Debugging

### View logs
```bash
# Logs are displayed in the console where you ran npm run dev
```

### Lint code
```bash
npm run lint
```

### Build for production
```bash
npm run build
npm start
```

### Clear cache
```bash
rm -rf .next
npm run dev
```

## 🔐 Security

- Passwords are hashed with bcryptjs before being saved
- Sessions are handled securely with NextAuth
- Cloudinary credentials are protected in `.env.local`
- Admin endpoints are protected with authentication

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Compile for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## 🤝 Contributing

Want to improve Recetario? Excellent! Here's how:

1. **Fork** the repository
2. Create a branch for your feature (`git checkout -b feature/MyFeature`)
3. Commit your changes (`git commit -m 'Add my feature'`)
4. Push to the branch (`git push origin feature/MyFeature`)
5. Open a **Pull Request**

### Contribution Rules
- Use TypeScript in all new code
- Follow the existing project style
- Write descriptive commits
- Test your changes before making a PR

## 🐛 Bug Reports

If you find a bug:
1. Check that a similar issue doesn't already exist
2. Open a new issue with a detailed description
3. Include steps to reproduce the problem
4. Attach screenshots if necessary

## 📖 Additional Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [NextAuth.js Docs](https://next-auth.js.org)
- [Mongoose Docs](https://mongoosejs.com)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Cloudinary Docs](https://cloudinary.com/documentation)

## 📄 License

This project is under the MIT license. Feel free to use, modify, and distribute it.

---

## 💡 Useful Tips

- **Database problems?** Make sure MongoDB is running: `mongod`
- **Cloudinary not working?** Check that the credentials in `.env.local` are correct
- **Slow development?** Use `npm run build && npm start` to emulate production
- **Need test data?** Go to `/api/seed` to load initial recipes

---

## 👥 Team

Made with ❤️ for all cooking lovers.

---

**Questions?** Open an issue or contact the team. Welcome to Recetario! 🥘




