# User Registration System - Frontend

A React frontend application for user registration and authentication with modern UI components, toast notifications, and form validation.

## Prerequisites

- Node.js (v20 or higher)
- npm or yarn

## Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite
- **Routing**: React Router
- **State Management**: TanStack React Query
- **Form Handling**: React Hook Form
- **Validation**: Zod
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Notifications**: Sonner (Toast notifications)
- **Theme**: next-themes
- **Language**: TypeScript

## Installation

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables:

Create a `.env` file in the frontend directory (you can copy from `.env.example`):

```bash
cp .env.example .env
```

Configure the following variable in `.env`:

```env
VITE_API_URL=http://localhost:3000
```

## Running the Application

### Development mode

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Production build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Features

### Pages

1. **Home (`/`)**: Landing page with navigation to login and signup
2. **Sign Up (`/signup`)**: User registration form with full backend integration
3. **Login (`/login`)**: User login form with authentication and redirect

### Form Validation

Both Sign Up and Login forms include:

- Email validation (required, valid email format)
- Password validation (required, minimum 8 characters)
- Real-time error messages
- Submit button disabled during API calls

### API Integration

Both Sign Up and Login pages integrate with the backend API:

**Sign Up (`/user/register`)**:

- Sends POST request to create new user
- Handles loading states
- Toast notification for success/error
- Redirects to login page after successful registration

**Login (`/user/login`)**:

- Sends POST request to authenticate user
- Password verification using bcrypt
- Toast notification for success/error
- Redirects to home page after successful login

### Toast Notifications

The application uses Sonner for elegant toast notifications:

- Success messages (green) for successful operations
- Error messages (red) for failed operations
- Auto-dismiss with smooth animations
- Positioned at the top-right of the screen
- Supports custom icons and styling

## Project Structure

```
src/
├── components/
│   ├── ui/                     # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── form.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   └── sonner.tsx          # Toast notification component
│   └── theme-provider.tsx      # Theme context provider
├── hooks/
│   ├── useRegister.ts          # Registration mutation hook
│   └── useLogin.ts             # Login mutation hook
├── lib/
│   ├── api.ts                  # API client functions
│   └── utils.ts                # Utility functions
├── pages/
│   ├── Home.tsx                # Landing page
│   ├── Login.tsx               # Login page with auth
│   └── SignUp.tsx              # Registration page
├── App.tsx                     # Main app with routing
├── main.tsx                    # Application entry point
└── index.css                   # Global styles
```

## Development

### Linting

```bash
npm run lint
```

### Type Checking

```bash
npm run build
```

This will run TypeScript compilation and catch type errors.

## UI Components

The application uses shadcn/ui components styled with Tailwind CSS:

- **Button**: Primary, secondary, outline, and link variants with loading states
- **Card**: Container for content sections
- **Input**: Form input fields with validation states
- **Label**: Accessible form labels
- **Form**: React Hook Form integration components
- **Toaster**: Sonner toast notifications with custom icons

## Styling

The app uses a modern design with:

- Gradient backgrounds
- Card-based layouts
- Responsive design
- Light and dark mode support (CSS variables configured)
- Tailwind utility classes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- Both Login and Sign Up pages are fully integrated with the backend API
- Form validation happens both client-side (Zod) and server-side (class-validator)
- React Query handles API state management with caching and error handling
- Toast notifications provide user feedback for all operations
- Passwords are securely hashed using bcrypt on the backend
- Automatic redirects after successful operations improve UX

## License

UNLICENSED
