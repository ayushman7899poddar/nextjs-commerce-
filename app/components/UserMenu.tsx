'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/store/store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Divider from './Divider';
import Axios from '@/utils/Axios';
import SummaryApi from '@/common/SummaryApi';
import { logout } from '@/store/userSlice';
import toast from 'react-hot-toast';
import AxiosToastError from '@/utils/AxiosToastError';
import { HiOutlineExternalLink } from 'react-icons/hi';
import isAdmin from '@/utils/isAdmin';

interface UserMenuProps {
  close?: () => void;
}

const UserMenu: React.FC<UserMenuProps> = ({ close }) => {
  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.logout,
      });

      if (response.data.success) {
        close?.();
        dispatch(logout());
        localStorage.clear();
        toast.success(response.data.message);
        router.push('/');
      }
    } catch (error) {
      console.error(error);
      AxiosToastError(error);
    }
  };

  const handleClose = () => {
    close?.();
  };

  return (
    <div>
      <div className="font-semibold">My Account</div>
      <div className="text-sm flex items-center gap-2">
        <span className="max-w-52 text-ellipsis line-clamp-1">
          {user.name || user.mobile}{' '}
          <span className="text-medium text-red-600">
            {user.role === 'ADMIN' ? '(Admin)' : ''}
          </span>
        </span>
        <Link href="/dashboard/profile" className="hover:text-primary-200" onClick={handleClose}>
          <HiOutlineExternalLink size={15} />
        </Link>
      </div>

      <Divider />

      <div className="text-sm grid gap-1">
        {isAdmin(user.role) && (
          <Link href="/dashboard/category" className="px-2 hover:bg-orange-200 py-1" onClick={handleClose}>
            Category
          </Link>
        )}

        {isAdmin(user.role) && (
          <Link href="/dashboard/subcategory" className="px-2 hover:bg-orange-200 py-1" onClick={handleClose}>
            Sub Category
          </Link>
        )}

        {isAdmin(user.role) && (
          <Link href="/dashboard/upload-product" className="px-2 hover:bg-orange-200 py-1" onClick={handleClose}>
            Upload Product
          </Link>
        )}

        {isAdmin(user.role) && (
          <Link href="/dashboard/product" className="px-2 hover:bg-orange-200 py-1" onClick={handleClose}>
            Product
          </Link>
        )}

        <Link href="/dashboard/myorders" className="px-2 hover:bg-orange-200 py-1" onClick={handleClose}>
          My Orders
        </Link>

        <Link href="/dashboard/address" className="px-2 hover:bg-orange-200 py-1" onClick={handleClose}>
          Save Address
        </Link>

        <button onClick={handleLogout} className="text-left px-2 hover:bg-orange-200 py-1">
          Log Out
        </button>
      </div>
    </div>
  );
};

export default UserMenu;
