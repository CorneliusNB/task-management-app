import React from 'react';
import { formatHeaderDate } from '../utils/dateUtils';

const Header = () => {
  const today = new Date();
  const dateString = formatHeaderDate(today);
  
  return (
    <div className="mb-8">
      <h1 className="text-2xl text-bold">Good Morning, User 👋</h1>
      <p className="text-muted mt-2 text-sm">
        It's {dateString}
      </p>
    </div>
  );
};

export default Header;
