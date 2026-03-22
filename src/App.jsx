import React from 'react';
import Header from './components/Header';
import CreateTaskForm from './components/CreateTaskForm';
import TaskGroup from './components/TaskGroup';
import { useTasks } from './hooks/useTasks';
import { isToday } from './utils/dateUtils';

function App() {
  const { tasks, addTask, toggleTask } = useTasks();

  const todayTasks = tasks.filter(t => isToday(t.date));
  const otherTasks = tasks.filter(t => !isToday(t.date));

  return (
    <div className="container" style={{ minHeight: '100vh' }}>
      <Header />
      <CreateTaskForm onAdd={addTask} />
      
      <TaskGroup 
        title="Today" 
        tasks={todayTasks} 
        onToggle={toggleTask} 
      />
      
      <TaskGroup 
        title="Other" 
        tasks={otherTasks} 
        onToggle={toggleTask} 
      />
    </div>
  );
}

export default App;
