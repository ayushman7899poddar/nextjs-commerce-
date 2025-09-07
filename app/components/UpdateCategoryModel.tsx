// components/UploadCategoryModal.tsx

'use client'

import React, { useState, ChangeEvent, FormEvent } from 'react';
import { IoClose } from 'react-icons/io5';
import uploadImage from '../utils/UploadImage';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import toast from 'react-hot-toast';
import AxiosToastError from '../utils/AxiosToastError';

type Props = {
    close: () => void;
    fetchData: () => void;
};

type CategoryData = {
    name: string;
    image: string;
};

const UploadCategoryModal: React.FC<Props> = ({ close, fetchData }) => {
    const [data, setData] = useState<CategoryData>({
        name: '',
        image: ''
    });

    const [loading, setLoading] = useState<boolean>(false);

    const handleOnChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            setLoading(true);

            const response = await Axios({
                ...SummaryApi.addCategory,
                data: data
            });

            const { data: responseData } = response;

            if (responseData.success) {
                toast.success(responseData.message);
                close();
                fetchData();
            }
        } catch (error) {
            AxiosToastError(error);
        } finally {
            setLoading(false);
        }
    };

    const handleUploadCategoryImage = async (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (!file) return;

        try {
            const response = await uploadImage(file);
            const { data: imageResponse } = response;

            setData((prev) => ({
                ...prev,
                image: imageResponse.data.url
            }));
        } catch (error) {
            toast.error('Failed to upload image');
        }
    };

    return (
        <section className='fixed top-0 bottom-0 left-0 right-0 p-4 bg-neutral-800 bg-opacity-60 flex items-center justify-center z-50'>
            <div className='bg-white max-w-4xl w-full p-4 rounded shadow-lg'>
                <div className='flex items-center justify-between'>
                    <h1 className='font-semibold text-lg'>Add Category</h1>
                    <button onClick={close} className='w-fit block ml-auto'>
                        <IoClose size={25} />
                    </button>
                </div>

                <form className='my-3 grid gap-4' onSubmit={handleSubmit}>
                    <div className='grid gap-1'>
                        <label htmlFor='categoryName'>Name</label>
                        <input
                            type='text'
                            id='categoryName'
                            name='name'
                            value={data.name}
                            onChange={handleOnChange}
                            placeholder='Enter category name'
                            className='bg-blue-50 p-2 border border-blue-100 focus-within:border-primary-200 outline-none rounded'
                        />
                    </div>

                    <div className='grid gap-1'>
                        <p>Image</p>
                        <div className='flex gap-4 flex-col lg:flex-row items-center'>
                            <div className='border bg-blue-50 h-36 w-full lg:w-36 flex items-center justify-center rounded'>
                                {data.image ? (
                                    <img
                                        alt='category'
                                        src={data.image}
                                        className='w-full h-full object-scale-down'
                                    />
                                ) : (
                                    <p className='text-sm text-neutral-500'>No Image</p>
                                )}
                            </div>

                            <label htmlFor='uploadCategoryImage'>
                                <div
                                    className={`px-4 py-2 rounded cursor-pointer border font-medium ${
                                        !data.name
                                            ? 'bg-gray-300 cursor-not-allowed'
                                            : 'border-primary-200 hover:bg-primary-100'
                                    }`}
                                >
                                    Upload Image
                                </div>
                                <input
                                    type='file'
                                    id='uploadCategoryImage'
                                    className='hidden'
                                    disabled={!data.name}
                                    onChange={handleUploadCategoryImage}
                                    accept='image/*'
                                />
                            </label>
                        </div>
                    </div>

                    <button
                        type='submit'
                        disabled={loading || !data.name || !data.image}
                        className={`
                            py-2 font-semibold rounded text-white 
                            ${data.name && data.image ? 'bg-primary-200 hover:bg-primary-100' : 'bg-gray-300 cursor-not-allowed'}
                        `}
                    >
                        {loading ? 'Uploading...' : 'Add Category'}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default UploadCategoryModal;
