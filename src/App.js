import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editIndex, setEditIndex] = useState(null);

  const addTodo = () => {

    if (editIndex === null) {
      for (let i = 0; i < todos.length; i++) {
        if (todos[i] === inputValue) {
          return;
        }
      }
      setTodos([...todos, inputValue]);
    } else {
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = inputValue;
      setTodos(updatedTodos);
      setEditIndex(null);
    }
    setInputValue('');
  };
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  const handleEdit = (index) => {
    setInputValue(todos[index]);
    setEditIndex(index);
  }

  return (
    <div className="App">
      <h1>Todo List</h1>
      <input
        type="text"
        placeholder="Add a new todo"
        value={inputValue}
        onChange={handleInputChange}
      />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button className='teen' onClick={() => handleEdit(index)}>Edit</button>
            <button className='teens' onClick={() => setTodos(todos.filter((_, i) => i !== index))}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
