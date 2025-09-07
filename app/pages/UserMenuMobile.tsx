'use client'

import React from 'react'
import UserMenu from '../components/UserMenu'
import { IoClose } from "react-icons/io5"

const UserMenuMobile: React.FC = () => {
  const handleBack = () => {
    if (typeof window !== 'undefined') {
      window.history.back()
    }
  }

  return (
    <section className='bg-white h-full w-full py-2'>
      <button onClick={handleBack} className='text-neutral-800 block w-fit ml-auto'>
        <IoClose size={25} />
      </button>
      <div className='container mx-auto px-3 pb-8'>
        <UserMenu />
      </div>
    </section>
  )
}

export default UserMenuMobile
