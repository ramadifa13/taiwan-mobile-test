export default function ProductGrid({ products, onAdd, currency }) {
  return <div className="products-grid">{products.map((product, index) => <article className="product-card" key={product.id}>
    <div className={`product-visual tone-${product.tone}`}><span className="product-number">P — {String(index + 1).padStart(2, '0')}</span><span className="product-symbol" aria-hidden="true">{product.icon}</span><span className="visual-caption">TOKO PILIHAN</span><button className="quick-add" aria-label={`Tambahkan ${product.name}`} onClick={() => onAdd(product)}>+</button></div>
    <div className="product-info"><div><span className="product-detail">{product.detail}</span><h3>{product.name}</h3></div><span className="product-price">NT$ {currency(product.price)}</span></div>
    <button className="add-button" onClick={() => onAdd(product)}>Tambah ke keranjang <span aria-hidden="true">↗</span></button>
  </article>)}</div>
}
