import { useEffect, useState } from 'react';
import api from '../api/axios.js';
import TaskCard from '../components/TaskCard.jsx';

const defaultTask = { title: '', description: '', status: 'Pending' };

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [taskForm, setTaskForm] = useState(defaultTask);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState(null);

  const loadTasks = async () => {
    try {
      const response = await api.get('/tasks');
      setTasks(response.data);
    } catch (err) {
      setError('Failed to load tasks');
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, taskForm);
        setEditingId(null);
      } else {
        await api.post('/tasks', taskForm);
      }
      setTaskForm(defaultTask);
      await loadTasks();
    } catch (err) {
      setError('Failed to save task');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (err) {
      setError('Failed to delete task');
    }
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setTaskForm({ title: task.title, description: task.description, status: task.status });
  };

  return (
    <div className="page-content">
      <div className="tasks-header">
        <h1>Tasks</h1>
        <form className="task-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input
              value={taskForm.title}
              onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
              required
            />
          </label>
          <label>
            Description
            <textarea
              value={taskForm.description}
              onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
              required
            />
          </label>
          <label>
            Status
            <select
              value={taskForm.status}
              onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value })}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </label>
          <button type="submit">{editingId ? 'Update Task' : 'Add Task'}</button>
        </form>
      </div>

      {error && <div className="alert">{error}</div>}

      <div className="tasks-grid">
        {tasks.length === 0 ? (
          <div className="empty-state">No tasks yet. Add one above.</div>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} onDelete={handleDelete} onEdit={handleEdit} />
          ))
        )}
      </div>
    </div>
  );
}
