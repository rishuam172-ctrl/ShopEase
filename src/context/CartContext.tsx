import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'

interface CartItem {
  id: number | string
  title: string
  price: number
  quantity: number
  [key: string]: any
}

interface CartContextType {
  items: CartItem[]
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addToCart: (item: CartItem) => void
  removeFromCart: (id: number | string) => void
  updateQuantity: (id: number | string, quantity: number) => void
  clearCart: () => void
  totalItems: number
  subtotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

interface CartProviderProps {
  children: ReactNode
}

export function CartProvider({ children }: CartProviderProps) {
  // Load cart from localStorage initially
  const [items, setItems] = useState<CartItem[]>(() => {
    const storedCart = localStorage.getItem('cartItems')
    return storedCart ? JSON.parse(storedCart) : []
  })

  const [isOpen, setIsOpen] = useState(false)

  const openCart = () => setIsOpen(true)

  const closeCart = () => setIsOpen(false)

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(items))
  }, [items])

  const addToCart = (item: CartItem) => {
    setItems((previousItems) => {
      const existingItem = previousItems.find(
        (cartItem) => cartItem.id === item.id
      )

      if (existingItem) {
        return previousItems.map((cartItem) => {
          if (cartItem.id === item.id) {
            return {
              ...cartItem,
              quantity: cartItem.quantity + item.quantity,
            }
          }

          return cartItem
        })
      }

      return [...previousItems, item]
    })
  }

  const removeFromCart = (id: number | string) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  const updateQuantity = (id: number | string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id)
      return
    }

    setItems((previousItems) => {
      return previousItems.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            quantity: quantity,
          }
        }

        return item
      })
    })
  }

  const clearCart = () => {
    setItems([])
  }

  const totalItems = items.reduce((sum, item) => {
    return sum + item.quantity
  }, 0)

  const subtotal = items.reduce((sum, item) => {
    return sum + item.price * item.quantity
  }, 0)

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextType {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }

  return context
}
