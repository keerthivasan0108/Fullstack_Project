// components/TodoForm.jsx
import React from 'react';
import '../styles/style.css';


function ToDoForm({ newTodo, setNewTodo, addTodo }) {
  return (
    <div className="flex gap-2 mb-4">
      <input
        className="border p-2 flex-1"
        type="text"
        placeholder="Enter new todo"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
      />
      <button className="add-btn" onClick={addTodo}>
        Add
      </button>
    </div>
  );
}

export default ToDoForm;