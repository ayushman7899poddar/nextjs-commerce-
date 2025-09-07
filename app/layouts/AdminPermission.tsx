'use client';

import React, { ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import isAdmin from '@/utils/isAdmin';

interface AdminPermissionProps {
  children: ReactNode;
}

const AdminPermission: React.FC<AdminPermissionProps> = ({ children }) => {
  const user = useSelector((state: RootState) => state.user);

  return (
    <>
      {isAdmin(user.role) ? (
        children
      ) : (
        <p className="text-red-600 bg-red-100 p-4">Do not have permission</p>
      )}
    </>
  );
};

export default AdminPermission;
