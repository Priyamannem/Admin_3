# Cogninode Employee Monitoring System

A production-ready ReactJS frontend for comprehensive employee monitoring and management.

## 🚀 Features

- **Employee Management**: Add, edit, and delete employee records
- **Attendance Tracking**: Monitor employee attendance with login/logout times
- **Leave Management**: Handle leave requests with approval/decline workflow
- **Salary Calculator**: Calculate employee salaries based on attendance and deductions
- **Theme Toggle**: Switch between light and dark modes
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Single-Screen Dashboard**: State-driven navigation without routing

## 📋 Tech Stack

- **React** 18.2.0 - UI library
- **PropTypes** - Runtime type checking
- **CSS Variables** - Theming system
- **Context API** - Global state management

## 🛠️ Installation

```bash
# Navigate to project directory
cd cogninode-frontend

# Install dependencies
npm install

# Start development server
npm start
```

The application will open at `http://localhost:3000`

## 📁 Project Structure

```
cogninode-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── common/           # Reusable UI components
│   │   │   ├── Button.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Table.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Toast.jsx
│   │   │   ├── Badge.jsx
│   │   │   └── FormField.jsx
│   │   ├── layout/           # Layout components
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── screens/          # Feature screens
│   │   │   ├── Landing.jsx
│   │   │   ├── LoginModal.jsx
│   │   │   ├── AddEmployee.jsx
│   │   │   ├── EmployeeMonitoring.jsx
│   │   │   ├── LeaveRequests.jsx
│   │   │   ├── EmployeeDetails.jsx
│   │   │   └── SalaryCounter.jsx
│   │   └── ThemeToggle.jsx
│   ├── context/
│   │   └── AppContext.jsx   # Global state management
│   ├── services/
│   │   ├── mockAPI.js        # Mock API service
│   │   └── apiContract.md    # API documentation
│   ├── utils/
│   │   └── seedData.js       # Initial data
│   ├── styles/
│   │   ├── variables.css     # CSS custom properties
│   │   ├── animations.css    # Animation keyframes
│   │   └── global.css        # Global styles
│   ├── App.jsx
│   └── index.js
├── package.json
└── README.md
```

## 🎨 CSS Variables

The application uses CSS custom properties for theming. All theme colors are defined in `src/styles/variables.css`:

### Light Theme
- `--color-primary`: #2563eb (Blue)
- `--color-background`: #ffffff (White)
- `--color-surface`: #f8fafc (Light Gray)
- `--color-text`: #0f172a (Dark)

### Dark Theme
- `--color-primary`: #3b82f6 (Light Blue)
- `--color-background`: #0f172a (Dark)
- `--color-surface`: #1e293b (Dark Gray)
- `--color-text`: #f1f5f9 (Light)

To customize colors, edit `src/styles/variables.css` and update the `:root` and `[data-theme="dark"]` selectors.

## 🔐 Demo Credentials

The application includes demo login credentials:

- **Username**: Sanjay | **Password**: cogninode
- **Username**: Sravan | **Password**: cogninode

## 📊 Mock API Usage

The application uses a mock API service (`src/services/mockAPI.js`) that simulates backend calls with:
- Configurable network delays (400ms)
- Promise-based async operations
- Random error simulation (5% failure rate)
- Detailed request/response examples

### Example Usage

```javascript
import { createEmployee } from './services/mockAPI';

const newEmployee = await createEmployee({
  fullName: 'John Doe',
  email: 'john@cogninode.com',
  phone: '+91 98765 43210',
  role: 'Developer',
  employeeId: 'EMP006',
  baseSalary: 55000
});
```

## 🔌 Backend Integration Guide

### Step 1: Replace Mock API

Replace `src/services/mockAPI.js` with a real API service:

```javascript
// src/services/api.js
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add authentication token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiry
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default api;
```

### Step 2: Update Context

In `src/context/AppContext.jsx`, replace mock API calls with real API calls:

```javascript
// Before
import { createEmployee } from '../services/mockAPI';

// After
import api from '../services/api';

const addEmployee = async (employeeData) => {
  try {
    const response = await api.post('/employees', employeeData);
    setEmployees([...employees, response.data.data]);
    showToast('Employee added successfully', 'success');
  } catch (error) {
    showToast(error.response?.data?.message || 'Failed to add employee', 'error');
  }
};
```

### Step 3: Environment Variables

Create `.env` file in the project root:

```
REACT_APP_API_URL=http://localhost:3001/api
```

### Step 4: Authentication

Update the login function to store JWT tokens:

```javascript
const login = async (username, password) => {
  try {
    const response = await api.post('/auth/login', { username, password });
    const { token, user } = response.data.data;
    
    localStorage.setItem('token', token);
    setCurrentUser(user);
    setIsAuthenticated(true);
    setActiveView('dashboard');
    showToast(`Welcome back, ${user.fullName}!`, 'success');
  } catch (error) {
    showToast('Invalid credentials', 'error');
  }
};
```

## 📖 API Contract

Complete API documentation is available in `src/services/apiContract.md`. It includes:

- All endpoint specifications (path, method, headers)
- Request/response schemas with validation rules
- HTTP status codes
- Authentication requirements
- Error handling patterns
- Integration notes for backend developers

## ♿ Accessibility Features

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **Focus States**: Visible focus indicators on all focusable elements
- **ARIA Attributes**: Proper ARIA labels and roles for screen readers
- **Semantic HTML**: Meaningful HTML5 semantic elements
- **Reduced Motion**: Respects `prefers-reduced-motion` user preference

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

## 🏗️ Build for Production

```bash
# Create production build
npm run build

# The build folder will contain optimized production files
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Future Enhancements

- [ ] Add React Router for URL-based navigation
- [ ] Implement real-time notifications with WebSockets
- [ ] Add data export functionality (CSV, PDF)
- [ ] Implement advanced filtering and search
- [ ] Add employee performance analytics
- [ ] Integrate with calendar for leave management
- [ ] Add file upload for employee documents
- [ ] Implement role-based access control

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

Cogninode Technologies Team

## 📞 Support

For support, email support@cogninode.com or open an issue in the repository.

---

**Note**: This is a frontend-only application with mock data. All data is stored in client-side state and will reset on page refresh. For production use, integrate with a real backend API as described in the Backend Integration Guide.
