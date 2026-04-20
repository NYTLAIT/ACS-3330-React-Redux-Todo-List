import { useState } from 'react'
import './App.css'

import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";



function App() {
  return (
    <div>
      <h1>Redux To-Do List</h1>
      <AddTodo />
      <TodoList />
    </div>
  );
}

export default App
