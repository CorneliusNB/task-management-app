import React from 'react';
import { getDisplayDateStr } from '../utils/dateUtils';

const TaskItem = ({ task, onToggle }) => {
  const badgeText = getDisplayDateStr(task.date);
  
  let badgeClass = 'badge-date';
  if (badgeText === 'Today') badgeClass = 'badge-today';
  // typo yg sesuai dgn mockup figma "Tommorow"
  else if (badgeText === 'Tommorow') badgeClass = 'badge-tomorrow';

  // ubah style bground kl udh beres
  const itemStyle = {
    padding: '0.8rem 1rem',
    background: task.completed ? 'var(--surface-checked)' : 'var(--surface)',
    borderRadius: '0.5rem',
    marginBottom: '0.5rem',
  };

  return (
    <div className="flex items-center justify-between" style={itemStyle}>
      <div className="flex items-center gap-4">
        <input 
          type="checkbox" 
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span 
          className="text-sm font-medium"
          style={{ 
            textDecoration: task.completed ? 'line-through' : 'none',
            color: task.completed ? 'var(--text-muted)' : 'var(--text-main)',
          }}
        >
          {task.title}
        </span>
      </div>
      <div>
        <span className={`badge ${badgeClass}`}>
          {badgeText}
        </span>
      </div>
    </div>
  );
};

export default TaskItem;
