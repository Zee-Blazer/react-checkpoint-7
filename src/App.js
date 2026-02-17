import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTask, toggleTask, editTask, deleteTask } from './features/tasksSlice';
import AddTask from './components/AddTask';
import ListTask from './components/ListTask';
import './index.css';

function App() {
  const dispatch = useDispatch();
  const tasks = useSelector(state => state.tasks.tasks);
  const filter = useSelector(state => state.tasks.filter);

  const handleAddTask = (description) => {
    dispatch(addTask({ id: Date.now(), description, isDone: false }));
  };

  const handleToggle = (id) => {
    dispatch(toggleTask(id));
  };

  const handleEdit = (id, newDescription) => {
    dispatch(editTask({ id, description: newDescription }));
  };

  const handleDelete = (id) => {
    dispatch(deleteTask(id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.isDone;
    if (filter === 'not') return !task.isDone;
    return true;
  });

  return (
    <div className="app">
      <h1>ToDo App — Redux</h1>
      <AddTask onAdd={handleAddTask} />
      <ListTask
        tasks={filteredTasks}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;