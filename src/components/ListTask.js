import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../features/tasksSlice';
import Task from './Task';

export default function ListTask({ tasks, onToggle, onEdit, onDelete }) {
  const dispatch = useDispatch();
  const filter = useSelector(state => state.tasks.filter);

  return (
    <>
      <div className="filter">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => dispatch(setFilter('all'))}
        >
          All
        </button>
        <button
          className={filter === 'done' ? 'active' : ''}
          onClick={() => dispatch(setFilter('done'))}
        >
          Done
        </button>
        <button
          className={filter === 'not' ? 'active' : ''}
          onClick={() => dispatch(setFilter('not'))}
        >
          Not Done
        </button>
      </div>
      <div className="task-list">
        {tasks.map(task => (
          <Task
            key={task.id}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </>
  );
}