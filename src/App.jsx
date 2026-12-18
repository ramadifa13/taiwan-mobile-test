import { useMemo, useState } from 'react'
import { useCart } from './hooks/useCart.js'
import { products } from './data/products.js'
import ProductGrid from './components/ProductGrid.jsx'
import CartSidebar from './components/CartSidebar.jsx'
import ConfirmModal from './components/ConfirmModal.jsx'
import Toast from './components/Toast.jsx'
import './App.css'

const currency = (value) => new Intl.NumberFormat('id-ID').format(value)

export default function App() {
  const { cart, itemCount, total, add, updateQuantity, remove, clear } = useCart()
  const [query, setQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [dialog, setDialog] = useState(null)
  const [toast, setToast] = useState('')
  const filtered = useMemo(() => products.filter((product) => product.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())), [query])

  function addProduct(product) {
    add(product)
    setToast(`${product.name} ditambahkan ke keranjang`)
  }

  function confirmDialog() {
    if (dialog?.type === 'remove') remove(dialog.product.id)
    if (dialog?.type === 'checkout') {
      clear()
      setCartOpen(false)
      setToast('Pesanan berhasil dikonfirmasi. Terima kasih!')
    }
    setDialog(null)
  }

  return (
    <main className="store-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Beranda Toko Pilihan"><span className="brand-mark">P</span><span>Toko<span className="brand-light">Pilihan</span></span></a>
        <p className="header-note">Produk pilihan untuk keseharianmu</p>
        <button className="cart-trigger" onClick={() => setCartOpen(true)} aria-label={`Buka keranjang, ${itemCount} item`}>
          <span aria-hidden="true">♧</span><span className="cart-label">Keranjang</span><span className="cart-count">{itemCount}</span>
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy"><span className="eyebrow">KOLEKSI PILIHAN</span><h1>Barang bagus,<br /><em>hari lebih baik.</em></h1><p>Temukan perangkat andalan yang bikin keseharian terasa lebih mudah.</p><a className="hero-link" href="#catalog">Jelajahi koleksi <span aria-hidden="true">↓</span></a></div>
        <div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-disc"><span>✳</span></div><div className="art-label">PILIHAN<br />MINGGU INI</div><div className="art-star">✦</div></div>
        <div className="hero-index">01 <span /> 08</div>
      </section>

      <section className="catalog" id="catalog">
        <div className="section-heading"><div><span className="eyebrow">DIPILIH DENGAN CERMAT</span><h2>Temukan favoritmu<span>.</span></h2></div><label className="search-box"><span aria-hidden="true">⌕</span><input aria-label="Cari produk" placeholder="Cari produk..." value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>⌘ K</kbd></label></div>
        <div className="catalog-meta"><span>{query ? `HASIL PENCARIAN` : 'SEMUA PRODUK'}</span><span>{filtered.length.toString().padStart(2, '0')} PRODUK</span></div>
        <ProductGrid products={filtered} onAdd={addProduct} currency={currency} />
        {filtered.length === 0 && <p className="empty-search">Produk tidak ditemukan. Coba kata kunci lain.</p>}
      </section>
      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">P</span><span>Toko<span className="brand-light">Pilihan</span></span></a><span>Dipilih dengan baik. Dibuat untuk sehari-hari.</span><span>© 2026 TOKO PILIHAN</span></footer>

      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} count={itemCount} total={total} currency={currency} onQuantity={updateQuantity} onRemove={(product) => setDialog({ type: 'remove', product })} onCheckout={() => setDialog({ type: 'checkout' })} />
      {dialog && <ConfirmModal title={dialog.type === 'checkout' ? 'Konfirmasi checkout' : 'Hapus item?'} message={dialog.type === 'checkout' ? `Lanjutkan pesanan ${itemCount} item dengan total NT$ ${currency(total)}?` : `Hapus ${dialog.product.name} dari keranjang?`} confirmLabel={dialog.type === 'checkout' ? 'Ya, checkout' : 'Ya, hapus'} onCancel={() => setDialog(null)} onConfirm={confirmDialog} />}
      <Toast message={toast} onDismiss={() => setToast('')} />
    </main>
  )
}
