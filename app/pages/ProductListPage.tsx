'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Axios from '../utils/Axios';
import SummaryApi from '../common/SummaryApi';
import Link from 'next/link';
import AxiosToastError from '../utils/AxiosToastError';
import Loading from '../components/Loading';
import CardProduct from '../components/CardProduct';
import { useSelector } from 'react-redux';
import { valideURLConvert } from '../utils/valideURLConvert';

// Define types for product and sub-category data
interface SubCategory {
  _id: string;
  name: string;
  image: string;
  category: { _id: string; name: string }[];
}

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

const ProductListPage: React.FC = () => {
  const router = useRouter();
  const { subCategory, category } = router.query;

  const [data, setData] = useState<Product[]>([]);
  const [page, setPage] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [totalPage, setTotalPage] = useState<number>(1);
  const [DisplaySubCategory, setDisplaySubCategory] = useState<SubCategory[]>([]);

  const AllSubCategory = useSelector((state: any) => state.product.allSubCategory);

  // Extract sub-category and category IDs from the URL
  const subCategoryName = subCategory ? (subCategory as string).split('-').join(' ') : '';
  const categoryId = category ? (category as string).split('-').pop() : '';
  const subCategoryId = subCategory ? (subCategory as string).split('-').pop() : '';

  const fetchProductData = async () => {
    try {
      setLoading(true);
      const response = await Axios({
        ...SummaryApi.getProductByCategoryAndSubCategory,
        data: {
          categoryId: categoryId,
          subCategoryId: subCategoryId,
          page: page,
          limit: 8,
        }
      });

      const { data: responseData } = response;
      
      if (responseData.success) {
        if (responseData.page === 1) {
          setData(responseData.data);
        } else {
          setData((prevData) => [...prevData, ...responseData.data]);
        }
        setTotalPage(responseData.totalCount);
      }
    } catch (error) {
      AxiosToastError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [router.query]);

  useEffect(() => {
    const sub = AllSubCategory.filter((s: SubCategory) => {
      return s.category.some((el: { _id: string }) => el._id === categoryId);
    });
    setDisplaySubCategory(sub);
  }, [router.query, AllSubCategory]);

  return (
    <section className="sticky top-24 lg:top-20">
      <div className="container sticky top-24 mx-auto grid grid-cols-[90px,1fr] md:grid-cols-[200px,1fr] lg:grid-cols-[280px,1fr]">
        
        {/* Sub-category section */}
        <div className="min-h-[88vh] max-h-[88vh] overflow-y-scroll grid gap-1 shadow-md scrollbarCustom bg-white py-2">
          {DisplaySubCategory.map((s) => {
            const link = `/${valideURLConvert(s?.category[0]?.name)}-${s?.category[0]?._id}/${valideURLConvert(s.name)}-${s._id}`;
            return (
              <Link
                key={s._id}
                href={link}
                className={`w-full p-2 lg:flex items-center lg:w-full lg:h-16 box-border lg:gap-4 border-b hover:bg-green-100 cursor-pointer ${subCategoryId === s._id ? 'bg-green-100' : ''}`}
              >
                <div className="w-fit max-w-28 mx-auto lg:mx-0 bg-white rounded box-border">
                  <img
                    src={s.image}
                    alt="subCategory"
                    className="w-14 lg:h-14 lg:w-12 h-full object-scale-down"
                  />
                </div>
                <p className="-mt-6 lg:mt-0 text-xs text-center lg:text-left lg:text-base">{s.name}</p>
              </Link>
            );
          })}
        </div>

        {/* Product list section */}
        <div className="sticky top-20">
          <div className="bg-white shadow-md p-4 z-10">
            <h3 className="font-semibold">{subCategoryName}</h3>
          </div>

          <div>
            <div className="min-h-[80vh] max-h-[80vh] overflow-y-auto relative">
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 p-4 gap-4">
                {data.map((p) => (
                  <CardProduct data={p} key={p._id} />
                ))}
              </div>
            </div>

            {loading && <Loading />}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductListPage;
