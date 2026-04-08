function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <div className="task">
      <span className={task.completed ? "completed" : ""}>
        {task.text}
      </span>

      <div className="btn-group">
        <button className="complete-btn" onClick={toggleTask}>✔</button>
        <button className="delete-btn" onClick={deleteTask}>❌</button>
      </div>
    </div>
  );
}

export default TaskItem;