'use client';

import React from 'react';
import UserMenu from '@/components/UserMenu';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

// Since Next.js doesn’t use react-router-dom's <Outlet />,
// you will likely use `children` or `next/navigation` for routing.

interface DashboardProps {
  children: React.ReactNode;
}

const Dashboard: React.FC<DashboardProps> = ({ children }) => {
  const user = useSelector((state: RootState) => state.user);

  console.log('user dashboard', user);

  return (
    <section className="bg-white">
      <div className="container mx-auto p-3 grid lg:grid-cols-[250px,1fr]">
        {/* left for menu */}
        <div className="py-4 sticky top-24 max-h-[calc(100vh-96px)] overflow-y-auto hidden lg:block border-r">
          <UserMenu />
        </div>

        {/* right for content */}
        <div className="bg-white min-h-[75vh]">{children}</div>
      </div>
    </section>
  );
};

export default Dashboard;
