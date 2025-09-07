'use client';

import React from 'react';
import { FaSpinner } from 'react-icons/fa';

const Loading: React.FC = () => {
  return (
    <div className="flex justify-center items-center">
      <div role="status" className="animate-spin text-primary-200">
        <FaSpinner size={20} />
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default Loading;
