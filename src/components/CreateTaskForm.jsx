import React, { useState } from 'react';

const CreateTaskForm = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');

  // pas submit form
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    
    onAdd({
      title: title.trim(),
      date: date
    });
    
    // reset form nya
    setTitle('');
    setDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-4 items-end mb-8 mt-8">
      <div style={{ flex: 1.5 }}>
        <label className="text-sm font-semibold" style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 600 }}>
          What do you want to do?
        </label>
        <input 
          type="text" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Study for mid exams..." 
          className="input-field"
          required
        />
      </div>
      <div style={{ flex: 1 }}>
        <label className="text-sm font-semibold" style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 600 }}>
          When should it be done?
        </label>
        <div style={{ position: 'relative' }}>
          <input 
            type="date" 
            value={date}
            required
            onChange={(e) => setDate(e.target.value)}
            className="input-field"
            style={{ paddingRight: '2rem' }}
          />
        </div>
      </div>
      <div style={{ paddingBottom: '0.1rem' }}>
        <button type="submit" className="btn-primary">
          Create
        </button>
      </div>
    </form>
  );
};

export default CreateTaskForm;
