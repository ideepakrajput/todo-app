import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Edit, Check, ChevronDown, ChevronUp } from 'lucide-react';
import './App.css';

const TodoApp = () => {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [inputText, setInputText] = useState('');
  const [purpose, setPurpose] = useState('');
  const [category, setCategory] = useState('personal');
  const [editingId, setEditingId] = useState(null);
  const [expandedTodo, setExpandedTodo] = useState(null);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputText.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputText,
        purpose: purpose,
        completed: false,
        category: category
      };
      setTodos([...todos, newTodo]);
      resetForm();
    }
  };

  const resetForm = () => {
    setInputText('');
    setPurpose('');
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
    if (expandedTodo === id) setExpandedTodo(null);
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const startEditing = (todo) => {
    setEditingId(todo.id);
    setInputText(todo.text);
    setPurpose(todo.purpose);
    setCategory(todo.category);
  };

  const updateTodo = () => {
    if (editingId) {
      setTodos(todos.map(todo =>
        todo.id === editingId ? { 
          ...todo, 
          text: inputText,
          purpose: purpose,
          category: category,
        } : todo
      ));
      setEditingId(null);
      resetForm();
    }
  };

  const toggleExpand = (id) => {
    setExpandedTodo(expandedTodo === id ? null : id);
  };

  return (
    <div className="todo-container">
      <div className="todo-wrapper">
        <h1 className="todo-title">Todo App</h1>
        
        <div className="input-section">
          <div className="input-row">
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="category-select"
            >
              <option value="personal">Personal</option>
              <option value="work">Work</option>
              <option value="shopping">Shopping</option>
            </select>
            
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Add a new todo..."
              className="todo-input"
            />
          </div>

          <textarea
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            placeholder="Add purpose or description (optional)"
            className="purpose-input"
          />
          
          {editingId ? (
            <button onClick={updateTodo} className="update-btn">
              <Check className="btn-icon" />
              Update Todo
            </button>
          ) : (
            <button onClick={addTodo} className="add-btn">
              <Plus className="btn-icon" />
              Add Todo
            </button>
          )}
        </div>

        <div className="todo-list">
          {todos.map(todo => (
            <div
              key={todo.id}
              className={`todo-item ${todo.completed ? 'completed' : ''}`}
            >
              <div className="todo-item-header">
                <div className="todo-item-content">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                    className="todo-checkbox"
                  />
                  <span className={`todo-text ${todo.completed ? 'completed-text' : ''}`}>
                    {todo.text}
                  </span>
                  <span className="category-tag">
                    {todo.category}
                  </span>
                </div>
                
                <div className="todo-actions">
                  <button
                    onClick={() => toggleExpand(todo.id)}
                    className="action-btn"
                  >
                    {expandedTodo === todo.id ? 
                      <ChevronUp className="action-icon" /> : 
                      <ChevronDown className="action-icon" />
                    }
                  </button>
                  {editingId !== todo.id && (
                    <button
                      onClick={() => startEditing(todo)}
                      className="action-btn edit"
                    >
                      <Edit className="action-icon" />
                    </button>
                  )}
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="action-btn delete"
                  >
                    <Trash2 className="action-icon" />
                  </button>
                </div>
              </div>

              {expandedTodo === todo.id && (
                <div className="todo-details">
                  <p className="purpose-text">
                    <span className="detail-label">Purpose: </span>
                    {todo.purpose || 'No purpose added'}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {todos.length === 0 && (
          <div className="empty-state">
            No todos yet. Add one above!
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoApp;
