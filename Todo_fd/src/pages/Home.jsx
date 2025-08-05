// pages/Home.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TodoItem from '../components/ToDoItem';
import TodoForm from '../components/TodoForm';
import '../styles/style.css';


export default function Home() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get('http://localhost:8080/api/todos');
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (newTodo.trim() === '') return;
    await axios.post('http://localhost:8080/api/todos', {
      todo: newTodo,
      completed: false
    });
    setNewTodo('');
    fetchTodos();
  };

  const toggleCompleted = async (id, currentStatus) => {
    // Find the todo first
    const todoToUpdate = todos.find((todo) => todo.id === id);
    if (!todoToUpdate) return;
  
    await axios.put(`http://localhost:8080/api/todos/${id}`, {
      ...todoToUpdate,
      completed: !currentStatus,
    });
  
    fetchTodos();
  };
  
  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:8080/api/todos/${id}`);
    fetchTodos();
  };

  return (
    <div className="max-w-xl mx-auto">
      <TodoForm newTodo={newTodo} setNewTodo={setNewTodo} addTodo={addTodo} />
      <ul>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleCompleted={toggleCompleted}
            deleteTodo={deleteTodo}
          />
        ))}
      </ul>
    </div>
  );
}