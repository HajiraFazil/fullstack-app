
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const API_URL = 'http://16.178.239.237:5000/api/tasks';

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim()) {
      alert('Please enter a task!');
      return;
    }

    try {
      await axios.post(API_URL, { title });
      setTitle('');
      fetchTasks();
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return (
    <div className="app">
      <div className="dashboard">
        <header className="header">
          <div>
            <h1>My Workspace ✨</h1>
            <p>Organize your day, achieve more.</p>
          </div>
          <span className="tag">TASK APP</span>
        </header>

        <div className="stats">
          <div className="stat-card">
            <h3>TOTAL TASKS</h3>
            <h2>{tasks.length}</h2>
          </div>
          <div className="stat-card">
            <h3>YOUR GOAL</h3>
            <h2>100%</h2>
          </div>
        </div>

        <div className="task-container">
          <h2>Add a New Task</h2>
          <p className="subtitle">What needs to be done today?</p>

          <div className="input-section">
            <input
              type="text"
              placeholder="Enter your task..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addTask();
              }}
            />
            <button onClick={addTask}>+ Add Task</button>
          </div>

          <div className="task-heading">
            <h2>Your Tasks 📋</h2>
            <span>{tasks.length} tasks</span>
          </div>

          <div className="task-list">
            {tasks.length === 0 ? (
              <div className="empty">
                <div className="empty-icon">📝</div>
                <h3>No tasks yet!</h3>
                <p>Add your first task and get started.</p>
              </div>
            ) : (
              tasks.map((task) => (
                <div className="task" key={task._id}>
                  <div className="task-info">
                    <span className="task-icon">✓</span>
                    <span>{task.title}</span>
                  </div>
                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task._id)}
                  >
                    🗑 Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <footer>Stay focused • Stay productive 🚀</footer>
      </div>
    </div>
  );
}

export default App;

