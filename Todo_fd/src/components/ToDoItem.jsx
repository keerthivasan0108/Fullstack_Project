import React from 'react';
import './Todocheckbox.css'; // ✅ Make sure to import the CSS file

function ToDoItem({ todo, toggleCompleted, deleteTodo }) {
  return (
    <li className="todo-item">
      <label className="custom-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleCompleted(todo.id, todo.completed)}
        />
        <span className="checkmark"></span>
      </label>

      <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
        {todo.todo}
      </span>

      <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
        Delete
      </button>
    </li>
  );
}

export default ToDoItem;
