'use client'

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react"
import Axios from "../utils/Axios"
import SummaryApi from "../common/SummaryApi"
import { useDispatch, useSelector } from "react-redux"
import { handleAddItemCart } from "../store/cartProduct"
import AxiosToastError from "../utils/AxiosToastError"
import toast from "react-hot-toast"
import { pricewithDiscount } from "../utils/PriceWithDiscount"
import { handleAddAddress } from "../store/addressSlice"
import { setOrder } from "../store/orderSlice"
import type { RootState } from "../store"  // <-- adjust path to your store types

interface GlobalContextProps {
  fetchCartItem: () => Promise<void>
  updateCartItem: (id: string, qty: number) => Promise<any>
  deleteCartItem: (cartId: string) => Promise<void>
  fetchAddress: () => Promise<void>
  fetchOrder: () => Promise<void>
  totalPrice: number
  totalQty: number
  notDiscountTotalPrice: number
}

export const GlobalContext = createContext<GlobalContextProps | null>(null)

export const useGlobalContext = (): GlobalContextProps => {
  const context = useContext(GlobalContext)
  if (!context) {
    throw new Error("useGlobalContext must be used within GlobalProvider")
  }
  return context
}

interface GlobalProviderProps {
  children: ReactNode
}

const GlobalProvider: React.FC<GlobalProviderProps> = ({ children }) => {
  const dispatch = useDispatch()
  const [totalPrice, setTotalPrice] = useState<number>(0)
  const [notDiscountTotalPrice, setNotDiscountTotalPrice] = useState<number>(0)
  const [totalQty, setTotalQty] = useState<number>(0)

  const cartItem = useSelector((state: RootState) => state.cartItem.cart)
  const user = useSelector((state: RootState) => state.user)

  const fetchCartItem = async (): Promise<void> => {
    try {
      const response = await Axios({ ...SummaryApi.getCartItem })
      const { data: responseData } = response

      if (responseData.success) {
        dispatch(handleAddItemCart(responseData.data))
        console.log(responseData)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const updateCartItem = async (id: string, qty: number): Promise<any> => {
    try {
      const response = await Axios({
        ...SummaryApi.updateCartItemQty,
        data: {
          _id: id,
          qty,
        },
      })
      const { data: responseData } = response

      if (responseData.success) {
        // toast.success(responseData.message)
        await fetchCartItem()
        return responseData
      }
    } catch (error) {
      AxiosToastError(error)
      return error
    }
  }

  const deleteCartItem = async (cartId: string): Promise<void> => {
    try {
      const response = await Axios({
        ...SummaryApi.deleteCartItem,
        data: {
          _id: cartId,
        },
      })
      const { data: responseData } = response

      if (responseData.success) {
        toast.success(responseData.message)
        await fetchCartItem()
      }
    } catch (error) {
      AxiosToastError(error)
    }
  }

  useEffect(() => {
    const qty = cartItem.reduce((preve, curr) => {
      return preve + curr.quantity
    }, 0)
    setTotalQty(qty)

    const tPrice = cartItem.reduce((preve, curr) => {
      const priceAfterDiscount = pricewithDiscount(
        curr?.productId?.price,
        curr?.productId?.discount
      )
      return preve + priceAfterDiscount * curr.quantity
    }, 0)
    setTotalPrice(tPrice)

    const notDiscountPrice = cartItem.reduce((preve, curr) => {
      return preve + curr?.productId?.price * curr.quantity
    }, 0)
    setNotDiscountTotalPrice(notDiscountPrice)
  }, [cartItem])

  const handleLogoutOut = (): void => {
    localStorage.clear()
    dispatch(handleAddItemCart([]))
  }

  const fetchAddress = async (): Promise<void> => {
    try {
      const response = await Axios({ ...SummaryApi.getAddress })
      const { data: responseData } = response

      if (responseData.success) {
        dispatch(handleAddAddress(responseData.data))
      }
    } catch (error) {
      // AxiosToastError(error)
    }
  }

  const fetchOrder = async (): Promise<void> => {
    try {
      const response = await Axios({ ...SummaryApi.getOrderItems })
      const { data: responseData } = response

      if (responseData.success) {
        dispatch(setOrder(responseData.data))
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchCartItem()
    handleLogoutOut()
    fetchAddress()
    fetchOrder()
  }, [user])

  return (
    <GlobalContext.Provider
      value={{
        fetchCartItem,
        updateCartItem,
        deleteCartItem,
        fetchAddress,
        totalPrice,
        totalQty,
        notDiscountTotalPrice,
        fetchOrder,
      }}
    >
      {children}
    </GlobalContext.Provider>
  )
}

export default GlobalProvider
