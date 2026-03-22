import React, { useState } from 'react';
import TaskItem from './TaskItem';

const TaskGroup = ({ title, tasks, onToggle }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  // jgn render kl ga ada task
  if (!tasks || tasks.length === 0) return null;

  return (
    <div className="mt-8">
      <div 
        className="flex items-center gap-2 mb-4" 
        style={{ cursor: 'pointer', userSelect: 'none', marginLeft: '-1.5rem' }}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div style={{ width: '1.5rem', display: 'flex', justifyContent: 'center' }}>
          <svg 
            width="14" height="14" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
            strokeLinecap="round" 
            strokeLinejoin="round"
            style={{
              transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)',
              transition: 'transform 0.2s ease',
              color: 'var(--text-main)'
            }}
          >
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </div>
        
        <span className="text-medium flex items-center gap-2 text-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          {title}
        </span>
        <span className="count-badge">
          {tasks.length}
        </span>
      </div>

      <div 
        style={{ 
          display: isExpanded ? 'block' : 'none',
        }}
      >
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onToggle={onToggle} />
        ))}
      </div>
    </div>
  );
};

export default TaskGroup;
