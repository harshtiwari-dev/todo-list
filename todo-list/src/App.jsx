import { useState } from 'react'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'

function App() {

  const [todos, setTodos] = useState([{ id: "1", title: "Gym Jaana", completed: false }, { id: "2", title: "Padhai Karna", completed: true }, { id: "3", title: "Code", completed: false },])

  function handleTodo(text) {
    const newTodo = { id: crypto.randomUUID(), title: text, completed: false }
    setTodos([...todos, newTodo]);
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

  function handleUpdate(id , text){
    const afterUpdate = todos.map((todo)=>
      todo.id === id ? {...todo , title : text } : todo
    )
    setTodos(afterUpdate)
  }


  return (
    <div>
      <h1>Todo List</h1>
      <TodoInput onAdd={handleTodo} />
      {
        todos.map((todo) => {
          return <TodoItem
            key={todo.id}
            text={todo.title}
            id={todo.id}
            onDelete={handleDelete}
            onToggle={handleToggle}
            completed = {todo.completed}
            onUpdate = {handleUpdate}

          />
        })
      }
    </div>
  )
}


export default App