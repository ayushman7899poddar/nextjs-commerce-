'use client';

import React from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import banner from '../assets/banner.jpg';
import bannerMobile from '../assets/banner-mobile.jpg';
import { valideURLConvert } from '../utils/valideURLConvert';
import CategoryWiseProductDisplay from '../components/CategoryWiseProductDisplay';
import { RootState } from '@/store/store';

interface Category {
  _id: string;
  name: string;
  image: string;
}

interface SubCategory {
  _id: string;
  name: string;
  category: { _id: string }[];
}

const Home: React.FC = () => {
  const router = useRouter();
  const loadingCategory = useSelector((state: RootState) => state.product.loadingCategory);
  const categoryData = useSelector((state: RootState) => state.product.allCategory as Category[]);
  const subCategoryData = useSelector(
    (state: RootState) => state.product.allSubCategory as SubCategory[]
  );

  const handleRedirectProductListPage = (id: string, cat: string) => {
    const subcategory = subCategoryData.find(sub =>
      sub.category.some(c => c._id === id)
    );

    if (!subcategory) return;

    const url = `/${valideURLConvert(cat)}-${id}/${valideURLConvert(subcategory.name)}-${subcategory._id}`;
    router.push(url);
  };

  return (
    <section className="bg-white">
      <div className="container mx-auto">
        <div className="w-full h-full min-h-48 bg-blue-100 rounded animate-pulse my-2 lg:animate-none lg:my-0">
          <Image src={banner} alt="banner" className="hidden lg:block w-full h-full" />
          <Image src={bannerMobile} alt="banner mobile" className="lg:hidden w-full h-full" />
        </div>
      </div>

      <div className="container mx-auto px-4 my-2 grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-2">
        {loadingCategory
          ? Array.from({ length: 12 }).map((_, index) => (
              <div key={index} className="bg-white rounded p-4 min-h-36 grid gap-2 shadow animate-pulse">
                <div className="bg-blue-100 min-h-24 rounded" />
                <div className="bg-blue-100 h-8 rounded" />
              </div>
            ))
          : categoryData.map(cat => (
              <div key={cat._id} className="w-full h-full cursor-pointer" onClick={() => handleRedirectProductListPage(cat._id, cat.name)}>
                <img src={cat.image} alt={cat.name} className="w-full h-full object-scale-down" />
              </div>
            ))}
      </div>

      {categoryData.map(c => (
        <CategoryWiseProductDisplay key={c._id} id={c._id} name={c.name} />
      ))}
    </section>
  );
};

export default Home;
