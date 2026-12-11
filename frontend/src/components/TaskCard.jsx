export default function TaskCard({ task, onComplete }) {
  return <div className={`task-card ${task.status === 'completed' ? 'is-done' : ''}`}>
    <button className="check-button" onClick={() => onComplete(task._id)} disabled={task.status === 'completed'}>{task.status === 'completed' ? '✓' : ''}</button>
    <div className="task-copy"><strong>{task.title}</strong><p>{task.description || 'Complete this onboarding activity.'}</p></div>
    <span className={`status ${task.status}`}>{task.status}</span>
  </div>;
}
