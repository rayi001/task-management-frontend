# TaskSphere Frontend

React frontend application for the TaskSphere task management system.

## Overview

TaskSphere is a modern task management application with a Django REST Framework backend and React frontend. This frontend provides a clean, intuitive interface for managing personal tasks.

## Features

- **User Authentication**: Register, login, and secure session management
- **Task Management**: Create, read, update, and delete tasks
- **Status Tracking**: Track task progress (To Do, In Progress, Completed)
- **Real-time Updates**: Instant UI updates for all task operations
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and development server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API communication
- **Heroicons** - Icon library

## Prerequisites

- Node.js 18+ and npm
- Django backend server running on `http://localhost:8000`

## Installation

1. Clone the repository:
```bash
git clone https://github.com/rayi001/task-management-frontend.git
cd task-management-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Configuration

The API base URL is configured in `src/services/api.js`. By default, it connects to:
```
http://localhost:8000/api/auth
```

Make sure the Django backend server is running before starting the frontend.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── PrivateRoute.jsx # Authentication wrapper
│   ├── TaskForm.jsx     # Task creation/editing form
│   └── TaskList.jsx     # Task list component
├── contexts/            # React contexts
│   └── AuthContext.jsx  # Authentication state management
├── pages/               # Page components
│   ├── Dashboard.jsx    # Main dashboard
│   ├── Login.jsx        # Login page
│   └── Register.jsx     # Registration page
├── services/            # API services
│   └── api.js          # Axios configuration and API calls
└── utils/               # Utility functions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Integration

The frontend integrates with the following Django API endpoints:

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login
- `GET /api/auth/profile/` - Get user profile
- `POST /api/auth/refresh/` - Refresh JWT token

### Tasks
- `GET /api/auth/tasks/list/` - Get all user tasks
- `POST /api/auth/tasks/` - Create new task
- `PUT /api/auth/tasks/<id>/` - Update task
- `PATCH /api/auth/tasks/<id>/` - Partial task update
- `PATCH /api/auth/tasks/<id>/status/` - Update task status
- `DELETE /api/auth/tasks/<id>/delete/` - Delete task

## Authentication Flow

1. JWT tokens are stored in `localStorage`
2. Automatic token refresh on expiration
3. Protected routes redirect to login if not authenticated
4. API requests include auth token in headers

## Development

- Component-based architecture
- Context API for state management
- Responsive design with Tailwind CSS
- Error handling and loading states
- Form validation

## Production Deployment

1. Build the application:
```bash
npm run build
```

2. Deploy the `dist` folder to your web server or hosting platform.

3. Ensure the API base URL is updated for production environment.

## Related Repositories

- **Backend**: https://github.com/rayi001/task-management-backend

## License

This project is licensed under the MIT License.
