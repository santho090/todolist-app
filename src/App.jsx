import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (e) => {
    e.preventDefault()
    if (!input.trim()) return
    setTodos([...todos, { id: Date.now(), text: input.trim(), completed: false }])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const remaining = todos.filter(t => !t.completed).length

  return (
    <div className="app">
      <div className="container">
        <h1>📝 Todo List</h1>
        
        <form onSubmit={addTodo} className="input-group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            autoFocus
          />
          <button type="submit">Add</button>
        </form>

        {todos.length > 0 && (
          <>
            <div className="filters">
              {['all', 'active', 'completed'].map(f => (
                <button
                  key={f}
                  className={`filter-btn ${filter === f ? 'active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f.charAt(0).toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>

            <ul className="todo-list">
              {filtered.map(todo => (
                <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <span className="checkmark"></span>
                    <span className="todo-text">{todo.text}</span>
                  </label>
                  <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>✕</button>
                </li>
              ))}
            </ul>

            <div className="footer">
              {remaining} item{remaining !== 1 ? 's' : ''} left
            </div>
          </>
        )}

        {todos.length === 0 && (
          <p className="empty">No todos yet. Add one above! ✨</p>
        )}
      </div>
    </div>
  )
}

export default App
