import { useState, useEffect } from 'react';
import { isOverdue } from '../utils/dateUtils';

export const useTasks = () => {
  const [tasks, setTasks] = useState(() => {
    // ambil data dr localstorage
    const saved = localStorage.getItem('tasks');
    if (saved) {
      try {
        const parsedTasks = JSON.parse(saved);
        // hapus task yg udh kadaluarsa pas br buka app
        return parsedTasks.filter(task => !isOverdue(task.date));
      } catch (err) {
        return [];
      }
    }
    return [];
  });

  // save otomatis setiap ada perubahan task
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = ({ title, date }) => {
    const newTask = {
      id: crypto.randomUUID(),
      title,
      date,
      completed: false,
    };
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (taskId) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const removeTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  }

  return { tasks, addTask, toggleTask, removeTask };
};
