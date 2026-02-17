import { createSlice } from '@reduxjs/toolkit';

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    tasks: [
      { id: 1, description: 'Learn React', isDone: false },
      { id: 2, description: 'Build a ToDo app', isDone: true },
      { id: 3, description: 'Master Redux', isDone: false }
    ],
    filter: 'all' // 'all', 'done', 'not'
  },
  reducers: {
    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },
    toggleTask: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    editTask: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) task.description = action.payload.description;
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
});

export const { addTask, toggleTask, editTask, deleteTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;