export default function ProductGrid({ products, onAdd, currency }) {
  return <div className="products-grid">{products.map((product) => <article className="product-card" key={product.id}>
    <div className="product-image">圖片載入中...</div>
    <div className="product-title">{product.name}</div>
    <div className="product-price">NT$ {currency(product.price)}</div>
    <button className="add-to-cart-btn" onClick={() => onAdd(product)}>加入購物車</button>
  </article>)}</div>
}
