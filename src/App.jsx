import { useMemo, useState } from 'react'
import { useCart } from './hooks/useCart.js'
import { products } from './data/products.js'
import ProductGrid from './components/ProductGrid.jsx'
import CartSidebar from './components/CartSidebar.jsx'
import ConfirmModal from './components/ConfirmModal.jsx'
import Toast from './components/Toast.jsx'
import './App.css'

const currency = (value) => new Intl.NumberFormat('en-US').format(value)

export default function App() {
  const { cart, itemCount, total, add, updateQuantity, remove, clear } = useCart()
  const [query, setQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [toast, setToast] = useState('')
  const filtered = useMemo(() => products.filter((product) => product.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())), [query])

  function addProduct(product) {
    add(product)
    setToast(`已將「${product.name}」加入購物車`)
  }

  function confirmDialog() {
    if (dialog?.type === 'remove') remove(dialog.product.id)
    if (dialog?.type === 'checkout') {
      clear()
      setCartOpen(false)
      setToast('結帳成功！感謝您的購買。')
    }
    setDialog(null)
  }

  return (
    <main className="container">
      <header className="header">
        <h1>精品商店</h1>
        <button className="cart-icon" onClick={() => setCartOpen(true)} aria-label={`購物車，共 ${itemCount} 件商品`}>
          🛒 購物車<span className="cart-count">{itemCount}</span>
        </button>
      </header>
      <div className="search-row"><label className="search-box"><span aria-hidden="true">⌕</span><input aria-label="搜尋商品" placeholder="搜尋商品..." value={query} onChange={(event) => setQuery(event.target.value)} />{query && <button onClick={() => setQuery('')} aria-label="清除搜尋">×</button>}</label><span className="result-count">{filtered.length} 件商品</span></div>
      <ProductGrid products={filtered} onAdd={addProduct} currency={currency} />
      {filtered.length === 0 && <p className="empty-search">找不到符合的商品</p>}
      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} count={itemCount} total={total} currency={currency} onQuantity={updateQuantity} onRemove={(product) => setDialog({ type: 'remove', product })} onCheckout={() => setDialog({ type: 'checkout' })} />
      {dialog && <ConfirmModal title={dialog.type === 'checkout' ? '確認結帳' : '確認移除商品'} message={dialog.type === 'checkout' ? `購物車共有 ${itemCount} 件商品，總金額為 NT$ ${currency(total)}。確定結帳嗎？` : `確定要從購物車移除「${dialog.product.name}」嗎？`} confirmLabel={dialog.type === 'checkout' ? '確認結帳' : '移除商品'} onCancel={() => setDialog(null)} onConfirm={confirmDialog} />}
      <Toast message={toast} onDismiss={() => setToast('')} />
    </main>
  )
}
