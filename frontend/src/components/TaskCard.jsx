export default function TaskCard({ task, onDelete, onEdit }) {
  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className="status-chip">{task.status || 'Pending'}</span>
      </div>
      <p>{task.description}</p>
      <div className="task-card-footer">
        <small>{new Date(task.createdAt).toLocaleString()}</small>
        <div>
          <button className="button-secondary" onClick={() => onEdit(task)}>Edit</button>
          <button className="button-danger" onClick={() => onDelete(task.id)}>Delete</button>
        </div>
      </div>
    </div>
  );
}
