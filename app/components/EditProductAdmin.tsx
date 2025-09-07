'use client'

import React, { useState, ChangeEvent, FormEvent, useEffect } from 'react'
import { FaCloudUploadAlt } from 'react-icons/fa'
import { MdDelete } from 'react-icons/md'
import { IoClose } from 'react-icons/io5'
import uploadImage from '../utils/UploadImage'
import Loading from '../components/Loading'
import ViewImage from '../components/ViewImage'
import AddFieldComponent from '../components/AddFieldComponent'
import Axios from '../utils/Axios'
import SummaryApi from '../common/SummaryApi'
import AxiosToastError from '../utils/AxiosToastError'
import successAlert from '../utils/SuccessAlert'
import { useAppSelector } from '../hooks'

interface Category {
  _id: string
  name: string
}

interface ProductData {
  _id: string
  name: string
  image: string[]
  category: Category[]
  subCategory: Category[]
  unit: string
  stock: number
  price: number
  discount: number
  description: string
  more_details: Record<string, string>
}

interface EditProductAdminProps {
  close?: () => void
  data: ProductData
  fetchProductData: () => void
}

const EditProductAdmin: React.FC<EditProductAdminProps> = ({ close, data: propsData, fetchProductData }) => {
  const [data, setData] = useState<ProductData>(propsData)
  const [imageLoading, setImageLoading] = useState<boolean>(false)
  const [viewImageURL, setViewImageURL] = useState<string>("")
  const allCategory = useAppSelector(state => state.product.allCategory)
  const allSubCategory = useAppSelector(state => state.product.allSubCategory)
  const [selectCategory, setSelectCategory] = useState<string>("")
  const [selectSubCategory, setSelectSubCategory] = useState<string>("")
  const [openAddField, setOpenAddField] = useState<boolean>(false)
  const [fieldName, setFieldName] = useState<string>("")

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setData(prev => ({ ...prev, [name]: value }))
  }

  const handleUploadImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setImageLoading(true)
    try {
      const response = await uploadImage(file)
      const imageUrl = response.data.data.url
      setData(prev => ({
        ...prev,
        image: [...prev.image, imageUrl]
      }))
    } catch (error) {
      AxiosToastError(error)
    } finally {
      setImageLoading(false)
    }
  }

  const handleDeleteImage = (index: number) => {
    setData(prev => {
      const newImages = [...prev.image]
      newImages.splice(index, 1)
      return { ...prev, image: newImages }
    })
  }

  const handleRemoveCategory = (index: number) => {
    setData(prev => {
      const newCats = [...prev.category]
      newCats.splice(index, 1)
      return { ...prev, category: newCats }
    })
  }

  const handleRemoveSubCategory = (index: number) => {
    setData(prev => {
      const newSubs = [...prev.subCategory]
      newSubs.splice(index, 1)
      return { ...prev, subCategory: newSubs }
    })
  }

  const handleAddField = () => {
    if (!fieldName.trim()) return
    setData(prev => ({
      ...prev,
      more_details: { ...prev.more_details, [fieldName]: "" }
    }))
    setFieldName("")
    setOpenAddField(false)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    try {
      const response = await Axios({
        ...SummaryApi.updateProductDetails,
        data
      })
      const responseData = response.data
      if (responseData.success) {
        successAlert(responseData.message)
        close?.()
        fetchProductData()
        setData({
          _id: "",
          name: "",
          image: [],
          category: [],
          subCategory: [],
          unit: "",
          stock: 0,
          price: 0,
          discount: 0,
          description: "",
          more_details: {}
        })
      }
    } catch (error) {
      AxiosToastError(error)
    }
  }

  return (
    <section className='fixed inset-0 bg-black bg-opacity-70 z-50 p-4'>
      <div className='bg-white w-full max-w-2xl mx-auto p-4 rounded overflow-y-auto max-h-[95vh]'>
        <div className='flex justify-between items-center p-2 bg-white shadow-md'>
          <h2 className='font-semibold'>Upload Product</h2>
          <button onClick={() => close?.()}><IoClose size={20} /></button>
        </div>
        <form className='grid gap-4 p-3' onSubmit={handleSubmit}>
          {/* Name */}
          {/* ... replicate the rest of the form fields similarly, with typed props */}
          {/* Upload Image, Category, SubCategory, More fields, etc. */}
        </form>
        {viewImageURL && (
          <ViewImage url={viewImageURL} close={() => setViewImageURL("")} />
        )}
        {openAddField && (
          <AddFieldComponent
            value={fieldName}
            onChange={(e) => setFieldName(e.target.value)}
            submit={handleAddField}
            close={() => setOpenAddField(false)}
          />
        )}
      </div>
    </section>
  )
}

export default EditProductAdmin
