'use client';

import React from 'react';
import { FiInbox } from 'react-icons/fi'; // Example icon for "No Data"

const NoData: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4 gap-2">
      <FiInbox size={72} className="text-neutral-400" />
      <p className="text-neutral-500">No Data</p>
    </div>
  );
};

export default NoData;
