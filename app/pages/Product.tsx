'use client';

import React, { useEffect, useState } from 'react';
import SummaryApi from '../common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import Axios from '../utils/Axios';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

const Product: React.FC = () => {
  const [productData, setProductData] = useState<Product[]>([]);
  const [page, setPage] = useState<number>(1);

  const fetchProductData = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.getProduct,
        data: {
          page: page,
        },
      });

      const { data: responseData } = response;

      console.log('product page ', responseData);
      if (responseData.success) {
        setProductData(responseData.data);
      }
    } catch (error) {
      AxiosToastError(error);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [page]); // Added `page` as dependency to refetch on page change

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Product List</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {productData.length > 0 ? (
          productData.map((product) => (
            <div key={product.id} className="p-4 border rounded shadow-md">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover mb-4"
              />
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-sm text-gray-600">{product.description}</p>
              <p className="font-bold mt-2">${product.price}</p>
            </div>
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>

      {/* Pagination (if required) */}
      <div className="mt-4 flex justify-center">
        <button
          className="bg-blue-500 text-white py-2 px-4 rounded mr-2"
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
        >
          Previous
        </button>
        <span className="py-2 px-4">{`Page ${page}`}</span>
        <button
          className="bg-blue-500 text-white py-2 px-4 rounded ml-2"
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Product;
