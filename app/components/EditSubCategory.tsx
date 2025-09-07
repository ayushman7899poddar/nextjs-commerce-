// components/EditSubCategory.tsx
'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';
import { IoClose } from "react-icons/io5";
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';

import uploadImage from '../utils/UploadImage';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';

import { RootState } from '../redux/store'; // Adjust path as needed

// Interfaces
interface CategoryType {
  _id: string;
  name: string;
}

interface SubCategoryType {
  _id: string;
  name: string;
  image: string;
  category: CategoryType[];
}

interface EditSubCategoryProps {
  close: () => void;
  data: SubCategoryType;
  fetchData: () => void;
}

const EditSubCategory: React.FC<EditSubCategoryProps> = ({ close, data, fetchData }) => {
  const [subCategoryData, setSubCategoryData] = useState<SubCategoryType>({
    _id: data._id,
    name: data.name,
    image: data.image,
    category: data.category || []
  });

  const allCategory = useSelector((state: RootState) => state.product.allCategory);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setSubCategoryData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUploadSubCategoryImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      const response = await uploadImage(file);
      const { data: ImageResponse } = response;

      setSubCategoryData(prev => ({
        ...prev,
        image: ImageResponse.data.url
      }));
    } catch (error) {
      AxiosToastError(error);
    }
  };

  const handleRemoveCategorySelected = (categoryId: string) => {
    const updatedCategories = subCategoryData.category.filter(cat => cat._id !== categoryId);

    setSubCategoryData(prev => ({
      ...prev,
      category: updatedCategories
    }));
  };

  const handleSubmitSubCategory = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const response = await Axios({
        ...SummaryApi.updateSubCategory,
        data: subCategoryData
      });

      const { data: responseData } = response;

      if (responseData.success) {
        toast.success(responseData.message);
        close();
        fetchData();
      }
    } catch (error) {
      AxiosToastError(error);
    }
  };

  return (
    <section className='fixed top-0 right-0 bottom-0 left-0 bg-neutral-800 bg-opacity-70 z-50 flex items-center justify-center p-4'>
      <div className='w-full max-w-5xl bg-white p-4 rounded'>
        <div className='flex items-center justify-between gap-3'>
          <h1 className='font-semibold'>Edit Sub Category</h1>
          <button onClick={close}>
            <IoClose size={25} />
          </button>
        </div>
        <form className='my-3 grid gap-3' onSubmit={handleSubmitSubCategory}>
          <div className='grid gap-1'>
            <label htmlFor='name'>Name</label>
            <input
              id='name'
              name='name'
              value={subCategoryData.name}
              onChange={handleChange}
              className='p-3 bg-blue-50 border outline-none focus-within:border-primary-200 rounded '
            />
          </div>

          <div className='grid gap-1'>
            <p>Image</p>
            <div className='flex flex-col lg:flex-row items-center gap-3'>
              <div className='border h-36 w-full lg:w-36 bg-blue-50 flex items-center justify-center'>
                {!subCategoryData.image ? (
                  <p className='text-sm text-neutral-400'>No Image</p>
                ) : (
                  <img
                    alt='subCategory'
                    src={subCategoryData.image}
                    className='w-full h-full object-scale-down'
                  />
                )}
              </div>
              <label htmlFor='uploadSubCategoryImage'>
                <div className='px-4 py-1 border border-primary-100 text-primary-200 rounded hover:bg-primary-200 hover:text-neutral-900 cursor-pointer'>
                  Upload Image
                </div>
                <input
                  type='file'
                  id='uploadSubCategoryImage'
                  className='hidden'
                  onChange={handleUploadSubCategoryImage}
                />
              </label>
            </div>
          </div>

          <div className='grid gap-1'>
            <label>Select Category</label>
            <div className='border focus-within:border-primary-200 rounded'>
              <div className='flex flex-wrap gap-2'>
                {subCategoryData.category.map(cat => (
                  <p key={cat._id + "selectedValue"} className='bg-white shadow-md px-1 m-1 flex items-center gap-2'>
                    {cat.name}
                    <div className='cursor-pointer hover:text-red-600' onClick={() => handleRemoveCategorySelected(cat._id)}>
                      <IoClose size={20} />
                    </div>
                  </p>
                ))}
              </div>

              <select
                className='w-full p-2 bg-transparent outline-none border'
                onChange={(e) => {
                  const value = e.target.value;
                  const categoryDetails = allCategory.find(el => el._id === value);
                  if (!categoryDetails) return;
                  setSubCategoryData(prev => ({
                    ...prev,
                    category: [...prev.category, categoryDetails]
                  }));
                }}
              >
                <option value="">Select Category</option>
                {allCategory.map(category => (
                  <option key={category._id + "subcategory"} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type='submit'
            className={`px-4 py-2 border
              ${subCategoryData.name && subCategoryData.image && subCategoryData.category.length > 0 ? 'bg-primary-200 hover:bg-primary-100' : 'bg-gray-200'}
              font-semibold
            `}
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
};

export default EditSubCategory;
