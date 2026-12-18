export default function CartSidebar({ open, onClose, cart, count, total, currency, onQuantity, onRemove, onCheckout }) {
  return <><button className={`drawer-backdrop ${open ? 'visible' : ''}`} aria-label="關閉購物車" onClick={onClose} tabIndex={open ? 0 : -1} /><aside className={`cart-sidebar ${open ? 'open' : ''}`} aria-hidden={!open}>
    <div className="cart-header"><h2>購物車 <span className="sidebar-count">({count})</span></h2><button className="close-cart" onClick={onClose} aria-label="關閉購物車">×</button></div>
    <div className="cart-items">{cart.length === 0 ? <p className="empty-cart">購物車是空的</p> : cart.map(({ product, quantity }) => <article className="cart-item" key={product.id}>
      <div className="cart-item-image" aria-hidden="true">{product.icon}</div><div className="cart-item-details"><div className="cart-item-title">{product.name}</div><div className="cart-item-price">NT$ {currency(product.price)}</div><div className="quantity-controls"><button className="quantity-btn" onClick={() => onQuantity(product.id, -1)} aria-label={`減少${product.name}數量`}>-</button><span className="quantity-display">{quantity}</span><button className="quantity-btn" onClick={() => onQuantity(product.id, 1)} aria-label={`增加${product.name}數量`}>+</button></div></div><button className="remove-item" onClick={() => onRemove(product)} aria-label={`移除${product.name}`}>×</button>
    </article>)}</div>
    <div className="cart-total"><div className="total-price">總計: NT$ {currency(total)}</div><div className="total-quantity">商品總數: {count}</div><button className="checkout-btn" disabled={!cart.length} onClick={onCheckout}>結帳</button></div>
  </aside></>
}
