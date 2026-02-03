# React Client Application

This is a React frontend application built with Vite that displays users fetched from the Express.js backend API.


## Installation

1. **Navigate to the client directory:**
   ```bash
   cd client
   ```

## Running the Application

### Development Mode

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` by default.


### App.jsx Component

The main `App.jsx` component performs the following functions:

1. **State Management:**
   - Uses `useState` to manage `userData` array state
   - Stores the list of users fetched from the API

2. **Data Fetching:**
   - Uses `useEffect` hook to fetch data on component mount
   - Makes a GET request to `http://localhost:3000/users` endpoint
   - Parses the JSON response and updates the state

3. **Rendering:**
   - Displays a heading "Users"
   - Maps through the `userData` array to render each user
   - For each user, displays:
     - User's name as an h2 heading
     - User's email as a paragraph

4. **Key Features:**
   - Fetches data automatically when the component loads
   - Handles asynchronous API calls with async/await
   - Uses proper React patterns (hooks, JSX)
   - Includes error handling through try/catch in the async function

### Component Structure

```jsx
const App = () => {
  const [userData, setUserData] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      const response = await fetch("http://localhost:3000/users");
      const data = await response.json();
      setUserData(data);
    };
    getUsers();
  }, []);

  return (
    <div>
      <h1>Users</h1>
      {userData.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
};
```

## API Integration

The application communicates with the backend server running on `http://localhost:3000`:

- **Endpoint:** `GET /users`
- **Purpose:** Fetches all users from the database
- **Response:** Array of user objects with `name` and `email` properties

## CORS Configuration

The backend server is configured to accept requests from `http://localhost:5173` (Vite's default development port), so the frontend can communicate with the backend during development.

## Development Workflow

1. **Start the backend server** (from the `server` directory):
   ```bash
   cd ../server
   npm run dev
   ```

2. **Start the frontend development server** (from the `client` directory):
   ```bash
   cd ../client
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:5173`
4. **View users** - The app will automatically fetch and display users from the backend


