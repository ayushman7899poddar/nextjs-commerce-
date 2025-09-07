// components/UploadSubCategoryModal.tsx

'use client'

import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { IoClose } from 'react-icons/io5';
import uploadImage from '../utils/UploadImage';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import toast from 'react-hot-toast';
import AxiosToastError from '../utils/AxiosToastError';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store'; // Adjust path if needed

type Props = {
    close: () => void;
    fetchData: () => void;
};

type Category = {
    _id: string;
    name: string;
};

type SubCategoryData = {
    name: string;
    image: string;
    category: Category[];
};

const UploadSubCategoryModal: React.FC<Props> = ({ close, fetchData }) => {
    const [subCategoryData, setSubCategoryData] = useState<SubCategoryData>({
        name: '',
        image: '',
        category: []
    });

    const allCategory = useSelector((state: RootState) => state.product.allCategory);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setSubCategoryData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleUploadSubCategoryImage = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            const response = await uploadImage(file);
            const { data: imageResponse } = response;

            setSubCategoryData((prev) => ({
                ...prev,
                image: imageResponse.data.url
            }));
        } catch (error) {
            toast.error("Failed to upload image");
        }
    };

    const handleRemoveCategorySelected = (categoryId: string) => {
        const updatedCategories = subCategoryData.category.filter(cat => cat._id !== categoryId);
        setSubCategoryData((prev) => ({
            ...prev,
            category: updatedCategories
        }));
    };

    const handleSubmitSubCategory = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await Axios({
                ...SummaryApi.createSubCategory,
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
                    <h1 className='font-semibold'>Add Sub Category</h1>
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
                            className='p-3 bg-blue-50 border outline-none focus-within:border-primary-200 rounded'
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
                                    accept='image/*'
                                />
                            </label>
                        </div>
                    </div>

                    <div className='grid gap-1'>
                        <label>Select Category</label>
                        <div className='border focus-within:border-primary-200 rounded'>
                            {/* Display selected categories */}
                            <div className='flex flex-wrap gap-2 p-2'>
                                {subCategoryData.category.map((cat) => (
                                    <p key={cat._id} className='bg-white shadow-md px-2 py-1 m-1 flex items-center gap-2 rounded'>
                                        {cat.name}
                                        <span
                                            className='cursor-pointer hover:text-red-600'
                                            onClick={() => handleRemoveCategorySelected(cat._id)}
                                        >
                                            <IoClose size={20} />
                                        </span>
                                    </p>
                                ))}
                            </div>

                            {/* Category selection dropdown */}
                            <select
                                className='w-full p-2 bg-transparent outline-none border-t'
                                onChange={(e) => {
                                    const value = e.target.value;
                                    const categoryDetails = allCategory.find(el => el._id === value);
                                    if (!categoryDetails) return;

                                    // Prevent duplicates
                                    if (subCategoryData.category.some(cat => cat._id === categoryDetails._id)) return;

                                    setSubCategoryData((prev) => ({
                                        ...prev,
                                        category: [...prev.category, categoryDetails]
                                    }));
                                }}
                            >
                                <option value="">Select Category</option>
                                {allCategory.map((category) => (
                                    <option key={category._id} value={category._id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <button
                        type='submit'
                        disabled={
                            !subCategoryData.name || !subCategoryData.image || subCategoryData.category.length === 0
                        }
                        className={`px-4 py-2 border font-semibold rounded ${
                            subCategoryData.name && subCategoryData.image && subCategoryData.category.length > 0
                                ? 'bg-primary-200 hover:bg-primary-100'
                                : 'bg-gray-200 cursor-not-allowed'
                        }`}
                    >
                        Submit
                    </button>
                </form>
            </div>
        </section>
    );
};

export default UploadSubCategoryModal;
