import { useState, useEffect } from 'react'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'

function App() {

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos")
    return saved !== null ? JSON.parse(saved) : [{ id: "1", title: "Gym Jaana", completed: false }, { id: "2", title: "Padhai Karna", completed: true }, { id: "3", title: "Code", completed: false }]
  })


  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  function handleTodo(text) {
    const newTodo = { id: crypto.randomUUID(), title: text, completed: false }
    const updated = [...todos, newTodo];
    setTodos(updated);
  }


  function handleDelete(id) {
    const afterDel = todos.filter((todo) => todo.id !== id);
    setTodos(afterDel);
  }

  function handleToggle(id) {
    const afterToggle = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
    setTodos(afterToggle);
  }


  function handleUpdate(id, text) {
    const afterUpdate = todos.map((todo) =>
      todo.id === id ? { ...todo, title: text } : todo
    )
    setTodos(afterUpdate)
  }
  const [filter, setFilter] = useState("all");
  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") {
      return !todo.completed;
    } else if (filter === "completed") {
      return todo.completed;
    } else {
      return true;
    }
  })
  console.log(visibleTodos)



  return (
    <div className="app">
      <h1>Todo List</h1>
      <TodoInput onAdd={handleTodo} />
      <div className='filters'>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>
      {
        visibleTodos.map((todo) => {
          return <TodoItem
            key={todo.id}
            text={todo.title}
            id={todo.id}
            onDelete={handleDelete}
            onToggle={handleToggle}
            completed={todo.completed}
            onUpdate={handleUpdate}

          />
        })
      }

    </div>
  )
}


export default App