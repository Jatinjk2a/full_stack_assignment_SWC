import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page-content">
      <h1>Welcome, {user?.name}</h1>
      <p>Use the Tasks page to add, update, and remove your tasks.</p>
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Simple Task Tracker</h3>
          <p>Stay organized with task status and deadlines.</p>
        </div>
        <div className="dashboard-card">
          <h3>JWT Security</h3>
          <p>Secure login and endpoints with JSON Web Tokens.</p>
        </div>
      </div>
    </div>
  );
}
