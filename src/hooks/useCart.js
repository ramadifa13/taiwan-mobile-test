import { useMemo, useState } from 'react'

export function useCart() {
  const [cart, setCart] = useState([])
  const itemCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart])
  const total = useMemo(() => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0), [cart])

  function add(product) {
    setCart((current) => {
      const found = current.some((item) => item.product.id === product.id)
      return found
        ? current.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { product, quantity: 1 }]
    })
  }

  function updateQuantity(productId, change) {
    setCart((current) => current
      .map((item) => item.product.id === productId ? { ...item, quantity: Math.max(0, item.quantity + change) } : item)
      .filter((item) => item.quantity > 0))
  }

  function remove(productId) {
    setCart((current) => current.filter((item) => item.product.id !== productId))
  }

  return { cart, itemCount, total, add, updateQuantity, remove, clear: () => setCart([]) }
}
